import { useState } from 'react';
import { useSelector } from 'react-redux';
import Bouquet from '../components/Bouquet';

function Bouquets(props) {
  const user = useSelector((state) => state.auth.user);
  const isEmploye = user && user.role === 'employe';

  const [showAddForm, setShowAddForm] = useState(false);
  const [nom, setNom] = useState('');
  const [descr, setDescr] = useState('');
  const [prix, setPrix] = useState('');
  const [image, setImage] = useState('/images/bouquet1.jpg');

  const handleAddSubmit = (e) => {
    e.preventDefault();
    props.onAddBouquet({ nom, descr, prix: Number(prix), image });
    setNom(''); setDescr(''); setPrix('');
    setShowAddForm(false);
  };

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Nos Bouquets</h2>
        {isEmploye && (
          <button onClick={() => setShowAddForm(!showAddForm)} className="btn btn-success">
            {showAddForm ? 'Fermer le formulaire' : '+ Ajouter un bouquet'}
          </button>
        )}
      </div>

      {isEmploye && showAddForm && (
        <form onSubmit={handleAddSubmit} className="card p-3 mb-4 shadow-sm mx-auto" style={{ maxWidth: '500px' }}>
          <h5>Nouveau Bouquet (Ajout rapide)</h5>
          <input className="form-control mb-2" placeholder="Nom" value={nom} onChange={(e) => setNom(e.target.value)} required />
          <input className="form-control mb-2" placeholder="Description" value={descr} onChange={(e) => setDescr(e.target.value)} required />
          <input type="number" className="form-control mb-2" placeholder="Prix (DA)" value={prix} onChange={(e) => setPrix(e.target.value)} required />
          <input className="form-control mb-2" placeholder="URL Image" value={image} onChange={(e) => setImage(e.target.value)} required />
          <button type="submit" className="btn btn-primary">Ajouter</button>
        </form>
      )}

      <div className="d-flex flex-wrap justify-content-center">
        {props.bouquets.map((b) => (
          <Bouquet
            key={b.id}
            bouquet={b}
            onLike={props.onLike}
            isAuth={props.isAuth}
            onUpdateBouquet={props.onUpdateBouquet}
            onDeleteBouquet={props.onDeleteBouquet}
          />
        ))}
      </div>
    </div>
  );
}

export default Bouquets;
