import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { fetchData } from '../utils/api';

function DataLoader(props) {
  const token = useSelector((state) => state.auth.token);

  useEffect(() => {
    fetchData('http://localhost:5000/api/bouquets', token)
      .then((data) => {
        localStorage.setItem('bouquets', JSON.stringify(data));
        props.onBouquetsLoaded(data);
      })
      .catch((err) => console.error(err));

    fetchData('http://localhost:5000/fleurs', token)
      .then((data) => {
        localStorage.setItem('fleurs', JSON.stringify(data));
        props.onFleursLoaded(data);
      })
      .catch((err) => console.error(err));
  }, [token]);

  return null;
}

export default DataLoader;
