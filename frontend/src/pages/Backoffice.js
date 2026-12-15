import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { fetchData, postData } from '../utils/api';

function Backoffice(props) {
  const { user, token } = useSelector((state) => state.auth);
  const [nom, setNom] = useState('');
  const [descr, setDescr] = useState('');
  const [prix, setPrix] = useState('');
  const [image, setImage] = useState('/images/bouquet1.jpg');

  const [availableFleurs, setAvailableFleurs] = useState([]);
  const [selectedFleurId, setSelectedFleurId] = useState('');
  const [quantite, setQuantite] = useState(1);
  const [draft, setDraft] = useState(null);

  useEffect(() => {
    fetchData('http://localhost:5000/fleurs', token).then((data) => {
      setAvailableFleurs(data);
      if (data.length > 0) setSelectedFleurId(data[0].id);
    });
    if (token) {
      fetchData('http://localhost:5000/api/backoffice/draft', token).then((data) => {
        if (data.draft) setDraft(data.draft);
      });
    }
  }, [token]);

  if (!user || user.role !== 'employe') {
    return <div className="container mt-5 alert alert-warning text-center">Accès réservé aux employés connectés.</div>;
  }

  const handleStep1 = async (e) => {
    e.preventDefault();
    const data = await postData('http://localhost:5000/api/backoffice/step1', { nom, descr, image, prix: Number(prix) }, token);
    if (data.draft) setDraft(data.draft);
  };

  const handleAddFleur = async (e) => {
    e.preventDefault();
    const data = await postData('http://localhost:5000/api/backoffice/add-fleur', {
      draftId: draft.id, fleurId: Number(selectedFleurId), quantite: Number(quantite)
    }, token);
    if (data.draft) setDraft(data.draft);
  };

  const handleFinalize = async () => {
    const data = await postData('http://localhost:5000/api/backoffice/finalize', { draftId: draft.id }, token);
    alert(data.message);
    setDraft(null); setNom(''); setDescr(''); setPrix('');
    if (props.onBouquetCreated) props.onBouquetCreated();
  };

  return (
    <div className="container mt-4" style={{ maxWidth: '600px' }}>
      <h2 className="text-center mb-4">Backoffice Confection Bouquet ({user.nomComplet})</h2>
      {!draft ? (
        <form onSubmit={handleStep1} className="card p-4 shadow-sm">
          <h5>Étape 1 : Informations du bouquet</h5>
          <input className="form-control mb-2" placeholder="Nom du bouquet" value={nom} onChange={(e) => setNom(e.target.value)} required />
          <input className="form-control mb-2" placeholder="Description" value={descr} onChange={(e) => setDescr(e.target.value)} required />
          <input type="number" className="form-control mb-2" placeholder="Prix (DA)" value={prix} onChange={(e) => setPrix(e.target.value)} required />
          <input className="form-control mb-3" placeholder="Image" value={image} onChange={(e) => setImage(e.target.value)} required />
          <button type="submit" className="btn btn-primary w-100">Suivant (Sauvegarder en session)</button>
        </form>
      ) : (
        <div className="card p-4 shadow-sm">
          <h5>Étape 2 : Ajouter des fleurs à <strong>{draft.nom}</strong></h5>
          <form onSubmit={handleAddFleur} className="d-flex gap-2 my-3">
            <select className="form-select" value={selectedFleurId} onChange={(e) => setSelectedFleurId(e.target.value)}>
              {availableFleurs.map((f) => <option key={f.id} value={f.id}>{f.nom}</option>)}
            </select>
            <input type="number" min="1" className="form-control" style={{ width: '90px' }} value={quantite} onChange={(e) => setQuantite(e.target.value)} />
            <button type="submit" className="btn btn-secondary">Ajouter</button>
          </form>
          <ul className="list-group mb-3">
            {draft.Fleurs && draft.Fleurs.map((f) => (
              <li key={f.id} className="list-group-item">{f.nom} — Quantité : <strong>{f.BouquetFleur.quantite}</strong></li>
            ))}
          </ul>
          <button onClick={handleFinalize} className="btn btn-success w-100">Finaliser et publier le bouquet</button>
        </div>
      )}
    </div>
  );
}

export default Backoffice;
