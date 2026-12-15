function Fleur(props) {
  return (
    <div className="card m-3 shadow-sm" style={{ width: '18rem' }}>
      <img className="card-img-top" src={props.fleur.image} alt={props.fleur.nom} />
      <div className="card-body">
        <h4 className="card-title">{props.fleur.nom}</h4>
        <p className="card-text">{props.fleur.description}</p>
        {props.fleur.prixUnitaire !== undefined ? (
          <p className="card-text fw-bold text-success">Prix unitaire : {props.fleur.prixUnitaire} DA</p>
        ) : (
          <p className="card-text text-muted fst-italic">Connectez-vous pour voir le prix</p>
        )}
      </div>
    </div>
  );
}

export default Fleur;
