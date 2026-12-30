import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart, clearCart } from '../store/authSlice';
import { postData } from '../utils/api';

function Panier() {
  const { cart, token } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  const total = cart.reduce((sum, b) => sum + (b.prix || 0), 0);

  const handleAcheter = async () => {
    const bouquetIds = cart.map((item) => item.id);
    const data = await postData('http://localhost:5000/api/user/panier', { bouquetIds }, token);
    if (data.error) return alert(data.error);
    alert(data.message);
    dispatch(clearCart());
  };

  return (
    <div className="container mt-4" style={{ maxWidth: '650px' }}>
      <h2 className="text-center mb-4">Mon Panier</h2>
      {cart.length === 0 ? (
        <p className="text-center text-muted">Votre panier est vide.</p>
      ) : (
        <div>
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
    </div>
  );
}

export default Panier;
