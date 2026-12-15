const { DataTypes } = require('sequelize');
const sequelize = require('./database');

const Bouquet = sequelize.define('Bouquet', {
  nom: { type: DataTypes.STRING, allowNull: false },
  descr: { type: DataTypes.TEXT },
  image: { type: DataTypes.STRING },
  prix: { type: DataTypes.FLOAT, defaultValue: 0 },
  likesCount: { type: DataTypes.INTEGER, defaultValue: 0 },
  estFinalise: { type: DataTypes.BOOLEAN, defaultValue: true }
});

const Fleur = sequelize.define('Fleur', {
  nom: { type: DataTypes.STRING, allowNull: false },
  description: { type: DataTypes.TEXT, allowNull: false },
  prixUnitaire: { type: DataTypes.FLOAT, allowNull: false },
  image: { type: DataTypes.STRING }
});

const User = sequelize.define('User', {
  login: { type: DataTypes.STRING, allowNull: false, unique: true },
  password: { type: DataTypes.STRING, allowNull: false },
  nomComplet: { type: DataTypes.STRING, allowNull: false },
  role: { type: DataTypes.STRING, defaultValue: 'client' } // 'client' ou 'employe'
});

// Association 1 : Bouquet <-> Fleur avec quantité
const BouquetFleur = sequelize.define('BouquetFleur', {
  quantite: { type: DataTypes.INTEGER, defaultValue: 1 }
});
Bouquet.belongsToMany(Fleur, { through: BouquetFleur });
Fleur.belongsToMany(Bouquet, { through: BouquetFleur });

// Association 2 : Likes (User <-> Bouquet)
User.belongsToMany(Bouquet, { through: 'Likes', as: 'LikedBouquets' });
Bouquet.belongsToMany(User, { through: 'Likes', as: 'Likers' });

// Association 3 : Créateur du bouquet (Employé)
User.hasMany(Bouquet, { as: 'CreatedBouquets' });
Bouquet.belongsTo(User, { as: 'Creator' });

// Association 4 : Achats datés (User <-> Bouquet)
const Achat = sequelize.define('Achat', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  dateAchat: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
});
User.belongsToMany(Bouquet, { through: { model: Achat, unique: false }, as: 'PurchasedBouquets' });
Bouquet.belongsToMany(User, { through: { model: Achat, unique: false }, as: 'Buyers' });

module.exports = { sequelize, Bouquet, Fleur, User, BouquetFleur, Achat };
