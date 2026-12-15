import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addToCart } from '../store/authSlice';

function Bouquet(props) {
  const [showLikers, setShowLikers] = useState(false);
  const dispatch = useDispatch();

  const buttonClass = !props.isAuth
    ? 'btn btn-secondary'
    : props.bouquet.liked
      ? 'btn btn-danger'
      : 'btn btn-outline-danger';

  return (
    <div className="card m-3 shadow-sm" style={{ width: '20rem' }}>
      <img className="card-img-top" src={props.bouquet.image} alt={props.bouquet.nom} />
      <div className="card-body d-flex flex-column">
        <h4 className="card-title">{props.bouquet.nom}</h4>
        <p className="card-text">{props.bouquet.descr}</p>

        {/* Composition en fleurs */}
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

        {/* Prix visible uniquement si authentifié */}
        {props.isAuth && props.bouquet.prix !== undefined ? (
          <p className="card-text fw-bold text-success">Prix : {props.bouquet.prix} DA</p>
        ) : (
          <p className="card-text text-muted fst-italic">Connectez-vous pour voir le prix</p>
        )}

        <div className="d-flex align-items-center gap-2 mt-auto pt-2">
          <button
            disabled={!props.isAuth}
            onClick={() => props.onLike(props.bouquet.id)}
            className={buttonClass}
          >
            {props.bouquet.liked ? 'Liked ❤️' : 'Like 🤍'}
          </button>

          {props.isAuth && props.bouquet.likesCount !== undefined && (
            <button
              type="button"
              onClick={() => setShowLikers(!showLikers)}
              className="btn btn-light border btn-sm"
            >
              👍 {props.bouquet.likesCount}
            </button>
          )}

          {props.isAuth && (
            <button
              type="button"
              onClick={() => dispatch(addToCart(props.bouquet))}
              className="btn btn-outline-primary btn-sm ms-auto"
            >
              + Panier
            </button>
          )}
        </div>

        {props.isAuth && showLikers && (
          <div className="mt-2 p-2 bg-light rounded border small">
            <strong>Aimé par :</strong>
            {props.bouquet.Likers && props.bouquet.Likers.length > 0 ? (
              <ul className="mb-0 ps-3">
                {props.bouquet.Likers.map((u) => (
                  <li key={u.id}>{u.nomComplet}</li>
                ))}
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
