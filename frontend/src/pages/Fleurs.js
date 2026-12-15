import Fleur from '../components/Fleur';

function Fleurs(props) {
  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">Nos Fleurs</h2>
      <div className="d-flex flex-wrap justify-content-center">
        {props.fleurs.map((f) => (
          <Fleur key={f.id} fleur={f} />
        ))}
      </div>
    </div>
  );
}

export default Fleurs;
