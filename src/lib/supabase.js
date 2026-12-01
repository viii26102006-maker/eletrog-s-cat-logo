// Conexão com o Supabase. As chaves ficam no arquivo .env (veja .env.example).
import { createClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL;
const chave = import.meta.env.VITE_SUPABASE_ANON_KEY || import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

export const configurado = Boolean(url && chave); // false = site funciona, mas sem catálogo
export const supabase = configurado ? createClient(url, chave) : null;
