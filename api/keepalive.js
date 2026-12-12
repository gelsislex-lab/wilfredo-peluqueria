// Aviso diario para que Supabase (plan gratuito) no pause el proyecto por inactividad.
// Vercel lo ejecuta una vez al día (ver vercel.json). Hace la misma consulta pública
// de cupos que usa la página de reservas; no lee ni modifica datos privados.
const SB_URL = 'https://mdxgwjjxufkkgcjrkfeu.supabase.co';
// Clave pública (anon): es la misma que ya usa index.html.
const SB_ANON = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1keGd3amp4dWZra2djanJrZmV1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg3MjQ3MTksImV4cCI6MjA5NDMwMDcxOX0.-Asw0hK89pMjk9-EYLw_iNJA8yNKXOumlvSG5kHr6pY';

module.exports = async (req, res) => {
  const secret = process.env.CRON_SECRET;
  if (secret && req.headers.authorization !== `Bearer ${secret}`) {
    return res.status(401).json({ ok: false });
  }
  const hoy = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Santiago' }).format(new Date());
  try {
    const r = await fetch(`${SB_URL}/rest/v1/rpc/wf_cupos_ocupados`, {
      method: 'POST',
      headers: { apikey: SB_ANON, Authorization: `Bearer ${SB_ANON}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ p_servicio: 'keepalive', p_fecha: hoy }),
    });
    return res.status(r.ok ? 200 : 502).json({ ok: r.ok, status: r.status, fecha: hoy });
  } catch (e) {
    return res.status(502).json({ ok: false, error: String(e).slice(0, 200) });
  }
};
