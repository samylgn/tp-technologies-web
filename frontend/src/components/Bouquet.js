import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addToCart } from '../store/authSlice';

function Bouquet(props) {
  const [showLikers, setShowLikers] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editNom, setEditNom] = useState(props.bouquet.nom);
  const [editPrix, setEditPrix] = useState(props.bouquet.prix || 0);
  const [editDescr, setEditDescr] = useState(props.bouquet.descr || '');

  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const isEmploye = user && user.role === 'employe';

  const buttonClass = !props.isAuth
    ? 'btn btn-secondary'
    : props.bouquet.liked
      ? 'btn btn-danger'
      : 'btn btn-outline-danger';

  const handleSaveEdit = (e) => {
    e.preventDefault();
    props.onUpdateBouquet(props.bouquet.id, { nom: editNom, prix: Number(editPrix), descr: editDescr });
    setIsEditing(false);
  };

  return (
    <div className="card m-3 shadow-sm" style={{ width: '21rem' }}>
      <img className="card-img-top" src={props.bouquet.image} alt={props.bouquet.nom} />
      <div className="card-body d-flex flex-column">
        {isEditing ? (
          <form onSubmit={handleSaveEdit} className="mb-2">
            <input className="form-control form-control-sm mb-1" value={editNom} onChange={(e) => setEditNom(e.target.value)} required />
            <input className="form-control form-control-sm mb-1" value={editDescr} onChange={(e) => setEditDescr(e.target.value)} required />
            <input type="number" className="form-control form-control-sm mb-2" value={editPrix} onChange={(e) => setEditPrix(e.target.value)} required />
            <div className="d-flex gap-1">
              <button type="submit" className="btn btn-success btn-sm">Enregistrer</button>
              <button type="button" onClick={() => setIsEditing(false)} className="btn btn-secondary btn-sm">Annuler</button>
            </div>
          </form>
        ) : (
          <>
            <h4 className="card-title">{props.bouquet.nom}</h4>
            <p className="card-text">{props.bouquet.descr}</p>
          </>
        )}

        {props.bouquet.Fleurs && props.bouquet.Fleurs.length > 0 && (
          <div className="mb-2 small">
            <strong>Composition :</strong>
            <ul className="mb-1 ps-3">
              {props.bouquet.Fleurs.map((f) => (
                <li key={f.id}>{f.nom} (x{f.BouquetFleur.quantite})</li>
              ))}
            </ul>
          </div>
        )}

        {props.isAuth && props.bouquet.prix !== undefined ? (
          <p className="card-text fw-bold text-success">Prix : {props.bouquet.prix} DA</p>
        ) : (
          <p className="card-text text-muted fst-italic">Connectez-vous pour voir le prix</p>
        )}

        {/* Boutons réservés aux employés (Question 3) */}
        {isEmploye && !isEditing && (
          <div className="d-flex gap-2 mb-2">
            <button onClick={() => setIsEditing(true)} className="btn btn-warning btn-sm">Modifier</button>
            <button onClick={() => props.onDeleteBouquet(props.bouquet.id)} className="btn btn-danger btn-sm">Supprimer</button>
          </div>
        )}

        <div className="d-flex align-items-center gap-2 mt-auto pt-2">
          <button disabled={!props.isAuth} onClick={() => props.onLike(props.bouquet.id)} className={buttonClass}>
            {props.bouquet.liked ? 'Liked ❤️' : 'Like 🤍'}
          </button>

          {props.isAuth && props.bouquet.likesCount !== undefined && (
            <button type="button" onClick={() => setShowLikers(!showLikers)} className="btn btn-light border btn-sm">
              👍 {props.bouquet.likesCount}
            </button>
          )}

          {props.isAuth && (
            <button type="button" onClick={() => dispatch(addToCart(props.bouquet))} className="btn btn-outline-primary btn-sm ms-auto">
              + Panier
            </button>
          )}
        </div>

        {props.isAuth && showLikers && (
          <div className="mt-2 p-2 bg-light rounded border small">
            <strong>Aimé par :</strong>
            {props.bouquet.Likers && props.bouquet.Likers.length > 0 ? (
              <ul className="mb-0 ps-3">
                {props.bouquet.Likers.map((u) => <li key={u.id}>{u.nomComplet}</li>)}
              </ul>
            ) : (
              <p className="mb-0 text-muted">Aucun utilisateur</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default Bouquet;
