// Avisa al celular (ntfy.sh) cuando alguien desbloquea la página con el código correcto.
// Se hace desde el servidor porque ntfy.sh bloquea peticiones directas desde navegadores.
const TOPIC = 'orquidea-438f9ce6cd637eb99c';
const REGALOS = { '2411': 'regalo 2: año viejo y vela' };

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).end();
  let b = req.body;
  if (typeof b === 'string') { try { b = JSON.parse(b); } catch (e) { b = {}; } }
  const regalo = b && REGALOS[b.pin];
  if (!regalo) return res.status(403).end();
  try {
    const hora = new Date().toLocaleString('es-EC', { timeZone: 'America/Guayaquil' });
    const r = await fetch('https://ntfy.sh/' + TOPIC, {
      method: 'POST',
      body: '🌸 Abrieron la orquídea (' + regalo + ') - ' + hora,
    });
    return res.status(r.ok ? 200 : 502).end();
  } catch (e) {
    return res.status(502).end();
  }
};
