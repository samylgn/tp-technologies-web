import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { loginSuccess } from '../store/authSlice';
import { postData } from '../utils/api';

function Login() {
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const data = await postData('http://localhost:5000/api/user', { login, password }, null);
    if (data.error) {
      setError(data.error);
    } else {
      dispatch(loginSuccess({ user: data.user, token: data.token }));
      navigate('/bouquets');
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: '400px' }}>
      <form onSubmit={handleSubmit} className="card p-4 shadow-sm">
        <h3 className="text-center mb-3">Mon Compte</h3>
        {error && <div className="alert alert-danger py-2">{error}</div>}
        <input className="form-control mb-2" placeholder="Login" value={login} onChange={(e) => setLogin(e.target.value)} required />
        <input type="password" className="form-control mb-3" placeholder="Mot de passe" value={password} onChange={(e) => setPassword(e.target.value)} required />
        <button type="submit" className="btn btn-dark w-100">Se connecter</button>
      </form>
    </div>
  );
}

export default Login;
