import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="container mt-5">
      <div className="p-5 mb-4 bg-light rounded-3 text-center shadow-sm">
        <h1 className="display-4">L'Art Floral à Votre Porte</h1>
        <p className="lead">Découvrez nos bouquets artisanaux et nos fleurs fraîches sélectionnées avec soin.</p>
        <Link to="/bouquets" className="btn btn-dark btn-lg mt-2">Découvrir nos Bouquets</Link>
      </div>
    </div>
  );
}

export default Home;
