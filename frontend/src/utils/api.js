export async function fetchData(url, token) {
  const headers = {};
  if (token) headers['Authorization'] = `Bearer ${token}`;
  const response = await fetch(url, { method: 'GET', headers, credentials: 'include' });
  return response.json();
}

export async function postData(url, bodyData, token) {
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers['Authorization'] = `Bearer ${token}`;
  const response = await fetch(url, {
    method: 'POST',
    headers,
    credentials: 'include',
    body: JSON.stringify(bodyData)
  });
  return response.json();
}

export async function sendData(url, method, bodyData, token) {
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers['Authorization'] = `Bearer ${token}`;
  const options = { method, headers, credentials: 'include' };
  if (bodyData) options.body = JSON.stringify(bodyData);
  const response = await fetch(url, options);
  return response.json();
}
