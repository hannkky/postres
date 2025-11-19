import { useCallback, useEffect, useMemo, useState } from 'react';

export type Dessert = {
  id: string;
  name: string;
  thumbnail: string;
};

type ApiDessert = {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
};

const API_URL = 'https://www.themealdb.com/api/json/v1/1/filter.php?c=Dessert';

export function useDesserts() {
  const [desserts, setDesserts] = useState<Dessert[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const fetchDesserts = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error('No pudimos obtener la lista de postres.');
      const data = (await res.json()) as { meals: ApiDessert[] | null };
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
    [desserts.length, lastUpdated]
  );

  return { desserts, loading, error, refetch: fetchDesserts, metadata };
}

