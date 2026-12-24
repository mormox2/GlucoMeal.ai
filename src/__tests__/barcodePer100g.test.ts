import { afterEach, describe, it, expect, vi } from 'vitest';
import { lookupBarcodeProduct } from '../../server/barcode';

const stubProduct = (product: Record<string, unknown>) =>
  vi.stubGlobal(
    'fetch',
    vi.fn(async () => new Response(JSON.stringify({ status: 1, product: { product_name_fr: 'Biscuit', ...product } })))
  );

afterEach(() => vi.unstubAllGlobals());

describe('Glucides pour 100 g d’un produit OpenFoodFacts', () => {
  it('utilise la valeur pour 100 g', async () => {
    stubProduct({ nutriments: { carbohydrates_100g: 60, carbohydrates_value: 15 }, serving_size: '25 g' });
    const res: any = await lookupBarcodeProduct('3017620422003');
    expect(res.items[0].carbs_per_100g).toBe(60);
    expect(res.total_carbs).toBe(15);
  });

  it('ne prend pas une valeur par portion pour une valeur pour 100 g', async () => {
    stubProduct({ nutrition_data_per: 'serving', nutriments: { carbohydrates_value: 15 }, serving_size: '25 g' });
    expect(await lookupBarcodeProduct('3017620422003')).toMatchObject({ code: 'CARBS_UNAVAILABLE' });
  });

  it('refuse une valeur dont la base n’est pas précisée', async () => {
    stubProduct({ nutriments: { carbohydrates_value: 15 } });
    expect(await lookupBarcodeProduct('3017620422003')).toMatchObject({ code: 'CARBS_UNAVAILABLE' });
  });

  it('accepte la valeur saisie quand elle est déclarée pour 100 g', async () => {
    stubProduct({ nutrition_data_per: '100g', nutriments: { carbohydrates_value: 60 } });
    expect(((await lookupBarcodeProduct('3017620422003')) as any).items[0].carbs_per_100g).toBe(60);
  });

  it('refuse plus de 100 g de glucides pour 100 g', async () => {
    stubProduct({ nutriments: { carbohydrates_100g: 240 } });
    expect(await lookupBarcodeProduct('3017620422003')).toMatchObject({ code: 'CARBS_UNAVAILABLE' });
  });
});
