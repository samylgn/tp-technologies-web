import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { fetchData } from '../utils/api';

function DataLoader(props) {
  const { user, token } = useSelector((state) => state.auth);

  useEffect(() => {
    fetchData('http://localhost:5000/api/bouquets', token)
      .then((data) => {
        if (Array.isArray(data)) props.onBouquetsLoaded(data);
      })
      .catch((err) => console.error(err));

    fetchData('http://localhost:5000/fleurs', token)
      .then((data) => {
        if (Array.isArray(data)) props.onFleursLoaded(data);
      })
      .catch((err) => console.error(err));
  }, [user, token]);

  return null;
}

export default DataLoader;
