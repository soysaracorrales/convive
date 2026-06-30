/* supabase.js: Archivo donde configuro y exporto el cliente de Supabase para que pueda ser utilizado en la aplicación web */
import { createClient } from '@supabase/supabase-js'

// Obtengo la URL y la clave desde las variables de entorno (.env)
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Si no se han definido las variables de entorno, lanzo un error para evitar problemas
if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Faltan las variables de entorno de Supabase');
}

// Creo el cliente de Supabase y lo exporto para usarlo en la web
export const supabase = createClient(supabaseUrl, supabaseAnonKey);
