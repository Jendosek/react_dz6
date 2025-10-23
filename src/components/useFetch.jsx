import React, { useState, useEffect, useCallback } from 'react';

function useFetch(url, options) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [retry, setRetry] = useState(0);

  const refetch = useCallback(() => {
    setRetry((prev) => prev + 1);
  }, []);

  const optionsString = JSON.stringify(options);

  useEffect(() => {
    const controller = new AbortController();

    const fetchData = async () => {
      setLoading(true);
      setError(null);
      
      try {
        const res = await fetch(url, {
          ...(options || {}),
          signal: controller.signal,
        });

        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }

        const jsonData = await res.json();
        setData(jsonData);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();

    return () => {
      controller.abort();
    };
  }, [url, optionsString, retry]);

  return { data, loading, error, refetch };
}

const API_URL = 'https://jsonplaceholder.typicode.com/todos?_limit=5';

export default function TodosFetcher() {
  const { data, loading, error, refetch } = useFetch(API_URL);

  return (
    <div>
      <button onClick={refetch} disabled={loading}>
        {loading ? 'Завантаження...' : 'Оновити (Refetch)'}
      </button>

      {loading && <p>Завантажуємо дані...</p>}

      {error && <p style={{ color: 'red' }}>Помилка: {error.message}</p>}

      {data && (
        <ul>
          {data.map((todo) => (
            <li key={todo.id}>
              {todo.title} ({todo.completed ? 'Виконано' : 'В процесі'})
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}