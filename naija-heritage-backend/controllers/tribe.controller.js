const tribes = require('../data/tribes.cjs');

function listTribes(req, res) {
  return res.json({
    success: true,
    tribes: tribes.map((t) => ({
      id: t.id,
      name: t.name,
      tagline: t.tagline,
      imageUrl: t.imageUrl,
    })),
  });
}

function getTribe(req, res) {
  const t = tribes.find((x) => x.id === req.params.id);
  if (!t) return res.status(404).json({ success: false, message: 'Tribe not found' });
  return res.json({ success: true, tribe: t });
}

module.exports = { listTribes, getTribe };
