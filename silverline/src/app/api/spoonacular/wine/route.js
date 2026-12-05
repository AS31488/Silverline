import { NextResponse } from 'next/server';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const wine = searchParams.get('wine') || 'pinot_noir';
  const food = searchParams.get('food') || 'duck';
  const apiKey = process.env.SPOONACULAR_API_KEY;

  if (apiKey && apiKey !== 'your_spoonacular_api_key_here') {
    try {
      const [dishPairingRes, wineRecRes] = await Promise.all([
        fetch(
          `https://api.spoonacular.com/food/wine/dishes?apiKey=${apiKey}&wine=${encodeURIComponent(
            wine
          )}`
        ),
        fetch(
          `https://api.spoonacular.com/food/wine/recommendation?apiKey=${apiKey}&wine=${encodeURIComponent(
            wine
          )}&maxPrice=85&number=3`
        ),
      ]);

      const dishData = dishPairingRes.ok ? await dishPairingRes.json() : {};
      const recData = wineRecRes.ok ? await wineRecRes.json() : {};

      if (dishData.text || recData.recommendedWines?.length) {
        return NextResponse.json({
          live: true,
          pairingText:
            dishData.text ||
            `Cool-climate ${wine.replace('_', ' ')} pairs gracefully with roasted poultry, wild mushrooms, and aged cheeses.`,
          pairedDishes: dishData.pairings || ['Duck Confit', 'Wild Mushroom Tart', 'Gruyère'],
          recommendations: recData.recommendedWines || [],
        });
      }
    } catch (error) {
      console.error('Spoonacular wine API fallback:', error);
    }
  }

  // Fallback sommelier notes
  const fallbackNotes = {
    riesling: {
      pairingText:
        'Dry Riesling brings razor-sharp citrus acidity and wet-stone minerality that cuts cleanly through diver scallops, spiced glazes, and soft alpine cheeses.',
      pairedDishes: ['Diver Scallop Crudo', 'Dungeness Crab', 'Triple-Cream Brie'],
    },
    pinot_noir: {
      pairingText:
        'High-elevation Pinot Noir offers silky tannins and red berry brightness, mirroring seared duck breast, roasted beets, and earthy chanterelles.',
      pairedDishes: ['Smoked Duck Breast', 'Wild Mushroom Risotto', 'Roasted Beet Chèvre'],
    },
    cabernet_franc: {
      pairingText:
        'Hudson Valley Cabernet Franc delivers savory herbal lift, dark plum, and graphite structure built for 14-hour braised short rib and dry-aged ribeye.',
      pairedDishes: ['Cabernet-Braised Short Rib', 'Charred Lamb Rack', 'Aged Comté'],
    },
    chardonnay: {
      pairingText:
        'Lightly oaked mountain Chardonnay balances orchard fruit with saline tension, ideal alongside brown-butter halibut and roasted root vegetables.',
      pairedDishes: ['Cast-Iron Halibut', 'Lobster Ravioli', 'Truffle Roast Chicken'],
    },
    rose: {
      pairingText:
        'Bone-dry Limestone Rosé bridges crisp white-wine refreshment with red-fruit structure—made for heirloom burrata and garden salads.',
      pairedDishes: ['Hudson Valley Burrata', 'Salt-Roasted Beets', 'Grilled Prawns'],
    },
    sparkling_wine: {
      pairingText:
        'Traditional-method Brut Champagne-style bubbles cleanse the palate with brioche and green apple notes from first oysters to lemon olive oil cake.',
      pairedDishes: ['East Coast Oysters', 'Scallop Crudo', 'Meyer Lemon Tart'],
    },
  };

  const selected = fallbackNotes[wine] || fallbackNotes.pinot_noir;

  return NextResponse.json({
    live: false,
    pairingText: selected.pairingText,
    pairedDishes: selected.pairedDishes,
    recommendations: [],
  });
}