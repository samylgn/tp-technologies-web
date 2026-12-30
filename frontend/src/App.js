import './App.css';
import { BrowserRouter, Link, Routes, Route } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { loginSuccess, logoutSuccess } from './store/authSlice';
import { fetchData, postData, sendData } from './utils/api';

import Home from './pages/Home';
import Bouquets from './pages/Bouquets';
import Fleurs from './pages/Fleurs';
import Login from './pages/Login';
import Panier from './pages/Panier';
import MesAchats from './pages/MesAchats';
import Backoffice from './pages/Backoffice';
import DataLoader from './components/DataLoader';

function App() {
  const { user, token, cart } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  function isAuthentificated() {
    return user !== null;
  }

  function whoIsAuthentificated() {
    return user ? user.nomComplet : 'Mon Compte';
  }

  const [bouquets, setBouquets] = useState([]);
  const [fleurs, setFleurs] = useState([]);

  // Question 5 : Recharger l'utilisateur depuis le cookie httpOnly au démarrage / F5
  useEffect(() => {
    fetch('http://localhost:5000/api/user/me', { credentials: 'include' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && data.user) {
          dispatch(loginSuccess({ user: data.user, token: null }));
        }
      })
      .catch(() => {});
  }, [dispatch]);

  const reloadBouquets = () => {
    fetchData('http://localhost:5000/api/bouquets', token).then((data) => {
      if (Array.isArray(data)) setBouquets(data);
    });
  };

  const handleLogout = async () => {
    await postData('http://localhost:5000/api/user/logout', {}, token);
    dispatch(logoutSuccess());
  };

  const handleLike = (idBouquet) => {
    if (!isAuthentificated()) return;
    const currentUser = { id: user.id, nomComplet: user.nomComplet };

    const updated = bouquets.map((b) => {
      if (b.id === idBouquet) {
        const newLiked = !b.liked;
        const count = b.likesCount || 0;
        const newCount = newLiked ? count + 1 : Math.max(0, count - 1);
        const likers = b.Likers || [];
        const updatedLikers = newLiked
          ? [...likers.filter((u) => u.id !== currentUser.id), currentUser]
          : likers.filter((u) => u.id !== currentUser.id);

        fetchData(`http://localhost:5000/like?id=${idBouquet}`, token);
        return { ...b, liked: newLiked, likesCount: newCount, Likers: updatedLikers };
      }
      return b;
    });

    setBouquets(updated);
  };

  const handleAddBouquet = async (newBouquet) => {
    const res = await postData('http://localhost:5000/api/bouquets', newBouquet, token);
    if (res.error) return alert(res.error);
    reloadBouquets();
  };

  const handleUpdateBouquet = async (id, updatedFields) => {
    const res = await sendData(`http://localhost:5000/api/bouquets/${id}`, 'PUT', updatedFields, token);
    if (res.error) return alert(res.error);
    reloadBouquets();
  };

  const handleDeleteBouquet = async (id) => {
    const res = await sendData(`http://localhost:5000/api/bouquets/${id}`, 'DELETE', null, token);
    if (res.error) return alert(res.error);
    reloadBouquets();
  };

  return (
    <BrowserRouter>
      <div className="App d-flex flex-column min-vh-100">
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
          <div className="container-fluid">
            <Link className="navbar-brand" to="/home">Fleurs & Bouquets</Link>
            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navMenu">
              <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navMenu">
              <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                <li className="nav-item"><Link className="nav-link" to="/home">Accueil</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/bouquets">Bouquets</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/fleurs">Fleurs</Link></li>
                {isAuthentificated() && (
                  <li className="nav-item"><Link className="nav-link" to="/panier">Panier ({cart.length})</Link></li>
                )}
                {user?.role === 'employe' && (
                  <li className="nav-item"><Link className="nav-link text-warning" to="/backoffice">Backoffice</Link></li>
                )}
              </ul>

              <ul className="navbar-nav ms-auto">
                {!isAuthentificated() ? (
                  <li className="nav-item"><Link className="nav-link" to="/login">Mon Compte</Link></li>
                ) : (
                  <li className="nav-item dropdown">
                    <button className="btn btn-outline-light dropdown-toggle" data-bs-toggle="dropdown">
                      {whoIsAuthentificated()}
                    </button>
                    <ul className="dropdown-menu dropdown-menu-end">
                      <li><Link className="dropdown-item" to="/mes-achats">Mes achats</Link></li>
                      <li><hr className="dropdown-divider" /></li>
                      <li><button className="dropdown-item text-danger" onClick={handleLogout}>Logout</button></li>
                    </ul>
                  </li>
                )}
              </ul>
            </div>
          </div>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/bouquets" element={
            <Bouquets
              bouquets={bouquets}
              onLike={handleLike}
              isAuth={isAuthentificated()}
              onAddBouquet={handleAddBouquet}
              onUpdateBouquet={handleUpdateBouquet}
              onDeleteBouquet={handleDeleteBouquet}
            />
          } />
          <Route path="/fleurs" element={<Fleurs fleurs={fleurs} />} />
          <Route path="/login" element={<Login />} />
          <Route path="/panier" element={<Panier />} />
          <Route path="/mes-achats" element={<MesAchats />} />
          <Route path="/backoffice" element={<Backoffice onBouquetCreated={reloadBouquets} />} />
        </Routes>

        <DataLoader
          onBouquetsLoaded={(data) => setBouquets(data)}
          onFleursLoaded={(data) => setFleurs(data)}
        />

        <footer className="bg-dark text-light text-center py-3 mt-auto">
          <p className="mb-0">&copy; 2026 Fleurs & Bouquets. Tous droits réservés.</p>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
