import Bouquet from '../components/Bouquet';

function Bouquets(props) {
  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">Nos Bouquets</h2>
      <div className="d-flex flex-wrap justify-content-center">
        {props.bouquets.map((b) => (
          <Bouquet key={b.id} bouquet={b} onLike={props.onLike} isAuth={props.isAuth} />
        ))}
      </div>
    </div>
  );
}

export default Bouquets;
