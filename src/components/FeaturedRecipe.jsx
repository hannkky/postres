import React, { useEffect, useMemo, useState } from 'react';

const DETAILS_URL = 'https://www.themealdb.com/api/json/v1/1/lookup.php?i=';

function mapIngredients(meal) {
  const pairs = [];
  for (let i = 1; i <= 8; i += 1) {
    const ingredient = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    if (ingredient && ingredient.trim()) {
      pairs.push(`${ingredient.trim()} ${measure ? `(${measure.trim()})` : ''}`.trim());
    }
  }
  return pairs;
}

export function FeaturedRecipe({ dessertId }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    if (!dessertId) return () => undefined;
    setLoading(true);
    setError(null);
    fetch(`${DETAILS_URL}${dessertId}`)
      .then((res) => {
        if (!res.ok) throw new Error('No pudimos cargar la receta.');
        return res.json();
      })
      .then((json) => {
        if (!active) return;
        const meal = json.meals?.[0];
        if (meal) {
          setData({
            name: meal.strMeal,
            instructions: meal.strInstructions,
            area: meal.strArea,
            thumb: meal.strMealThumb,
            ingredients: mapIngredients(meal),
          });
        } else {
          setData(null);
        }
      })
      .catch((err) => {
        if (active) setError(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [dessertId]);

  const shortInstructions = useMemo(() => {
    if (!data?.instructions) return '';
    return data.instructions.split('. ').slice(0, 3).join('. ') + '.';
  }, [data]);

  if (!dessertId) {
    return (
      <section className="recipe-panel">
        <p className="muted small">Selecciona un postre o toca un favorito para ver la receta paso a paso.</p>
      </section>
    );
  }

  if (loading) {
    return (
      <section className="recipe-panel">
        <p className="muted small">Buscando la receta destacada...</p>
      </section>
    );
  }

  if (error) {
    return (
      <section className="recipe-panel">
        <p className="muted small">No pudimos cargar la receta: {error}</p>
      </section>
    );
  }

  if (!data) return null;

  return (
    <section className="recipe-panel">
      <div className="recipe-image">
        <img src={data.thumb} alt={data.name} loading="lazy" />
      </div>
      <div className="recipe-body">
        <p className="eyebrow">Receta destacada</p>
        <h2>{data.name}</h2>
        <p className="muted small">{data.area ? `Origen: ${data.area}` : 'Origen desconocido'}</p>
        <p className="muted">{shortInstructions}</p>
        {data.ingredients.length ? (
          <div>
            <p className="muted small">Ingredientes rapidos:</p>
            <ul className="ingredients">
              {data.ingredients.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  );
}
