const express = require('express');
const cors = require('cors');
const session = require('express-session');
const initDatabase = require('./seed');
const { Bouquet, Fleur, User } = require('./models');
const { requireAuth } = require('./middleware/authMiddleware');

const bouquetRoutes = require('./routes/bouquetRoutes');
const fleurRoutes = require('./routes/fleurRoutes');
const userRoutes = require('./routes/userRoutes');

const app = express();
const port = 5000;

app.use(express.json());
app.use(cors({ origin: 'http://localhost:3000', credentials: true }));
app.use(session({ secret: 'cle_secrete_bouquets_tp3', resave: false, saveUninitialized: true }));

app.use('/api/bouquets', bouquetRoutes);
app.use('/fleurs', fleurRoutes); // Route demandée par l'énoncé Ex 3 Q2
app.use('/api/fleurs', fleurRoutes);
app.use('/api/user', userRoutes);

// Route Like (/like?id=nn) protégée par JWT
app.get('/like', requireAuth, async (req, res) => {
  const id = req.query.id;
  const bouquet = await Bouquet.findByPk(id);
  const user = await User.findByPk(req.user.id);

  if (bouquet && user) {
    const hasLiked = await bouquet.hasLiker(user);
    if (hasLiked) {
      await bouquet.removeLiker(user);
      bouquet.likesCount = Math.max(0, bouquet.likesCount - 1);
    } else {
      await bouquet.addLiker(user);
      bouquet.likesCount += 1;
    }
    await bouquet.save();
    res.json({ message: 'Like mis à jour', likesCount: bouquet.likesCount });
  } else {
    res.status(404).json({ error: 'Bouquet ou utilisateur non trouvé' });
  }
});

// Routes Backoffice (Session + Persistence BDD pour reprise après reconnexion)
app.get('/api/backoffice/draft', requireAuth, async (req, res) => {
  const draft = await Bouquet.findOne({
    where: { CreatorId: req.user.id, estFinalise: false },
    include: Fleur
  });
  res.json({ draft });
});

app.post('/api/backoffice/step1', requireAuth, async (req, res) => {
  if (req.user.role !== 'employe') return res.status(403).json({ error: 'Réservé aux employés' });
  const { nom, descr, image, prix } = req.body;
  const draft = await Bouquet.create({
    nom, descr, image, prix, estFinalise: false, CreatorId: req.user.id
  });
  req.session.draftId = draft.id;
  const fullDraft = await Bouquet.findByPk(draft.id, { include: Fleur });
  res.json({ draft: fullDraft });
});

app.post('/api/backoffice/add-fleur', requireAuth, async (req, res) => {
  const draftId = req.session.draftId || req.body.draftId;
  if (!draftId) return res.status(400).json({ error: 'Aucun brouillon' });
  const { fleurId, quantite } = req.body;
  const draft = await Bouquet.findByPk(draftId);
  await draft.addFleur(fleurId, { through: { quantite } });
  const fullDraft = await Bouquet.findByPk(draft.id, { include: Fleur });
  res.json({ draft: fullDraft });
});

app.post('/api/backoffice/finalize', requireAuth, async (req, res) => {
  const draftId = req.session.draftId || req.body.draftId;
  if (!draftId) return res.status(400).json({ error: 'Aucun brouillon' });
  const draft = await Bouquet.findByPk(draftId);
  draft.estFinalise = true;
  await draft.save();
  delete req.session.draftId;
  res.status(201).json({ message: 'Bouquet finalisé et publié !', bouquet: draft });
});

initDatabase().then(() => {
  app.listen(port, () => console.log(`Serveur Express démarré sur http://localhost:${port}`));
});
