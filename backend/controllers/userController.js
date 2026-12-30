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
      { expiresIn: '1h' }
    );

    // Placer le JWT dans un cookie httpOnly valable 1 heure (3600000 ms)
    res.cookie('jwt', token, {
      httpOnly: true,
      maxAge: 3600000,
      sameSite: 'lax'
    });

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
  res.clearCookie('jwt');
  res.json({ message: 'Déconnexion réussie' });
};

exports.getMe = (req, res) => {
  res.json({
    user: { id: req.user.id, login: req.user.login, nomComplet: req.user.nomComplet, role: req.user.role }
  });
};

exports.acheterPanier = async (req, res) => {
  try {
    const { bouquetIds } = req.body;
    const user = await User.findByPk(req.user.id);
    if (!user || !bouquetIds || bouquetIds.length === 0) {
      return res.status(400).json({ error: 'Panier vide ou utilisateur introuvable' });
    }

    const commandeId = 'CMD-' + Date.now();
    const dateAchat = new Date();

    for (const id of bouquetIds) {
      await Achat.create({ commandeId, UserId: user.id, BouquetId: id, dateAchat });
    }
    res.status(201).json({ message: 'Achat validé et enregistré en base de données !' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getAchats = async (req, res) => {
  try {
    const achats = await Achat.findAll({
      where: { UserId: req.user.id },
      include: [Bouquet],
      order: [['dateAchat', 'DESC']]
    });

    // Regrouper par commandeId et calculer le total côté back-end
    const commandesMap = {};
    for (const item of achats) {
      if (!item.Bouquet) continue;
      if (!commandesMap[item.commandeId]) {
        commandesMap[item.commandeId] = {
          commandeId: item.commandeId,
          date: item.dateAchat,
          bouquets: [],
          total: 0
        };
      }
      commandesMap[item.commandeId].bouquets.push({
        id: item.Bouquet.id,
        nom: item.Bouquet.nom,
        prix: item.Bouquet.prix
      });
      commandesMap[item.commandeId].total += item.Bouquet.prix || 0;
    }

    res.json(Object.values(commandesMap));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
