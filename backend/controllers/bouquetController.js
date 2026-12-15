const { Bouquet, Fleur, User } = require('../models');

exports.getAllBouquets = async (req, res) => {
  try {
    const options = {
      where: { estFinalise: true },
      include: req.user
        ? [Fleur, { model: User, as: 'Likers', attributes: ['id', 'nomComplet'] }]
        : [Fleur],
      // Masquer likesCount et prix si l'utilisateur n'est pas authentifié (Ex 3 Q2)
      attributes: req.user ? undefined : { exclude: ['likesCount', 'prix'] }
    };
    const bouquets = await Bouquet.findAll(options);
    res.json(bouquets);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.createBouquet = async (req, res) => {
  try {
    const { nom, descr, image, prix, fleurs } = req.body;
    const newBouquet = await Bouquet.create({ nom, descr, image, prix, estFinalise: true });
    if (fleurs && fleurs.length > 0) {
      for (const item of fleurs) {
        await newBouquet.addFleur(item.fleurId, { through: { quantite: item.quantite } });
      }
    }
    res.status(201).json(newBouquet);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.updateBouquet = async (req, res) => {
  try {
    const bouquet = await Bouquet.findByPk(req.params.id);
    if (!bouquet) return res.status(404).json({ error: 'Bouquet non trouvé' });
    const updated = await bouquet.update(req.body);
    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.deleteBouquet = async (req, res) => {
  try {
    const bouquet = await Bouquet.findByPk(req.params.id);
    if (!bouquet) return res.status(404).json({ error: 'Bouquet non trouvé' });
    await bouquet.destroy();
    res.json({ message: 'Bouquet supprimé' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getBouquetLikes = async (req, res) => {
  try {
    const bouquet = await Bouquet.findByPk(req.params.id, {
      include: [{ model: User, as: 'Likers', attributes: ['id', 'nomComplet'] }]
    });
    if (!bouquet) return res.status(404).json({ error: 'Bouquet non trouvé' });
    res.json({ likesCount: bouquet.likesCount, likers: bouquet.Likers });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
