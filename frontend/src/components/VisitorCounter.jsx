import { useEffect, useState } from 'react';

export default function VisitorCounter() {
  const [count, setCount] = useState(0);
  const API_URL = process.env.REACT_APP_API_URL;

  useEffect(() => {
    console.log('VisitorCounter mounted, fetching visitor count...');
    console.log('API_URL:', API_URL);
    fetch(`${API_URL}/visitors`)
      .then((res) => res.json())
      .then((data) => setCount(data.total))
      .catch((err) => console.error('Visitor fetch error:', err));
  }, []);

  return <div className='text-sm text-gray-400'>Visitors: {count}</div>;
}