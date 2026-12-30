const { sequelize, Bouquet, Fleur, User, Achat } = require('./models');

async function initDatabase() {
  await sequelize.sync();

  if ((await User.count()) === 0) {
    const users = await User.bulkCreate([
      { login: 'client1', password: '123', nomComplet: 'Amine Benali', role: 'client' },
      { login: 'employe1', password: '123', nomComplet: 'Samy L', role: 'employe' }
    ]);

    const fleurs = await Fleur.bulkCreate([
      { nom: 'Rose Rouge', description: 'Rose fraîche parfumée', prixUnitaire: 300, image: '/images/rose.jpg' },
      { nom: 'Tulipe Blanche', description: 'Tulipe élégante de printemps', prixUnitaire: 250, image: '/images/tulipe.jpg' },
      { nom: 'Lys Royal', description: 'Fleur majestueuse à grand pétale', prixUnitaire: 450, image: '/images/lys.jpg' }
    ]);

    const bouquets = await Bouquet.bulkCreate([
      { nom: 'Bouquet Romantique', descr: 'Un assemblage passionné de roses rouges et de lys', image: '/images/bouquet1.jpg', prix: 3500, likesCount: 1 },
      { nom: 'Douceur Printanière', descr: 'Composition fraîche de tulipes blanches', image: '/images/bouquet2.jpg', prix: 2800, likesCount: 0 },
      { nom: 'Éclat Royal', descr: 'Bouquet prestigieux pour grandes occasions', image: '/images/bouquet3.jpg', prix: 5200, likesCount: 0 }
    ]);

    await bouquets[0].addFleur(fleurs[0], { through: { quantite: 10 } });
    await bouquets[0].addFleur(fleurs[2], { through: { quantite: 2 } });
    await bouquets[1].addFleur(fleurs[1], { through: { quantite: 12 } });

    await users[0].addLikedBouquet(bouquets[0]);
    await Achat.create({ commandeId: 'CMD-INIT-1', UserId: users[0].id, BouquetId: bouquets[1].id, dateAchat: new Date() });

    console.log('Données de test insérées avec succès !');
  }
}

module.exports = initDatabase;
