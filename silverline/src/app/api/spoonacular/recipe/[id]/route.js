import { NextResponse } from 'next/server';

export async function GET(request, context) {
  const { id } = await context.params;
  const apiKey = process.env.SPOONACULAR_API_KEY;

  if (!id || id === 'null' || !apiKey || apiKey === 'your_spoonacular_api_key_here') {
    return NextResponse.json({
      live: false,
      ingredients: [
        'Locally foraged Catskills produce',
        'Cold-pressed Hudson Valley olive oil',
        'Maldon smoked sea salt',
        'Estate reduction & micro-herbs',
      ],
      nutrition: [
        { name: 'Protein', amount: '34g' },
        { name: 'Carbohydrates', amount: '28g' },
        { name: 'Fat', amount: '19g' },
      ],
      winePairingText:
        'Pairs effortlessly with high-acid cool-climate whites or earthy Hudson Valley Pinot Noir.',
    });
  }

  try {
    const url = `https://api.spoonacular.com/recipes/${id}/information?apiKey=${apiKey}&includeNutrition=true`;
    const res = await fetch(url, { next: { revalidate: 3600 } });

    if (!res.ok) {
      throw new Error(`Spoonacular recipe status ${res.status}`);
    }

    const data = await res.json();
    const ingredients = (data.extendedIngredients || [])
      .slice(0, 8)
      .map((ing) => ing.original);

    const keyNutrients = ['Protein', 'Carbohydrates', 'Fat'];
    const nutrition = (data.nutrition?.nutrients || [])
      .filter((n) => keyNutrients.includes(n.name))
      .map((n) => ({
        name: n.name,
        amount: `${Math.round(n.amount)}${n.unit}`,
      }));

    return NextResponse.json({
      live: true,
      ingredients,
      nutrition,
      winePairingText:
        data.winePairing?.pairingText ||
        'Recommended with Silverline Estate cool-climate selections.',
    });
  } catch {
    return NextResponse.json({
      live: false,
      ingredients: [
        'Seasonal Catskills farm harvest',
        'Clarified cultured butter',
        'Cracked Tellicherry black pepper',
      ],
      nutrition: [
        { name: 'Protein', amount: '30g' },
        { name: 'Carbohydrates', amount: '24g' },
        { name: 'Fat', amount: '18g' },
      ],
      winePairingText:
        'Balanced acidity and subtle oak complement this composition.',
    });
  }
}