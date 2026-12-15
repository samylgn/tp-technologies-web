import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart, clearCart } from '../store/authSlice';
import { fetchData, postData } from '../utils/api';

function Panier() {
  const { cart, token } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const [achats, setAchats] = useState([]);

  const chargerHistorique = () => {
    if (token) {
      fetchData('http://localhost:5000/api/user/achats', token)
        .then((data) => { if (Array.isArray(data)) setAchats(data); });
    }
  };

  useEffect(() => { chargerHistorique(); }, [token]);

  const total = cart.reduce((sum, b) => sum + (b.prix || 0), 0);

  const handleAcheter = async () => {
    const bouquetIds = cart.map((item) => item.id);
    const data = await postData('http://localhost:5000/api/user/panier', { bouquetIds }, token);
    if (data.error) return alert(data.error);
    alert(data.message);
    dispatch(clearCart());
    chargerHistorique();
  };

  return (
    <div className="container mt-4" style={{ maxWidth: '650px' }}>
      <h2 className="text-center mb-4">Mon Panier</h2>
      {cart.length === 0 ? (
        <p className="text-center text-muted">Votre panier est vide.</p>
      ) : (
        <div className="mb-5">
          <ul className="list-group mb-3">
            {cart.map((b) => (
              <li key={b.id} className="list-group-item d-flex justify-content-between align-items-center">
                <span><strong>{b.nom}</strong> — <span className="text-success">{b.prix} DA</span></span>
                <button onClick={() => dispatch(removeFromCart(b.id))} className="btn btn-sm btn-outline-danger">Retirer</button>
              </li>
            ))}
          </ul>
          <div className="alert alert-secondary d-flex justify-content-between fw-bold">
            <span>Total :</span><span>{total} DA</span>
          </div>
          <button onClick={handleAcheter} className="btn btn-success w-100">Valider l'achat</button>
        </div>
      )}

      <hr />
      <h4 className="mb-3">Historique de mes achats</h4>
      {achats.length === 0 ? (
        <p className="text-muted">Aucun achat enregistré.</p>
      ) : (
        <ul className="list-group">
          {achats.map((b) => (
            <li key={b.Achat.id} className="list-group-item d-flex justify-content-between align-items-center">
              <span><strong>{b.nom}</strong> ({b.prix} DA)</span>
              <span className="badge bg-dark">
                {new Date(b.Achat.dateAchat).toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Panier;
