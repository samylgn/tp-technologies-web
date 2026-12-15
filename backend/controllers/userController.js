const jwt = require('jsonwebtoken');
const { User, Bouquet, Achat } = require('../models');
const { SECRET_KEY } = require('../middleware/authMiddleware');

exports.login = async (req, res) => {
  try {
    const { login, password } = req.body;
    const user = await User.findOne({ where: { login, password } });
    if (!user) return res.status(401).json({ error: 'Login ou mot de passe incorrect' });

    const token = jwt.sign(
      { id: user.id, login: user.login, nomComplet: user.nomComplet, role: user.role },
      SECRET_KEY,
      { expiresIn: '24h' }
    );

    res.json({
      message: 'Connexion réussie',
      token,
      user: { id: user.id, login: user.login, nomComplet: user.nomComplet, role: user.role }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.logout = (req, res) => {
  if (req.session) req.session.destroy();
  res.json({ message: 'Déconnexion réussie' });
};

exports.acheterPanier = async (req, res) => {
  try {
    const { bouquetIds } = req.body;
    const user = await User.findByPk(req.user.id);
    if (!user || !bouquetIds || bouquetIds.length === 0) {
      return res.status(400).json({ error: 'Panier vide ou utilisateur introuvable' });
    }

    for (const id of bouquetIds) {
      await Achat.create({ UserId: user.id, BouquetId: id, dateAchat: new Date() });
    }
    res.status(201).json({ message: 'Achat validé et enregistré en base de données !' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getAchats = async (req, res) => {
  try {
    const user = await User.findByPk(req.user.id, {
      include: { model: Bouquet, as: 'PurchasedBouquets', through: { attributes: ['id', 'dateAchat'] } }
    });
    if (!user) return res.status(404).json({ error: 'Utilisateur introuvable' });
    res.json(user.PurchasedBouquets);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
