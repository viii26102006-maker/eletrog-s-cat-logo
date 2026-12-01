// Função segura do Supabase: só um administrador logado consegue criar outro.
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const cors = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type" };
const resposta = (corpo: unknown, status = 200) =>
  new Response(JSON.stringify(corpo), { status, headers: { ...cors, "Content-Type": "application/json" } });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  try {
    const url = Deno.env.get("SUPABASE_URL")!;
    const quem = createClient(url, Deno.env.get("SUPABASE_ANON_KEY")!, {
      global: { headers: { Authorization: req.headers.get("Authorization") ?? "" } },
    });
    const { data: { user } } = await quem.auth.getUser();
    if (!user) return resposta({ erro: "Faça login novamente." }, 401);

    const admin = createClient(url, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
    const { data: ehAdmin } = await admin.from("administradores").select("user_id").eq("user_id", user.id).maybeSingle();
    if (!ehAdmin) return resposta({ erro: "Você não tem permissão para criar usuários." }, 403);

    const { email, senha } = await req.json();
    if (!email || !senha || senha.length < 8) return resposta({ erro: "Informe e-mail e uma senha com no mínimo 8 caracteres." }, 400);

    const { data, error } = await admin.auth.admin.createUser({ email, password: senha, email_confirm: true });
    if (error) return resposta({ erro: error.message }, 400);
    await admin.from("administradores").insert({ user_id: data.user.id, email });
    return resposta({ ok: true });
  } catch {
    return resposta({ erro: "Erro inesperado." }, 500);
  }
});
