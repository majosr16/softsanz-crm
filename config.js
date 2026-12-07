// Conexión de la web con Supabase. La clave "publishable" es pública por diseño:
// la seguridad la ponen el acceso por email y las reglas por filas de la base de datos.
// NUNCA poner aquí la clave secreta (sb_secret_… / service_role).
window.CRM_CONFIG = {
  supabaseUrl: 'https://xomnzbhzdrkgbwjxhqaj.supabase.co',
  supabaseAnonKey: 'sb_publishable_1e79pAumGFx6pS2Y625Nqw_VhXcVTWd',
};
