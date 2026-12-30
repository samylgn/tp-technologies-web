import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { fetchData } from '../utils/api';

function MesAchats() {
  const { user, token } = useSelector((state) => state.auth);
  const [commandes, setCommandes] = useState([]);

  useEffect(() => {
    if (user) {
      fetchData('http://localhost:5000/api/user/achats', token)
        .then((data) => {
          if (Array.isArray(data)) setCommandes(data);
        })
        .catch((err) => console.error(err));
    }
  }, [user, token]);

  if (!user) {
    return <div className="container mt-5 alert alert-warning text-center">Veuillez vous connecter pour voir vos achats.</div>;
  }

  return (
    <div className="container mt-4" style={{ maxWidth: '700px' }}>
      <h2 className="text-center mb-4">Mes Achats ({user.nomComplet})</h2>
      {commandes.length === 0 ? (
        <p className="text-center text-muted">Vous n'avez effectué aucun achat pour le moment.</p>
      ) : (
        commandes.map((cmd) => (
          <div key={cmd.commandeId} className="card mb-3 shadow-sm">
            <div className="card-header d-flex justify-content-between align-items-center bg-dark text-light">
              <span>Commande <strong>{cmd.commandeId}</strong></span>
              <span>
                {new Date(cmd.date).toLocaleDateString('fr-FR', {
                  day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit'
                })}
              </span>
            </div>
            <ul className="list-group list-group-flush">
              {cmd.bouquets.map((b, idx) => (
                <li key={idx} className="list-group-item d-flex justify-content-between">
                  <span>{b.nom}</span>
                  <span>{b.prix} DA</span>
                </li>
              ))}
            </ul>
            <div className="card-footer d-flex justify-content-between fw-bold text-success">
              <span>Total de l'achat :</span>
              <span>{cmd.total} DA</span>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default MesAchats;
