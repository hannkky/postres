import { useCallback, useEffect, useMemo, useState } from 'react';

const API_URL = 'https://www.themealdb.com/api/json/v1/1/filter.php?c=Dessert';

export function useDesserts() {
  const [desserts, setDesserts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);

  const fetchDesserts = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error('No pudimos obtener la lista de postres.');
      const data = await response.json();
      const parsed = (data.meals ?? []).map((meal) => ({
        id: meal.idMeal,
        name: meal.strMeal,
        thumbnail: meal.strMealThumb,
      }));
      setDesserts(parsed);
      setLastUpdated(new Date());
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error desconocido al cargar postres.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDesserts();
  }, [fetchDesserts]);

  const metadata = useMemo(
    () => ({
      total: desserts.length,
      lastUpdated,
    }),
    [desserts, lastUpdated]
  );

  return { desserts, loading, error, refetch: fetchDesserts, metadata };
}

