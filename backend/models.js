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
  role: { type: DataTypes.STRING, defaultValue: 'client' }
});

const BouquetFleur = sequelize.define('BouquetFleur', {
  quantite: { type: DataTypes.INTEGER, defaultValue: 1 }
});
Bouquet.belongsToMany(Fleur, { through: BouquetFleur });
Fleur.belongsToMany(Bouquet, { through: BouquetFleur });

User.belongsToMany(Bouquet, { through: 'Likes', as: 'LikedBouquets' });
Bouquet.belongsToMany(User, { through: 'Likes', as: 'Likers' });

User.hasMany(Bouquet, { as: 'CreatedBouquets' });
Bouquet.belongsTo(User, { as: 'Creator' });

const Achat = sequelize.define('Achat', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  commandeId: { type: DataTypes.STRING, allowNull: false },
  dateAchat: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
});
Achat.belongsTo(User);
Achat.belongsTo(Bouquet);
User.hasMany(Achat);
Bouquet.hasMany(Achat);

module.exports = { sequelize, Bouquet, Fleur, User, BouquetFleur, Achat };
