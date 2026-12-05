import { NextResponse } from 'next/server';
import { TRACK_MENU_CURATIONS } from '@/data/catalog';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('query')?.trim() || '';
  const course = searchParams.get('course') || 'All';
  const diet = searchParams.get('diet') || 'All';

  const apiKey = process.env.SPOONACULAR_API_KEY;

  let filteredCurations = TRACK_MENU_CURATIONS.filter((item) => {
    const matchesCourse = course === 'All' || item.course === course;
    const matchesDiet =
      diet === 'All' ||
      item.dietary.some((d) => d.toLowerCase() === diet.toLowerCase());
    const matchesQuery =
      !query ||
      item.song.toLowerCase().includes(query.toLowerCase()) ||
      item.artist.toLowerCase().includes(query.toLowerCase()) ||
      item.fallbackTitle.toLowerCase().includes(query.toLowerCase());
    return matchesCourse && matchesDiet && matchesQuery;
  });

  // If user searches an open ingredient/dish via Spoonacular API
  if (apiKey && apiKey !== 'your_spoonacular_api_key_here') {
    try {
      const searchUrl = new URL('https://api.spoonacular.com/recipes/complexSearch');
      searchUrl.searchParams.set('apiKey', apiKey);
      searchUrl.searchParams.set(
        'query',
        query || 'fine dining seasonal dinner'
      );
      searchUrl.searchParams.set('number', '8');
      searchUrl.searchParams.set('addRecipeInformation', 'true');
      searchUrl.searchParams.set('addRecipeNutrition', 'true');

      if (diet !== 'All') {
        searchUrl.searchParams.set('diet', diet.toLowerCase());
      }

      const res = await fetch(searchUrl.toString(), {
        next: { revalidate: 3600 },
      });

      if (res.ok) {
        const data = await res.json();
        const apiRecipes = data.results || [];

        // Blend live Spoonacular dishes with our 2000s-2010s track curations
        const enriched = (filteredCurations.length ? filteredCurations : TRACK_MENU_CURATIONS).map(
          (curation, idx) => {
            const match = apiRecipes[idx % Math.max(apiRecipes.length, 1)];
            const caloriesNutrient = match?.nutrition?.nutrients?.find(
              (n) => n.name === 'Calories'
            );

            return {
              ...curation,
              spoonacularId: match?.id || null,
              title: query && match ? match.title : curation.fallbackTitle,
              image: match?.image || curation.fallbackImage,
              readyInMinutes: match?.readyInMinutes || 35,
              calories: caloriesNutrient
                ? Math.round(caloriesNutrient.amount)
                : curation.fallbackCalories,
              source: 'spoonacular-live',
            };
          }
        );

        return NextResponse.json({ dishes: enriched, live: true });
      }
    } catch (error) {
      console.error('Spoonacular menu fetch fallback triggered:', error);
    }
  }

  // Resilient fallback response when SPOONACULAR_API_KEY is unset or quota-limited
  const fallbackDishes = filteredCurations.map((item) => ({
    ...item,
    spoonacularId: null,
    title: item.fallbackTitle,
    image: item.fallbackImage,
    readyInMinutes: 35,
    calories: item.fallbackCalories,
    source: 'curated-fallback',
  }));

  return NextResponse.json({ dishes: fallbackDishes, live: false });
}