const { Fleur } = require('../models');

exports.getAllFleurs = async (req, res) => {
  try {
    // Masquer prixUnitaire si non authentifié (Ex 3 Q2)
    const fleurs = await Fleur.findAll({
      attributes: req.user ? undefined : { exclude: ['prixUnitaire'] }
    });
    res.json(fleurs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
