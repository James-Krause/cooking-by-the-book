import { ChangeDetectionStrategy, Component, computed, effect, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

export type RecipeCategory = 'Breakfast' | 'Lunch' | 'Dinner' | 'Dessert';

export interface Recipe {
  id: string;
  title: string;
  category: RecipeCategory;
  prepTime: number; // in minutes
  cookTime: number; // in minutes
  servings: number;
  description: string;
  ingredients: string[];
  instructions: string[];
  artworkKey: CulinaryArtworkKey;
  themeGradient: string;
  imageUrl?: string;
  isCustom?: boolean;
  createdAt: number;
}

export type CulinaryArtworkKey =
  | 'pizza'
  | 'pasta'
  | 'bowl'
  | 'skillet'
  | 'cake'
  | 'salad'
  | 'pancakes'
  | 'tacos'
  | 'noodles'
  | 'pastry'
  | 'avocado'
  | 'curry';

const INITIAL_RECIPES: Recipe[] = [
  
  {
    id: 'amazing-awesome-cool-soup',
    title: 'Amazing Awesome Cool Soup',
    category: 'Lunch',
    prepTime: 61,
    cookTime: 0,
    servings: 1,
    description: 'This soup is just a test entry but it is still pretty good!',
    ingredients: [
      '1 cup of water.',
      '1 cup of water.',
      '1 cup of water.',
      '1 cup of water.',
      '1 cup of milk.',
      '1 cup of chopped up carrots'
    ],
    instructions: [
      'Throw everything into the pot, and bring to a boil.',
	  'Wait for 1 hour.',
	  'Turn off the stove and wait 1 minute.',
	  'Pour the soup into bowls and eat immediately as it is only good fresh.',

    ],
    artworkKey: 'bowl',
    themeGradient: 'from-rose-100 via-purple-100 to-indigo-100',
    imageUrl: 'https://media.istockphoto.com/id/1170460860/photo/moldy-soup-in-a-pot-poor-storage-concept-top-view-on-wooden-background-with-copy-space.jpg?s=612x612&w=0&k=20&c=3Z036t6RUiXJNulWNEybziV1iaSPYOI79pd6VHRsV_8=',
    createdAt: Date.now() - 300000
  },
  
  
  {
    id: 'rec-berry-smoothie-bowl',
    title: 'Berry Oat Smoothie Bowl',
    category: 'Breakfast',
    prepTime: 10,
    cookTime: 0,
    servings: 1,
    description: 'Thick, velvety antioxidant-rich wild blueberry and raspberry smoothie bowl topped with crunchy toasted oats, chia seeds, and sliced banana.',
    ingredients: [
      '1 cup frozen mixed berries (blueberries, raspberries, strawberries)',
      '1 frozen ripe banana, sliced',
      '1/4 cup rolled oats',
      '1/2 cup unsweetened almond milk',
      '2 tbsp Greek yogurt (or coconut yogurt)',
      '1 tbsp chia seeds',
      '1 tbsp toasted sliced almonds',
      '1 tsp pure maple syrup or honey'
    ],
    instructions: [
      'Place frozen berries, frozen banana, rolled oats, almond milk, and Greek yogurt into a high-speed blender.',
      'Blend on low speed first, using a tamper if needed, then increase to high until completely thick, smooth, and spoonable.',
      'Spoon the chilled smoothie base into a wide ceramic breakfast bowl.',
      'Arrange fresh berries, chia seeds, toasted almonds, and a drizzle of maple syrup neatly in rows on top.',
      'Serve immediately with a spoon while frosty.'
    ],
    artworkKey: 'bowl',
    themeGradient: 'from-rose-100 via-purple-100 to-indigo-100',
    imageUrl: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?auto=format&fit=crop&w=1000&q=80',
    createdAt: Date.now() - 300000
  },

  {
    id: 'rec-honey-garlic-chicken',
    title: 'Crispy Honey Garlic Chicken',
    category: 'Lunch',
    prepTime: 15,
    cookTime: 18,
    servings: 3,
    description: 'Golden, crispy pan-seared chicken bites glazed in a sticky, savory-sweet honey, soy, and roasted garlic reduction served over steamed jasmine rice.',
    ingredients: [
      '1.5 lbs boneless skinless chicken thighs, cut into bite-sized pieces',
      '1/3 cup cornstarch',
      '3 tbsp neutral oil for pan-frying',
      '1/3 cup raw wildflower honey',
      '3 tbsp low-sodium soy sauce',
      '4 cloves garlic, minced',
      '1 tbsp rice vinegar',
      '1 tsp toasted sesame seeds',
      '2 green onions, thinly sliced'
    ],
    instructions: [
      'Season chicken pieces with salt and pepper, then toss thoroughly in cornstarch until evenly coated.',
      'Whisk together honey, soy sauce, minced garlic, and rice vinegar in a small bowl.',
      'Heat oil in a large nonstick or cast-iron skillet over medium-high heat. Cook chicken in batches for 6–7 minutes until golden brown and crispy.',
      'Drain excess oil from the pan, return all chicken to the skillet, and pour the honey garlic sauce over top.',
      'Simmer for 2–3 minutes, tossing constantly until the glaze thickens and clings to every piece.',
      'Garnish with toasted sesame seeds and sliced green onions.'
    ],
    artworkKey: 'skillet',
    themeGradient: 'from-yellow-100 via-amber-100 to-orange-100',
    imageUrl: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=1000&q=80',
    createdAt: Date.now() - 200000
  },

  {
    id: 'rec-chocolate-lava-cake',
    title: 'Molten Chocolate Lava Cake',
    category: 'Dessert',
    prepTime: 15,
    cookTime: 13,
    servings: 2,
    description: 'Decadent dark chocolate cakes with crisp, tender exteriors that give way to a warm, rich liquid chocolate truffle center.',
    ingredients: [
      '4 oz high-quality dark chocolate (70% cacao), chopped',
      '1/2 cup (1 stick) unsalted butter, plus extra for greasing',
      '1 cup powdered sugar',
      '2 whole large eggs',
      '2 large egg yolks',
      '6 tbsp all-purpose flour',
      '1/4 tsp espresso powder',
      'Pinch of sea salt',
      'Cocoa powder for dusting ramekins'
    ],
    instructions: [
      'Preheat oven to 425°F (220°C). Generously butter two 6-ounce ramekins and dust the insides with cocoa powder.',
      'Melt dark chocolate and butter together in a heatproof bowl over simmering water (or in 20-second microwave bursts) until smooth.',
      'Whisk powdered sugar, whole eggs, and egg yolks into the warm chocolate mixture until glossy.',
      'Gently fold in flour, espresso powder, and sea salt just until no dry streaks remain.',
      'Divide batter evenly between the prepared ramekins and bake for 12–13 minutes until edges are firm but centers remain soft.',
      'Let cool for 1 minute, run a knife around the edges, invert onto dessert plates, and serve immediately.'
    ],
    artworkKey: 'cake',
    themeGradient: 'from-stone-200 via-amber-100 to-rose-100',
    imageUrl: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?auto=format&fit=crop&w=1000&q=80',
    createdAt: Date.now() - 100000
  },

  {
    id: 'rec-mediterranean-quinoa-salad',
    title: 'Herb & Lemon Quinoa Bowl',
    category: 'Lunch',
    prepTime: 15,
    cookTime: 15,
    servings: 2,
    description: 'Refreshing Mediterranean grain salad loaded with fluffy quinoa, crisp English cucumber, heirloom cherry tomatoes, Kalamata olives, and creamy feta.',
    ingredients: [
      '1 cup tri-color quinoa, rinsed',
      '2 cups vegetable broth',
      '1 cup cherry tomatoes, halved',
      '1/2 English cucumber, diced',
      '1/3 cup Kalamata olives, pitted and sliced',
      '1/2 cup crumbled sheep’s milk feta cheese',
      '1/4 cup fresh mint and parsley, chopped',
      '3 tbsp extra-virgin olive oil',
      '2 tbsp fresh lemon juice'
    ],
    instructions: [
      'Combine rinsed quinoa and vegetable broth in a saucepan. Bring to a boil, cover, reduce to low, and simmer for 15 minutes.',
      'Remove from heat and let stand covered for 5 minutes, then fluff with a fork and allow to cool slightly.',
      'In a large salad bowl, whisk together olive oil, lemon juice, sea salt, and black pepper.',
      'Add warm or room-temperature quinoa, cherry tomatoes, cucumber, olives, and fresh herbs.',
      'Toss gently to combine and finish with crumbled feta cheese on top.'
    ],
    artworkKey: 'salad',
    themeGradient: 'from-emerald-100 via-teal-50 to-lime-100',
    imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1000&q=80',
    createdAt: Date.now() - 50000
  }
];

const THEME_OPTIONS = [
  { label: 'Warm Terracotta', value: 'from-amber-100 via-orange-100 to-rose-100' },
  { label: 'Garden Sage', value: 'from-emerald-100 via-teal-50 to-lime-100' },
  { label: 'Berry Blush', value: 'from-rose-100 via-purple-100 to-indigo-100' },
  { label: 'Golden Honey', value: 'from-yellow-100 via-amber-100 to-orange-100' },
  { label: 'Artisan Cocoa', value: 'from-stone-200 via-amber-100 to-rose-100' }
];

const ARTWORK_OPTIONS: { key: CulinaryArtworkKey; label: string }[] = [
  { key: 'skillet', label: 'Skillet' },
  { key: 'salad', label: 'Salad' },
  { key: 'pasta', label: 'Pasta' },
  { key: 'pizza', label: 'Pizza' },
  { key: 'pancakes', label: 'Pancakes' },
  { key: 'cake', label: 'Cake' },
  { key: 'tacos', label: 'Tacos' },
  { key: 'noodles', label: 'Noodles' },
  { key: 'pastry', label: 'Pastry' },
  { key: 'bowl', label: 'Bowl' },
  { key: 'avocado', label: 'Avocado' },
  { key: 'curry', label: 'Curry' }
];

const STORAGE_RECIPES_KEY = 'culinary_haven_recipes_v2';
const STORAGE_FAVORITES_KEY = 'culinary_haven_favorites_v2';

@Component({
  selector: 'app-root',
  imports: [CommonModule, ReactiveFormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`
    :host {
      display: block;
      min-height: 100vh;
      background-color: #FAF7F2;
      color: #292524;
      font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    }

    *, *::before, *::after {
      box-sizing: border-box;
    }

    .font-serif-display {
      font-family: 'Fraunces', 'Playfair Display', Georgia, serif;
    }


    .max-w-7xl { max-width: 80rem; }
    .max-w-3xl { max-width: 48rem; }
    .max-w-2xl { max-width: 42rem; }
    .max-w-lg { max-width: 32rem; }
    .mx-auto { margin-left: auto; margin-right: auto; }
    .my-auto { margin-top: auto; margin-bottom: auto; }
    .my-8 { margin-top: 2rem; margin-bottom: 2rem; }
    .mb-8 { margin-bottom: 2rem; }
    .mb-4 { margin-bottom: 1rem; }
    .mb-3 { margin-bottom: 0.75rem; }
    [class*="mb-1.5"] { margin-bottom: 0.375rem; }
    .mt-1 { margin-top: 0.25rem; }
    [class*="mt-0.5"] { margin-top: 0.125rem; }
    .mt-2 { margin-top: 0.5rem; }
    [class*="mt-2.5"] { margin-top: 0.625rem; }
    .mt-5 { margin-top: 1.25rem; }
    .mt-6 { margin-top: 1.5rem; }
    .pt-4 { padding-top: 1rem; }
    .p-2 { padding: 0.5rem; }
    [class*="p-2.5"] { padding: 0.625rem; }
    [class*="p-3.5"] { padding: 0.875rem; }
    .p-4 { padding: 1rem; }
    .p-5 { padding: 1.25rem; }
    .p-6 { padding: 1.5rem; }
    .p-12 { padding: 3rem; }
    .px-2 { padding-left: 0.5rem; padding-right: 0.5rem; }
    [class*="px-2.5"] { padding-left: 0.625rem; padding-right: 0.625rem; }
    .px-3 { padding-left: 0.75rem; padding-right: 0.75rem; }
    [class*="px-3.5"] { padding-left: 0.875rem; padding-right: 0.875rem; }
    .px-4 { padding-left: 1rem; padding-right: 1rem; }
    .px-5 { padding-left: 1.25rem; padding-right: 1.25rem; }
    .px-6 { padding-left: 1.5rem; padding-right: 1.5rem; }
    [class*="py-0.5"] { padding-top: 0.125rem; padding-bottom: 0.125rem; }
    .py-1 { padding-top: 0.25rem; padding-bottom: 0.25rem; }
    [class*="py-1.5"] { padding-top: 0.375rem; padding-bottom: 0.375rem; }
    .py-2 { padding-top: 0.5rem; padding-bottom: 0.5rem; }
    [class*="py-2.5"] { padding-top: 0.625rem; padding-bottom: 0.625rem; }
    .py-3 { padding-top: 0.75rem; padding-bottom: 0.75rem; }
    .py-4 { padding-top: 1rem; padding-bottom: 1rem; }
    .py-5 { padding-top: 1.25rem; padding-bottom: 1.25rem; }
    .py-8 { padding-top: 2rem; padding-bottom: 2rem; }
    .pl-12 { padding-left: 3rem; }
    .pr-4 { padding-right: 1rem; }
    .pr-12 { padding-right: 3rem; }

 
    .hidden { display: none; }
    .block { display: block; }
    .flex { display: flex; }
    .inline-flex { display: inline-flex; }
    .grid { display: grid; }
    .flex-1 { flex: 1 1 0%; }
    .flex-col { flex-direction: column; }
    .shrink-0 { flex-shrink: 0; }
    .items-center { align-items: center; }
    .items-start { align-items: flex-start; }
    .justify-center { justify-content: center; }
    .justify-between { justify-content: space-between; }
    .justify-end { justify-content: flex-end; }
    .gap-1 { gap: 0.25rem; }
    [class*="gap-1.5"] { gap: 0.375rem; }
    .gap-2 { gap: 0.5rem; }
    [class*="gap-2.5"] { gap: 0.625rem; }
    .gap-3 { gap: 0.75rem; }
    [class*="gap-3.5"] { gap: 0.875rem; }
    .gap-4 { gap: 1rem; }
    .gap-6 { gap: 1.5rem; }
    [class*="space-y-2.5"] > * + * { margin-top: 0.625rem; }
    .space-y-4 > * + * { margin-top: 1rem; }
    .space-y-6 > * + * { margin-top: 1.5rem; }
    .space-y-8 > * + * { margin-top: 2rem; }
    .grid-cols-1 { grid-template-columns: repeat(1, minmax(0, 1fr)); }
    .grid-cols-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
    .grid-cols-4 { grid-template-columns: repeat(4, minmax(0, 1fr)); }


    .w-2 { width: 0.5rem; }
    [class*="w-3.5"] { width: 0.875rem; }
    .w-4 { width: 1rem; }
    .w-5 { width: 1.25rem; }
    .w-6 { width: 1.5rem; }
    .w-7 { width: 1.75rem; }
    .w-8 { width: 2rem; }
    .w-9 { width: 2.25rem; }
    .w-10 { width: 2.5rem; }
    .w-11 { width: 2.75rem; }
    .w-20 { width: 5rem; }
    .w-28 { width: 7rem; }
    .w-32 { width: 8rem; }
    .w-60 { width: 15rem; }
    .w-full { width: 100%; }
    .h-2 { height: 0.5rem; }
    [class*="h-3.5"] { height: 0.875rem; }
    .h-4 { height: 1rem; }
    .h-5 { height: 1.25rem; }
    .h-6 { height: 1.5rem; }
    .h-7 { height: 1.75rem; }
    .h-8 { height: 2rem; }
    .h-9 { height: 2.25rem; }
    .h-10 { height: 2.5rem; }
    .h-11 { height: 2.75rem; }
    .h-20 { height: 5rem; }
    .h-28 { height: 7rem; }
    .h-32 { height: 8rem; }
    .h-48 { height: 12rem; }
    .h-56 { height: 14rem; }
    .h-60 { height: 15rem; }
    .h-full { height: 100%; }
    [class*="max-h-[90vh]"] { max-height: 90vh; }
    [class*="max-h-[92vh]"] { max-height: 92vh; }
    .sticky { position: sticky; }
    .fixed { position: fixed; }
    .relative { position: relative; }
    .absolute { position: absolute; }
    .inset-0 { top: 0; right: 0; bottom: 0; left: 0; }
    .inset-y-0 { top: 0; bottom: 0; }
    .inset-x-4 { left: 1rem; right: 1rem; }
    .top-0 { top: 0; }
    [class*="top-3.5"] { top: 0.875rem; }
    .top-4 { top: 1rem; }
    [class*="top-1/2"] { top: 50%; }
    .right-0 { right: 0; }
    [class*="right-3.5"] { right: 0.875rem; }
    .right-8 { right: 2rem; }
    .left-0 { left: 0; }
    [class*="left-3.5"] { left: 0.875rem; }
    [class*="left-1/2"] { left: 50%; }
    .bottom-6 { bottom: 1.5rem; }
    [class*="-translate-x-1/2"] { transform: translateX(-50%); }
    [class*="-translate-y-1/2"] { transform: translateY(-50%); }
    .z-10 { z-index: 10; }
    .z-30 { z-index: 30; }
    .z-50 { z-index: 50; }
    .overflow-hidden { overflow: hidden; }
    .overflow-x-auto { overflow-x: auto; }
    .overflow-y-auto { overflow-y: auto; }
    .pointer-events-none { pointer-events: none; }
    .select-none { user-select: none; }
    .cursor-pointer { cursor: pointer; }
    .whitespace-nowrap { white-space: nowrap; }
    .object-cover { object-fit: cover; }

  
    .bg-white { background-color: #ffffff; }
    [class*="bg-white/80"] { background-color: rgba(255, 255, 255, 0.8); }
    [class*="bg-white/90"] { background-color: rgba(255, 255, 255, 0.9); }
    [class*="bg-white/95"] { background-color: rgba(255, 255, 255, 0.95); }
    [class*="bg-white/60"] { background-color: rgba(255, 255, 255, 0.6); }
    [class*="bg-white/20"] { background-color: rgba(255, 255, 255, 0.2); }
    [class*="bg-[#FAF7F2]"] { background-color: #FAF7F2; }
    [class*="bg-[#FAF7F2]/90"] { background-color: rgba(250, 247, 242, 0.9); }
    [class*="bg-[#F3ECE1]"] { background-color: #F3ECE1; }
    [class*="bg-[#F3ECE1]/60"] { background-color: rgba(243, 236, 225, 0.6); }
    [class*="bg-[#EFE8DC]"] { background-color: #EFE8DC; }
    [class*="bg-[#C85A32]"] { background-color: #C85A32; }
    [class*="bg-[#C85A32]/15"] { background-color: rgba(200, 90, 50, 0.15); }
    [class*="bg-[#4A6B53]"] { background-color: #4A6B53; }
    [class*="bg-[#4A6B53]/10"] { background-color: rgba(74, 107, 83, 0.1); }
    [class*="bg-[#4A6B53]/95"] { background-color: rgba(74, 107, 83, 0.95); }
    [class*="bg-[#68A377]"] { background-color: #68A377; }
    .bg-stone-100 { background-color: #f5f5f4; }
    .bg-stone-200 { background-color: #e7e5e4; }
    .bg-stone-900 { background-color: #1c1917; }
    [class*="bg-stone-950/50"] { background-color: rgba(12, 10, 9, 0.5); }
    .bg-rose-500 { background-color: #f43f5e; }
    .bg-rose-600 { background-color: #e11d48; }
    .bg-gradient-to-br { background-image: linear-gradient(to bottom right, var(--tw-gradient-stops, #fef3c7, #ffedd5)); }
    .from-amber-100 { --tw-gradient-from: #fef3c7; --tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to, rgba(254, 243, 199, 0)); }
    .via-orange-100 { --tw-gradient-stops: var(--tw-gradient-from), #ffedd5, var(--tw-gradient-to, rgba(255, 237, 213, 0)); }
    .to-rose-100 { --tw-gradient-to: #ffe4e6; }
    .from-orange-100 { --tw-gradient-from: #ffedd5; --tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to, rgba(255, 237, 213, 0)); }
    .via-amber-50 { --tw-gradient-stops: var(--tw-gradient-from), #fffbeb, var(--tw-gradient-to, rgba(255, 251, 235, 0)); }
    .to-yellow-100 { --tw-gradient-to: #fef9c3; }
    .from-rose-100 { --tw-gradient-from: #ffe4e6; --tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to, rgba(255, 228, 230, 0)); }
    .via-purple-100 { --tw-gradient-stops: var(--tw-gradient-from), #f3e8ff, var(--tw-gradient-to, rgba(243, 232, 255, 0)); }
    .to-indigo-100 { --tw-gradient-to: #e0e7ff; }
    .from-yellow-100 { --tw-gradient-from: #fef9c3; --tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to, rgba(254, 249, 195, 0)); }
    .via-amber-100 { --tw-gradient-stops: var(--tw-gradient-from), #fef3c7, var(--tw-gradient-to, rgba(254, 243, 199, 0)); }
    .to-orange-100 { --tw-gradient-to: #ffedd5; }
    .from-stone-200 { --tw-gradient-from: #e7e5e4; --tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to, rgba(231, 229, 228, 0)); }
    .from-emerald-100 { --tw-gradient-from: #d1fae5; --tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to, rgba(209, 250, 229, 0)); }
    .via-teal-50 { --tw-gradient-stops: var(--tw-gradient-from), #f0fdfa, var(--tw-gradient-to, rgba(240, 253, 250, 0)); }
    .to-lime-100 { --tw-gradient-to: #ecfccb; }

    .text-white { color: #ffffff; }
    .text-stone-400 { color: #a8a29e; }
    .text-stone-500 { color: #78716c; }
    .text-stone-600 { color: #57534e; }
    .text-stone-700 { color: #44403c; }
    .text-stone-800 { color: #292524; }
    .text-stone-900 { color: #1c1917; }
    .text-rose-500 { color: #f43f5e; }
    .text-rose-600 { color: #e11d48; }
    .text-rose-700 { color: #be123c; }
    [class*="text-[#C85A32]"] { color: #C85A32; }
    [class*="text-[#4A6B53]"] { color: #4A6B53; }

    .border { border: 1px solid #e5e7eb; }
    .border-t { border-top: 1px solid #e5e7eb; }
    .border-b { border-bottom: 1px solid #e5e7eb; }
    .border-transparent { border-color: transparent; }
    [class*="border-white/80"] { border-color: rgba(255, 255, 255, 0.8); }
    [class*="border-[#E8E0D4]"] { border-color: #E8E0D4; }
    [class*="border-[#E8DDD0]"] { border-color: #E8DDD0; }
    [class*="border-[#E6DDD0]"] { border-color: #E6DDD0; }
    [class*="border-[#E5DDD0]"] { border-color: #E5DDD0; }
    [class*="border-[#E3D9C8]"] { border-color: #E3D9C8; }
    [class*="border-[#DFD5C5]"] { border-color: #DFD5C5; }
    [class*="border-[#F0E9DE]"] { border-color: #F0E9DE; }
    [class*="border-[#C85A32]"] { border-color: #C85A32; }
    .border-rose-200 { border-color: #fecdd3; }
    .border-rose-300 { border-color: #fda4af; }
    .border-rose-500 { border-color: #f43f5e; }
    .border-rose-600 { border-color: #e11d48; }
    .border-stone-900 { border-color: #1c1917; }

    .rounded-lg { border-radius: 0.5rem; }
    .rounded-xl { border-radius: 0.75rem; }
    .rounded-2xl { border-radius: 1rem; }
    .rounded-3xl { border-radius: 1.5rem; }
    .rounded-full { border-radius: 9999px; }
    .rounded-md { border-radius: 0.375rem; }

    .shadow-xs { box-shadow: 0 1px 2px rgba(28, 25, 23, 0.05); }
    .shadow-sm { box-shadow: 0 1px 3px rgba(28, 25, 23, 0.08); }
    .shadow-md { box-shadow: 0 4px 10px rgba(28, 25, 23, 0.08); }
    .shadow-lg { box-shadow: 0 10px 25px rgba(28, 25, 23, 0.12); }
    .shadow-2xl { box-shadow: 0 25px 50px -12px rgba(28, 25, 23, 0.25); }
    .backdrop-blur-md { backdrop-filter: blur(12px); }
    .backdrop-blur-xs { backdrop-filter: blur(4px); }

    .text-xs { font-size: 0.75rem; line-height: 1rem; }
    .text-sm { font-size: 0.875rem; line-height: 1.25rem; }
    .text-base { font-size: 1rem; line-height: 1.5rem; }
    .text-xl { font-size: 1.25rem; line-height: 1.75rem; }
    .text-2xl { font-size: 1.5rem; line-height: 2rem; }
    .text-3xl { font-size: 1.875rem; line-height: 2.25rem; }
    .font-medium { font-weight: 500; }
    .font-semibold { font-weight: 600; }
    .font-bold { font-weight: 700; }
    .uppercase { text-transform: uppercase; }
    .tracking-wider { letter-spacing: 0.05em; }
    .tracking-tight { letter-spacing: -0.025em; }
    .leading-none { line-height: 1; }
    .leading-tight { line-height: 1.25; }
    .leading-relaxed { line-height: 1.625; }
    .text-center { text-align: center; }
    .line-through { text-decoration: line-through; }
    .line-clamp-1 {
      display: -webkit-box;
      -webkit-line-clamp: 1;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
    .line-clamp-2 {
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

  
    input[type="text"],
    input[type="number"],
    input[type="url"],
    select,
    textarea {
      font-family: inherit;
    }
    [class*="hover:bg-white"]:hover { background-color: #ffffff; }
    [class*="hover:bg-stone-100"]:hover { background-color: #f5f5f4; }
    [class*="hover:bg-stone-200"]:hover { background-color: #e7e5e4; }
    [class*="hover:bg-stone-300"]:hover { background-color: #d6d3d1; }
    [class*="hover:bg-rose-50"]:hover { background-color: #fff1f2; }
    [class*="hover:bg-rose-50/50"]:hover { background-color: rgba(255, 241, 242, 0.5); }
    [class*="hover:bg-rose-700"]:hover { background-color: #be123c; }
    [class*="hover:bg-[#FAF7F2]"]:hover { background-color: #FAF7F2; }
    [class*="hover:bg-[#F3ECE1]/60"]:hover { background-color: rgba(243, 236, 225, 0.6); }
    [class*="hover:bg-[#3D5945]"]:hover { background-color: #3D5945; }
    [class*="hover:bg-[#B24D28]"]:hover { background-color: #B24D28; }
    [class*="hover:text-stone-700"]:hover { color: #44403c; }
    [class*="hover:text-stone-900"]:hover { color: #1c1917; }
    [class*="hover:text-rose-500"]:hover { color: #f43f5e; }
    [class*="hover:text-rose-600"]:hover { color: #e11d48; }
    [class*="hover:border-stone-300"]:hover { border-color: #d6d3d1; }
    [class*="hover:border-rose-300"]:hover { border-color: #fda4af; }
    [class*="hover:shadow-xl"]:hover { box-shadow: 0 20px 25px -5px rgba(28, 25, 23, 0.08), 0 8px 10px -6px rgba(28, 25, 23, 0.05); }
    [class*="hover:-translate-y-1"]:hover { transform: translateY(-0.25rem); }
    .group:hover [class*="group-hover:text-[#C85A32]"] { color: #C85A32; }
    .group:hover [class*="group-hover:scale-105"] { transform: scale(1.05); }
    .group:hover [class*="group-hover:translate-x-0.5"] { transform: translateX(0.125rem); }
    [class*="active:scale-[0.99]"]:active { transform: scale(0.99); }
    [class*="active:scale-90"]:active { transform: scale(0.9); }
    .transition-all { transition: all 0.2s ease; }
    .transition-colors { transition: color 0.2s ease, background-color 0.2s ease, border-color 0.2s ease; }
    .transition-transform { transition: transform 0.25s ease; }
    .duration-200 { transition-duration: 200ms; }
    .duration-300 { transition-duration: 300ms; }
    .duration-500 { transition-duration: 500ms; }
    .scale-105 { transform: scale(1.05); }


    @media (min-width: 640px) {
      [class*="sm:px-6"] { padding-left: 1.5rem; padding-right: 1.5rem; }
      [class*="sm:px-8"] { padding-left: 2rem; padding-right: 2rem; }
      [class*="sm:py-5"] { padding-top: 1.25rem; padding-bottom: 1.25rem; }
      [class*="sm:py-10"] { padding-top: 2.5rem; padding-bottom: 2.5rem; }
      [class*="sm:p-6"] { padding: 1.5rem; }
      [class*="sm:p-7"] { padding: 1.75rem; }
      [class*="sm:p-8"] { padding: 2rem; }
      [class*="sm:p-10"] { padding: 2.5rem; }
      [class*="sm:block"] { display: block; }
      [class*="sm:grid-cols-2"] { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      [class*="sm:grid-cols-3"] { grid-template-columns: repeat(3, minmax(0, 1fr)); }
      [class*="sm:col-span-2"] { grid-column: span 2 / span 2; }
      [class*="sm:gap-3"] { gap: 0.75rem; }
      [class*="sm:gap-7"] { gap: 1.75rem; }
      [class*="sm:h-64"] { height: 16rem; }
      [class*="sm:text-base"] { font-size: 1rem; line-height: 1.5rem; }
      [class*="sm:text-lg"] { font-size: 1.125rem; line-height: 1.75rem; }
      [class*="sm:text-2xl"] { font-size: 1.5rem; line-height: 2rem; }
      [class*="sm:text-3xl"] { font-size: 1.875rem; line-height: 2.25rem; }
      [class*="sm:text-4xl"] { font-size: 2.25rem; line-height: 2.5rem; }
    }

    @media (min-width: 768px) {
      [class*="md:flex-row"] { flex-direction: row; }
      [class*="md:items-center"] { align-items: center; }
      [class*="md:justify-end"] { justify-content: flex-end; }
      [class*="md:inline"] { display: inline; }
    }

    @media (min-width: 1024px) {
      [class*="lg:px-8"] { padding-left: 2rem; padding-right: 2rem; }
      [class*="lg:grid-cols-3"] { grid-template-columns: repeat(3, minmax(0, 1fr)); }
      [class*="lg:flex"] { display: flex; }
    }

 
    ::-webkit-scrollbar {
      width: 8px;
      height: 8px;
    }
    ::-webkit-scrollbar-track {
      background: #F5F0E6;
    }
    ::-webkit-scrollbar-thumb {
      background: #D6CFC2;
      border-radius: 9999px;
    }
    ::-webkit-scrollbar-thumb:hover {
      background: #B8AE9C;
    }

    @keyframes modalFadeIn {
      from {
        opacity: 0;
        transform: translateY(12px) scale(0.98);
      }
      to {
        opacity: 1;
        transform: translateY(0) scale(1);
      }
    }

    .animate-modal {
      animation: modalFadeIn 0.24s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    }

    @keyframes toastSlideUp {
      from {
        opacity: 0;
        transform: translate(-50%, 16px);
      }
      to {
        opacity: 1;
        transform: translate(-50%, 0);
      }
    }

    .animate-toast {
      animation: toastSlideUp 0.25s ease-out forwards;
    }
  `],
  template: `
    
    <svg class="hidden" aria-hidden="true">
      <defs>
        <g id="art-pizza">
          <circle cx="48" cy="48" r="38" fill="#E6A962" stroke="#C87D32" stroke-width="4" />
          <circle cx="48" cy="48" r="31" fill="#FDE68A" />
          <circle cx="36" cy="36" r="6" fill="#DC2626" />
          <circle cx="58" cy="38" r="6" fill="#DC2626" />
          <circle cx="46" cy="58" r="6" fill="#DC2626" />
          <path d="M28 50 Q34 44 40 50" stroke="#16A34A" stroke-width="3.5" fill="none" stroke-linecap="round" />
          <path d="M54 52 Q60 46 66 52" stroke="#16A34A" stroke-width="3.5" fill="none" stroke-linecap="round" />
        </g>

        <g id="art-pasta">
          <ellipse cx="48" cy="56" rx="36" ry="18" fill="#FFFFFF" stroke="#D6CFC2" stroke-width="3" />
          <path d="M22 52 Q34 36 48 48 T74 48" stroke="#F59E0B" stroke-width="5" fill="none" stroke-linecap="round" />
          <path d="M26 58 Q38 42 52 54 T70 54" stroke="#FBBF24" stroke-width="4.5" fill="none" stroke-linecap="round" />
          <circle cx="38" cy="44" r="4.5" fill="#FB7185" />
          <circle cx="58" cy="43" r="4.5" fill="#FB7185" />
          <path d="M46 35 Q50 26 55 34" stroke="#15803D" stroke-width="3" fill="none" stroke-linecap="round" />
        </g>

        <g id="art-bowl">
          <path d="M16 44 H80 C78 68 62 78 48 78 C34 78 18 68 16 44 Z" fill="#FFFFFF" stroke="#D6CFC2" stroke-width="3" />
          <ellipse cx="48" cy="44" rx="32" ry="9" fill="#C084FC" />
          <circle cx="36" cy="43" r="4.5" fill="#4F46E5" />
          <circle cx="50" cy="42" r="4" fill="#E11D48" />
          <circle cx="62" cy="44" r="4.5" fill="#F59E0B" />
        </g>

        <g id="art-skillet">
          <line x1="68" y1="62" x2="88" y2="78" stroke="#57534E" stroke-width="6" stroke-linecap="round" />
          <circle cx="44" cy="48" r="26" fill="#44403C" stroke="#292524" stroke-width="3" />
          <circle cx="44" cy="48" r="20" fill="#D97706" />
          <circle cx="38" cy="43" r="4.5" fill="#FDE68A" />
          <circle cx="50" cy="45" r="4.5" fill="#FDE68A" />
          <circle cx="43" cy="54" r="4.5" fill="#FDE68A" />
        </g>

        <g id="art-cake">
          <rect x="20" y="42" width="56" height="30" rx="8" fill="#78350F" />
          <path d="M20 48 Q28 56 36 48 T52 48 T68 48 Q73 52 76 48 L76 42 Q76 35 68 35 H28 Q20 35 20 42 Z" fill="#92400E" />
          <circle cx="48" cy="29" r="5" fill="#E11D48" />
          <path d="M48 24 Q50 18 54 19" stroke="#16A34A" stroke-width="2.5" fill="none" stroke-linecap="round" />
        </g>

        <g id="art-salad">
          <path d="M16 44 H80 C78 68 62 78 48 78 C34 78 18 68 16 44 Z" fill="#FFFFFF" stroke="#D6CFC2" stroke-width="3" />
          <circle cx="34" cy="41" r="10" fill="#4ADE80" />
          <circle cx="48" cy="39" r="11" fill="#22C55E" />
          <circle cx="62" cy="41" r="10" fill="#86EFAC" />
          <circle cx="40" cy="42" r="4" fill="#EF4444" />
          <circle cx="56" cy="42" r="4" fill="#EF4444" />
        </g>

        <g id="art-pancakes">
          <ellipse cx="48" cy="64" rx="28" ry="8" fill="#F59E0B" stroke="#D97706" stroke-width="2.5" />
          <ellipse cx="48" cy="55" rx="28" ry="8" fill="#FBBF24" stroke="#D97706" stroke-width="2.5" />
          <ellipse cx="48" cy="46" rx="28" ry="8" fill="#FCD34D" stroke="#D97706" stroke-width="2.5" />
          <rect x="42" y="42" width="12" height="8" rx="2" fill="#FEF08A" />
          <circle cx="34" cy="45" r="3.5" fill="#E11D48" />
          <circle cx="62" cy="46" r="3.5" fill="#E11D48" />
        </g>

        <g id="art-tacos">
          <path d="M16 62 A32 28 0 0 1 80 62 Z" fill="#FBBF24" stroke="#D97706" stroke-width="3" />
          <circle cx="34" cy="42" r="7" fill="#4ADE80" />
          <circle cx="48" cy="39" r="7.5" fill="#22C55E" />
          <circle cx="62" cy="42" r="7" fill="#4ADE80" />
          <circle cx="41" cy="40" r="3.5" fill="#EF4444" />
          <circle cx="55" cy="40" r="3.5" fill="#EF4444" />
        </g>

        <g id="art-noodles">
          <path d="M16 44 H80 C78 68 62 78 48 78 C34 78 18 68 16 44 Z" fill="#C85A32" />
          <path d="M24 44 C26 24 40 24 42 44" stroke="#FDE68A" stroke-width="4" fill="none" />
          <path d="M36 44 C38 20 54 20 56 44" stroke="#FEF3C7" stroke-width="4" fill="none" />
          <path d="M50 44 C52 24 68 24 70 44" stroke="#FDE68A" stroke-width="4" fill="none" />
        </g>

        <g id="art-pastry">
          <path d="M18 58 Q32 34 48 44 Q64 34 78 58 Q48 68 18 58 Z" fill="#D97706" stroke="#B45309" stroke-width="2.5" />
          <path d="M32 45 Q40 36 48 45" stroke="#FDE68A" stroke-width="3" fill="none" stroke-linecap="round" />
          <path d="M48 45 Q56 36 64 45" stroke="#FDE68A" stroke-width="3" fill="none" stroke-linecap="round" />
        </g>

        <g id="art-avocado">
          <ellipse cx="48" cy="50" rx="22" ry="28" fill="#15803D" />
          <ellipse cx="48" cy="50" rx="16" ry="22" fill="#BEF264" />
          <circle cx="48" cy="55" r="8" fill="#78350F" />
        </g>

        <g id="art-curry">
          <circle cx="48" cy="50" r="28" fill="#FFFFFF" stroke="#D6CFC2" stroke-width="3" />
          <circle cx="48" cy="50" r="22" fill="#EA580C" />
          <path d="M30 48 Q48 36 66 48" stroke="#FFEDD5" stroke-width="3.5" fill="none" stroke-linecap="round" />
          <circle cx="38" cy="56" r="3.5" fill="#16A34A" />
          <circle cx="58" cy="55" r="3.5" fill="#16A34A" />
        </g>
      </defs>
    </svg>


    <header class="sticky top-0 z-30 bg-[#FAF7F2]/90 backdrop-blur-md border-b border-[#E8E0D4]">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">

        <div class="flex items-center gap-3 cursor-pointer select-none" (click)="resetAllFilters()">
          <div class="w-11 h-11 rounded-2xl bg-[#C85A32] text-white flex items-center justify-center shadow-sm shadow-[#C85A32]/25">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 3c-4.5 0-8 3.2-8 7.2 0 2.5 1.3 4.7 3.3 6L7 20h10l-.3-3.8c2-1.3 3.3-3.5 3.3-6C20 6.2 16.5 3 12 3z" />
              <path stroke-linecap="round" stroke-linejoin="round" d="M9.5 9.5c1-1.2 4-1.2 5 0" />
            </svg>
          </div>
          <div>
            <h1 class="font-serif-display text-xl sm:text-2xl font-bold tracking-tight text-stone-900 leading-none">
              Cook By The Book
            </h1>
            <p class="text-xs text-stone-500 font-medium mt-1 hidden sm:block">
              Recipe Collection App
            </p>
          </div>
        </div>

      
        <div class="flex items-center gap-2.5 sm:gap-3">
         
          <button
            type="button"
            (click)="toggleFavoritesOnly()"
            [class]="showFavoritesOnly()
              ? 'bg-rose-600 text-white border-rose-600 shadow-sm'
              : 'bg-white text-stone-700 border-[#E5DDD0] hover:border-rose-300 hover:bg-rose-50/50'"
            class="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl border text-sm font-semibold transition-all cursor-pointer"
            aria-label="Toggle favorites filter"
          >
            <svg class="w-4 h-4" [attr.fill]="showFavoritesOnly() ? 'currentColor' : 'none'" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
            </svg>
            <span class="hidden md:inline">Favorites</span>
            <span
              [class]="showFavoritesOnly() ? 'bg-white/20 text-white' : 'bg-stone-100 text-stone-700'"
              class="px-2 py-0.5 rounded-full text-xs font-bold"
            >
              {{ favoriteIds().length }}
            </span>
          </button>

      
          <button
            type="button"
            (click)="openCreateModal()"
            class="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl bg-[#4A6B53] hover:bg-[#3D5945] active:scale-[0.99] text-white text-sm font-semibold shadow-sm shadow-[#4A6B53]/20 transition-all cursor-pointer"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
            <span>New Recipe</span>
          </button>
        </div>
      </div>
    </header>

    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      <!-- Hero & Search Section -->
      <section class="bg-[#F3ECE1] rounded-3xl p-6 sm:p-10 mb-8 border border-[#E6DDD0] relative overflow-hidden">
        <div class="max-w-2xl relative z-10">
          <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/80 text-[#C85A32] text-xs font-bold uppercase tracking-wider mb-3 border border-[#E8DDD0]">
            Curated Home Cooking
          </span>
          <h2 class="font-serif-display text-3xl sm:text-4xl font-bold text-stone-900 tracking-tight leading-tight">
            What are we cooking today?
          </h2>
          <p class="text-stone-600 mt-2 text-sm sm:text-base leading-relaxed">
            Browse wholesome kitchen staples, save your go-to favorites, or jot down your own family recipes to keep forever.
          </p>
          <div class="mt-6 relative">
            <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-stone-400">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 103.5 10.5a7.5 7.5 0 0013.15 6.15z" />
              </svg>
            </div>
            <input
              type="text"
              [value]="searchQuery()"
              (input)="onSearchInput($event)"
              placeholder="Search recipes by title, ingredient (e.g. garlic, shrimp, basil), or category..."
              class="w-full pl-12 pr-12 py-4 rounded-2xl bg-white border border-[#DFD5C5] text-stone-900 placeholder-stone-400 text-sm sm:text-base shadow-sm focus:outline-none focus:ring-2 focus:ring-[#C85A32]/30 focus:border-[#C85A32] transition-all"
            />
            @if (searchQuery().length > 0) {
              <button
                type="button"
                (click)="clearSearch()"
                class="absolute inset-y-0 right-0 pr-4 flex items-center text-stone-400 hover:text-stone-700 cursor-pointer"
                aria-label="Clear search"
              >
                <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            }
          </div>
        </div>

  
        <div class="hidden lg:flex items-center justify-center absolute right-8 top-1/2 -translate-y-1/2 w-60 h-60 rounded-full bg-white/60 border border-white/80 shadow-md overflow-hidden pointer-events-none select-none">
          <img
            src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"
            alt="Freshly plated culinary bowl"
            class="w-full h-full object-cover"
            (error)="handleImageError($event)"
          />
          <svg class="w-28 h-28" viewBox="0 0 96 96" aria-hidden="true" style="display: none;">
            <use href="#art-bowl"></use>
          </svg>
        </div>
      </section>


      <section class="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
       
        <div class="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          @for (cat of categories; track cat) {
            <button
              type="button"
              (click)="selectedCategory.set(cat)"
              [class]="selectedCategory() === cat
                ? 'bg-stone-900 text-white border-stone-900 shadow-sm'
                : 'bg-white text-stone-700 border-[#E5DDD0] hover:bg-[#F3ECE1]/60 hover:border-stone-300'"
              class="px-4 py-2 rounded-full border text-sm font-semibold whitespace-nowrap transition-all cursor-pointer"
            >
              {{ cat }}
            </button>
          }
        </div>

     
        <div class="flex items-center justify-between md:justify-end gap-3">
          <div class="inline-flex p-1 rounded-xl bg-[#EFE8DC] border border-[#E3D9C8]">
            <button
              type="button"
              (click)="showFavoritesOnly.set(false)"
              [class]="!showFavoritesOnly()
                ? 'bg-white text-stone-900 shadow-xs'
                : 'text-stone-600 hover:text-stone-900'"
              class="px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer"
            >
              All Recipes ({{ recipes().length }})
            </button>
            <button
              type="button"
              (click)="showFavoritesOnly.set(true)"
              [class]="showFavoritesOnly()
                ? 'bg-white text-rose-600 shadow-xs'
                : 'text-stone-600 hover:text-stone-900'"
              class="px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer inline-flex items-center gap-1.5"
            >
              <span>Favorites Only</span>
              <span class="text-xs opacity-80">({{ favoriteIds().length }})</span>
            </button>
          </div>
        </div>
      </section>


      @if (filteredRecipes().length > 0) {
        <section class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          @for (recipe of filteredRecipes(); track recipe.id) {
            <article
              (click)="openRecipeDetail(recipe)"
              class="group bg-white rounded-3xl border border-[#E8E0D4] overflow-hidden shadow-xs hover:shadow-xl hover:shadow-stone-900/5 hover:-translate-y-1 transition-all duration-300 flex flex-col cursor-pointer"
            >
    
              <div class="relative h-48 w-full overflow-hidden">
                @if (recipe.imageUrl) {
                  <img
                    [src]="recipe.imageUrl"
                    [alt]="recipe.title"
                    class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    (error)="handleImageError($event)"
                  />
                }
                <div
                  [class]="'w-full h-full bg-gradient-to-br ' + recipe.themeGradient + ' flex items-center justify-center group-hover:scale-105 transition-transform duration-500'"
                  [style.display]="recipe.imageUrl ? 'none' : 'flex'"
                >
                  <svg class="w-28 h-28 drop-shadow-xs" viewBox="0 0 96 96" [attr.aria-label]="recipe.title + ' illustration'">
                   <use [attr.href]="'#art-' + recipe.artworkKey"></use>
                  </svg>
                </div>

         
                <div class="absolute top-3.5 left-3.5 flex items-center gap-2">
                  <span class="px-3 py-1 rounded-full bg-white/95 backdrop-blur-xs text-stone-800 text-xs font-bold shadow-xs">
                    {{ recipe.category }}
                  </span>
                  @if (recipe.isCustom) {
                    <span class="px-2.5 py-1 rounded-full bg-[#4A6B53]/95 text-white text-xs font-semibold shadow-xs">
                      My Recipe
                    </span>
                  }
                </div>

            
                <button
                  type="button"
                  (click)="toggleFavorite(recipe.id, $event)"
                  [attr.aria-label]="isFavorite(recipe.id) ? 'Remove from favorites' : 'Add to favorites'"
                  [class]="isFavorite(recipe.id)
                    ? 'bg-rose-500 text-white border-rose-500 scale-105'
                    : 'bg-white/90 text-stone-600 border-white/80 hover:text-rose-500 hover:bg-white'"
                  class="absolute top-3.5 right-3.5 w-10 h-10 rounded-full border backdrop-blur-xs flex items-center justify-center shadow-sm transition-all duration-200 cursor-pointer active:scale-90"
                >
                  <svg class="w-5 h-5" [attr.fill]="isFavorite(recipe.id) ? 'currentColor' : 'none'" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                  </svg>
                </button>
              </div>

              <!-- Card Body -->
              <div class="p-6 flex-1 flex flex-col">
                <h3 class="font-serif-display text-xl font-bold text-stone-900 group-hover:text-[#C85A32] transition-colors line-clamp-1">
                  {{ recipe.title }}
                </h3>
                <p class="text-stone-600 text-sm mt-2 line-clamp-2 leading-relaxed flex-1">
                  {{ recipe.description }}
                </p>

                <!-- Meta Footer -->
                <div class="mt-5 pt-4 border-t border-[#F0E9DE] flex items-center justify-between text-xs font-semibold text-stone-500">
                  <div class="flex items-center gap-3.5">
                    <span class="inline-flex items-center gap-1.5" title="Preparation time">
                      <svg class="w-4 h-4 text-[#C85A32]" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {{ recipe.prepTime + recipe.cookTime }} min
                    </span>
                    <span class="inline-flex items-center gap-1.5" title="Ingredients count">
                      <svg class="w-4 h-4 text-[#4A6B53]" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M8.25 6.75h12M8.25 12h12m-12 5.25h12M3.75 6.75h.007v.008H3.75V6.75zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zM3.75 12h.007v.008H3.75V12zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm-.375 5.25h.007v.008H3.75v-.008zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
                      </svg>
                      {{ recipe.ingredients.length }} items
                    </span>
                  </div>

                  <span class="text-[#C85A32] group-hover:translate-x-0.5 transition-transform inline-flex items-center gap-1">
                    Cook
                    <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                    </svg>
                  </span>
                </div>
              </div>
            </article>
          }
        </section>
      } @else {
 
        <section class="bg-white rounded-3xl border border-[#E8E0D4] p-12 text-center max-w-lg mx-auto my-8">
          <div class="w-20 h-20 rounded-2xl bg-[#F3ECE1] flex items-center justify-center mx-auto mb-4 text-[#C85A32]">
            @if (showFavoritesOnly()) {
              <svg class="w-10 h-10 text-rose-500" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
              </svg>
            } @else {
              <svg class="w-10 h-10 text-[#C85A32]" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 103.5 10.5a7.5 7.5 0 0013.15 6.15z" />
              </svg>
            }
          </div>
          <h3 class="font-serif-display text-2xl font-bold text-stone-900">
            {{ showFavoritesOnly() ? 'No favorite recipes found' : 'No matching recipes' }}
          </h3>
          <p class="text-stone-500 text-sm mt-2 leading-relaxed">
            @if (showFavoritesOnly() && favoriteIds().length === 0) {
              Tap the heart icon on any recipe card to build your personal favorites collection.
            } @else {
              We couldn’t find any dishes matching your current search or category filters.
            }
          </p>
          <button
            type="button"
            (click)="resetAllFilters()"
            class="mt-6 px-5 py-2.5 rounded-xl bg-[#C85A32] hover:bg-[#B24D28] text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            Reset All Filters
          </button>
        </section>
      }
    </main>


    @if (selectedRecipe(); as recipe) {
      <div
        class="fixed inset-0 z-50 bg-stone-950/50 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
        (click)="closeRecipeDetail()"
      >
        <div
          class="bg-[#FAF7F2] w-full max-w-3xl rounded-3xl border border-[#E5DDD0] shadow-2xl overflow-hidden my-auto max-h-[90vh] flex flex-col animate-modal"
          (click)="$event.stopPropagation()"
        >
       
          <div class="relative h-56 sm:h-64 shrink-0">
            @if (recipe.imageUrl) {
              <img
                [src]="recipe.imageUrl"
                [alt]="recipe.title"
                class="w-full h-full object-cover"
                (error)="handleImageError($event)"
              />
            }
            <div
              [class]="'w-full h-full bg-gradient-to-br ' + recipe.themeGradient + ' flex items-center justify-center'"
              [style.display]="recipe.imageUrl ? 'none' : 'flex'"
            >
              <svg class="w-32 h-32 drop-shadow-sm" viewBox="0 0 96 96" [attr.aria-label]="recipe.title + ' illustration'">
                <use [attr.href]="'#art-' + recipe.artworkKey"></use>
              </svg>
            </div>

           
            <div class="absolute top-4 inset-x-4 flex items-center justify-between">
              <div class="flex items-center gap-2">
                <span class="px-3.5 py-1.5 rounded-full bg-white/95 text-stone-900 text-xs font-bold shadow-sm">
                  {{ recipe.category }}
                </span>
                @if (recipe.isCustom) {
                  <span class="px-3 py-1.5 rounded-full bg-[#4A6B53] text-white text-xs font-semibold shadow-sm">
                    Custom Recipe
                  </span>
                }
              </div>

              <div class="flex items-center gap-2">
           
                <button
                  type="button"
                  (click)="toggleFavorite(recipe.id)"
                  [class]="isFavorite(recipe.id)
                    ? 'bg-rose-500 text-white border-rose-500'
                    : 'bg-white/95 text-stone-700 border-white hover:text-rose-500'"
                  class="px-3.5 py-2 rounded-full border text-xs font-bold inline-flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
                >
                  <svg class="w-4 h-4" [attr.fill]="isFavorite(recipe.id) ? 'currentColor' : 'none'" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                  </svg>
                  <span>{{ isFavorite(recipe.id) ? 'Favorited' : 'Favorite' }}</span>
                </button>

         
                <button
                  type="button"
                  (click)="closeRecipeDetail()"
                  class="w-9 h-9 rounded-full bg-white/95 hover:bg-white text-stone-800 flex items-center justify-center shadow-sm transition-colors cursor-pointer"
                  aria-label="Close recipe details"
                >
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

        
          <div class="p-6 sm:p-8 overflow-y-auto space-y-8">
            <!-- Title, Description & Time Metrics -->
            <div>
              <h2 class="font-serif-display text-2xl sm:text-3xl font-bold text-stone-900">
                {{ recipe.title }}
              </h2>
              <p class="text-stone-600 mt-2.5 text-sm sm:text-base leading-relaxed">
                {{ recipe.description }}
              </p>


              <div class="grid grid-cols-3 gap-3 mt-6">
                <div class="bg-white rounded-2xl p-3.5 border border-[#E8E0D4] text-center">
                  <span class="block text-[11px] font-bold uppercase tracking-wider text-stone-400">Prep Time</span>
                  <span class="block text-base sm:text-lg font-bold text-stone-900 mt-0.5">{{ recipe.prepTime }} mins</span>
                </div>
                <div class="bg-white rounded-2xl p-3.5 border border-[#E8E0D4] text-center">
                  <span class="block text-[11px] font-bold uppercase tracking-wider text-stone-400">Cook Time</span>
                  <span class="block text-base sm:text-lg font-bold text-stone-900 mt-0.5">{{ recipe.cookTime }} mins</span>
                </div>
                <div class="bg-white rounded-2xl p-3.5 border border-[#E8E0D4] text-center">
                  <span class="block text-[11px] font-bold uppercase tracking-wider text-stone-400">Servings</span>
                  <span class="block text-base sm:text-lg font-bold text-stone-900 mt-0.5">{{ recipe.servings }} {{ recipe.servings === 1 ? 'serving' : 'servings' }}</span>
                </div>
              </div>
            </div>

    
            <div class="bg-white rounded-2xl p-5 sm:p-6 border border-[#E8E0D4]">
              <div class="flex items-center justify-between mb-4">
                <h3 class="font-serif-display text-xl font-bold text-stone-900">
                  Ingredients
                </h3>
                <span class="text-xs font-semibold text-[#4A6B53] bg-[#4A6B53]/10 px-2.5 py-1 rounded-full">
                  {{ checkedIngredientsCount() }} / {{ recipe.ingredients.length }} prepped
                </span>
              </div>

              <ul class="space-y-2.5">
                @for (item of recipe.ingredients; track $index) {
                  <li>
                    <label
                      class="flex items-start gap-3 p-2.5 rounded-xl hover:bg-[#FAF7F2] transition-colors cursor-pointer select-none"
                    >
                      <input
                        type="checkbox"
                        [checked]="isIngredientChecked($index)"
                        (change)="toggleIngredientCheck($index)"
                        class="mt-0.5 w-5 h-5 rounded-md border-stone-300 text-[#4A6B53] focus:ring-[#4A6B53] cursor-pointer accent-[#4A6B53]"
                      />
                      <span
                        [class]="isIngredientChecked($index)
                          ? 'line-through text-stone-400'
                          : 'text-stone-800'"
                        class="text-sm sm:text-base transition-colors"
                      >
                        {{ item }}
                      </span>
                    </label>
                  </li>
                }
              </ul>
            </div>

        
            <div>
              <h3 class="font-serif-display text-xl font-bold text-stone-900 mb-4">
                Step-by-Step Instructions
              </h3>
              <ol class="space-y-4">
                @for (step of recipe.instructions; track $index) {
                  <li class="flex gap-4 bg-white p-4 sm:p-5 rounded-2xl border border-[#E8E0D4]">
                    <span class="w-8 h-8 rounded-full bg-[#C85A32] text-white font-bold text-sm flex items-center justify-center shrink-0 mt-0.5">
                      {{ $index + 1 }}
                    </span>
                    <p class="text-stone-700 text-sm sm:text-base leading-relaxed">
                      {{ step }}
                    </p>
                  </li>
                }
              </ol>
            </div>

         
            @if (recipe.isCustom) {
              <div class="pt-4 border-t border-[#E5DDD0] flex items-center justify-between gap-4">
                @if (!confirmingDelete()) {
                  <span class="text-xs text-stone-500">Created in your personal cookbook</span>
                  <button
                    type="button"
                    (click)="confirmingDelete.set(true)"
                    class="px-4 py-2 rounded-xl border border-rose-200 text-rose-600 hover:bg-rose-50 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                  >
                    Delete Custom Recipe
                  </button>
                } @else {
                  <span class="text-xs sm:text-sm font-semibold text-rose-700">Are you sure you want to delete this recipe?</span>
                  <div class="flex items-center gap-2">
                    <button
                      type="button"
                      (click)="confirmingDelete.set(false)"
                      class="px-3.5 py-1.5 rounded-lg bg-stone-200 hover:bg-stone-300 text-stone-800 text-xs font-semibold cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      (click)="deleteCustomRecipe(recipe.id)"
                      class="px-3.5 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold cursor-pointer"
                    >
                      Yes, Delete
                    </button>
                  </div>
                }
              </div>
            }
          </div>
        </div>
      </div>
    }


    @if (isCreateModalOpen()) {
      <div
        class="fixed inset-0 z-50 bg-stone-950/50 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
        (click)="closeCreateModal()"
      >
        <div
          class="bg-[#FAF7F2] w-full max-w-2xl rounded-3xl border border-[#E5DDD0] shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col animate-modal"
          (click)="$event.stopPropagation()"
        >
         
          <div class="px-6 sm:px-8 py-5 bg-white border-b border-[#E8E0D4] flex items-center justify-between shrink-0">
            <div>
              <h2 class="font-serif-display text-2xl font-bold text-stone-900">Create New Recipe</h2>
              <p class="text-xs text-stone-500 mt-0.5">Saved automatically to your browser’s local cookbook</p>
            </div>
            <button
              type="button"
              (click)="closeCreateModal()"
              class="w-9 h-9 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-700 flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <!-- Reactive Form -->
          <form [formGroup]="recipeForm" (ngSubmit)="submitNewRecipe()" class="p-6 sm:p-8 overflow-y-auto space-y-6">
            <!-- Title & Category -->
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div class="sm:col-span-2">
                <label class="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-1.5">
                  Recipe Title *
                </label>
                <input
                  type="text"
                  formControlName="title"
                  placeholder="e.g., Grandma’s Lemon Ricotta Pancakes"
                  class="w-full px-4 py-2.5 rounded-xl bg-white border border-[#DFD5C5] text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#C85A32]/30 focus:border-[#C85A32]"
                />
                @if (recipeForm.get('title')?.touched && recipeForm.get('title')?.invalid) {
                  <p class="text-xs text-rose-600 mt-1">Please enter a recipe title.</p>
                }
              </div>

              <div>
                <label class="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-1.5">
                  Category *
                </label>
                <select
                  formControlName="category"
                  class="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#DFD5C5] text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#C85A32]/30 focus:border-[#C85A32]"
                >
                  <option value="Breakfast">Breakfast</option>
                  <option value="Lunch">Lunch</option>
                  <option value="Dinner">Dinner</option>
                  <option value="Dessert">Dessert</option>
                </select>
              </div>
            </div>

           
            <div class="grid grid-cols-3 gap-4">
              <div>
                <label class="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-1.5">
                  Prep (mins) *
                </label>
                <input
                  type="number"
                  min="0"
                  formControlName="prepTime"
                  class="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#DFD5C5] text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#C85A32]/30 focus:border-[#C85A32]"
                />
              </div>
              <div>
                <label class="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-1.5">
                  Cook (mins) *
                </label>
                <input
                  type="number"
                  min="0"
                  formControlName="cookTime"
                  class="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#DFD5C5] text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#C85A32]/30 focus:border-[#C85A32]"
                />
              </div>
              <div>
                <label class="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-1.5">
                  Servings *
                </label>
                <input
                  type="number"
                  min="1"
                  formControlName="servings"
                  class="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#DFD5C5] text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#C85A32]/30 focus:border-[#C85A32]"
                />
              </div>
            </div>

     
            <div>
              <label class="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-1.5">
                Short Description *
              </label>
              <textarea
                rows="2"
                formControlName="description"
                placeholder="Describe the flavors, texture, or story behind this dish..."
                class="w-full px-4 py-2.5 rounded-xl bg-white border border-[#DFD5C5] text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#C85A32]/30 focus:border-[#C85A32]"
              ></textarea>
              @if (recipeForm.get('description')?.touched && recipeForm.get('description')?.invalid) {
                <p class="text-xs text-rose-600 mt-1">Please add a brief description.</p>
              }
            </div>

            <!-- Visual Style: Culinary Illustration + Color Theme OR Optional Image URL -->
            <div class="bg-white p-4 rounded-2xl border border-[#E8E0D4] space-y-4">
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label class="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-1.5">
                    Culinary Illustration
                  </label>
                  <div class="grid grid-cols-4 gap-1.5">
                    @for (art of artworkOptions; track art.key) {
                      <button
                        type="button"
                        (click)="recipeForm.patchValue({ artworkKey: art.key })"
                        [title]="art.label"
                        [class]="recipeForm.get('artworkKey')?.value === art.key
                          ? 'bg-[#C85A32]/15 border-[#C85A32] scale-105'
                          : 'bg-[#FAF7F2] border-transparent hover:border-stone-300'"
                        class="h-11 rounded-lg border flex items-center justify-center transition-all cursor-pointer"
                      >
                        <svg class="w-7 h-7" viewBox="0 0 96 96" [attr.aria-label]="art.label">
                          <use [attr.href]="'#art-' + art.key"></use>
                        </svg>
                      </button>
                    }
                  </div>
                </div>

                <div>
                  <label class="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-1.5">
                    Card Color Theme
                  </label>
                  <select
                    formControlName="themeGradient"
                    class="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#DFD5C5] text-stone-900 text-sm focus:outline-none focus:border-[#C85A32]"
                  >
                    @for (theme of themeOptions; track theme.value) {
                      <option [value]="theme.value">{{ theme.label }}</option>
                    }
                  </select>
                </div>
              </div>

              <div>
                <label class="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-1.5">
                  Optional Photo URL
                </label>
                <input
                  type="url"
                  formControlName="imageUrl"
                  placeholder="https://example.com/my-dish.jpg (leave blank to use icon card)"
                  class="w-full px-3.5 py-2 rounded-xl bg-[#FAF7F2] border border-[#DFD5C5] text-stone-900 text-xs sm:text-sm focus:outline-none focus:border-[#C85A32]"
                />
              </div>
            </div>


            <div formArrayName="ingredients" class="space-y-2.5">
              <div class="flex items-center justify-between">
                <label class="block text-xs font-bold uppercase tracking-wider text-stone-600">
                  Ingredients *
                </label>
                <button
                  type="button"
                  (click)="addIngredientField()"
                  class="text-xs font-bold text-[#4A6B53] hover:text-[#3A5641] inline-flex items-center gap-1 cursor-pointer"
                >
                  + Add Ingredient
                </button>
              </div>

              @for (ctrl of ingredientsArray.controls; track $index) {
                <div class="flex items-center gap-2">
                  <input
                    type="text"
                    [formControlName]="$index"
                    [placeholder]="'Ingredient #' + ($index + 1) + ' (e.g., 2 cups all-purpose flour)'"
                    class="flex-1 px-3.5 py-2 rounded-xl bg-white border border-[#DFD5C5] text-stone-900 text-sm focus:outline-none focus:border-[#C85A32]"
                  />
                  @if (ingredientsArray.length > 1) {
                    <button
                      type="button"
                      (click)="removeIngredientField($index)"
                      class="p-2 text-stone-400 hover:text-rose-600 cursor-pointer"
                      aria-label="Remove ingredient"
                    >
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  }
                </div>
              }
            </div>

       
            <div formArrayName="instructions" class="space-y-2.5">
              <div class="flex items-center justify-between">
                <label class="block text-xs font-bold uppercase tracking-wider text-stone-600">
                  Preparation Steps *
                </label>
                <button
                  type="button"
                  (click)="addInstructionField()"
                  class="text-xs font-bold text-[#4A6B53] hover:text-[#3A5641] inline-flex items-center gap-1 cursor-pointer"
                >
                  + Add Step
                </button>
              </div>

              @for (ctrl of instructionsArray.controls; track $index) {
                <div class="flex items-start gap-2">
                  <span class="w-6 h-6 rounded-full bg-[#C85A32]/15 text-[#C85A32] font-bold text-xs flex items-center justify-center shrink-0 mt-2">
                    {{ $index + 1 }}
                  </span>
                  <textarea
                    rows="2"
                    [formControlName]="$index"
                    [placeholder]="'Describe step ' + ($index + 1) + '...'"
                    class="flex-1 px-3.5 py-2 rounded-xl bg-white border border-[#DFD5C5] text-stone-900 text-sm focus:outline-none focus:border-[#C85A32]"
                  ></textarea>
                  @if (instructionsArray.length > 1) {
                    <button
                      type="button"
                      (click)="removeInstructionField($index)"
                      class="p-2 text-stone-400 hover:text-rose-600 mt-1 cursor-pointer"
                      aria-label="Remove step"
                    >
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  }
                </div>
              }
            </div>

         
            <div class="pt-4 border-t border-[#E5DDD0] flex items-center justify-end gap-3">
              <button
                type="button"
                (click)="closeCreateModal()"
                class="px-5 py-2.5 rounded-xl bg-white border border-[#DFD5C5] hover:bg-stone-100 text-stone-700 text-sm font-semibold transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                class="px-6 py-2.5 rounded-xl bg-[#C85A32] hover:bg-[#B24D28] text-white text-sm font-semibold shadow-sm shadow-[#C85A32]/20 transition-all cursor-pointer"
              >
                Save to Cookbook
              </button>
            </div>
          </form>
        </div>
      </div>
    }

 
    @if (toastMessage()) {
      <div class="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-stone-900 text-white px-5 py-3 rounded-full shadow-lg text-sm font-medium flex items-center gap-2.5 animate-toast">
        <span class="w-2 h-2 rounded-full bg-[#68A377]"></span>
        <span>{{ toastMessage() }}</span>
      </div>
    }
  `
})
export class App {
  private fb = new FormBuilder();

  readonly categories: ('All' | RecipeCategory)[] = ['All', 'Breakfast', 'Lunch', 'Dinner', 'Dessert'];
  readonly themeOptions = THEME_OPTIONS;
  readonly artworkOptions = ARTWORK_OPTIONS;


  recipes = signal<Recipe[]>(this.loadRecipesFromStorage());
  favoriteIds = signal<string[]>(this.loadFavoritesFromStorage());
  searchQuery = signal<string>('');
  selectedCategory = signal<'All' | RecipeCategory>('All');
  showFavoritesOnly = signal<boolean>(false);

 
  selectedRecipe = signal<Recipe | null>(null);
  checkedIngredientIndices = signal<Set<number>>(new Set());
  confirmingDelete = signal<boolean>(false);
  isCreateModalOpen = signal<boolean>(false);
  toastMessage = signal<string | null>(null);

  recipeForm: FormGroup = this.buildRecipeForm();

 
  filteredRecipes = computed(() => {
    const query = this.searchQuery().trim().toLowerCase();
    const category = this.selectedCategory();
    const onlyFavs = this.showFavoritesOnly();
    const favSet = new Set(this.favoriteIds());

    return this.recipes().filter((recipe) => {
      if (onlyFavs && !favSet.has(recipe.id)) {
        return false;
      }

      if (category !== 'All' && recipe.category !== category) {
        return false;
      }

      if (query.length > 0) {
        const matchesTitle = recipe.title.toLowerCase().includes(query);
        const matchesCategory = recipe.category.toLowerCase().includes(query);
        const matchesDesc = recipe.description.toLowerCase().includes(query);
        const matchesIngredient = recipe.ingredients.some((ing) =>
          ing.toLowerCase().includes(query)
        );
        return matchesTitle || matchesCategory || matchesDesc || matchesIngredient;
      }

      return true;
    });
  });

  checkedIngredientsCount = computed(() => this.checkedIngredientIndices().size);

  constructor() {
 
    effect(() => {
      try {
        localStorage.setItem(STORAGE_RECIPES_KEY, JSON.stringify(this.recipes()));
      } catch {
        // Ignore storage quota errors in restricted environments
      }
    });

  
    effect(() => {
      try {
        localStorage.setItem(STORAGE_FAVORITES_KEY, JSON.stringify(this.favoriteIds()));
      } catch {
        
      }
    });
  }

  private loadRecipesFromStorage(): Recipe[] {
    try {
      const raw = localStorage.getItem(STORAGE_RECIPES_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Recipe[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch {
      
    }
    return INITIAL_RECIPES;
  }

  private loadFavoritesFromStorage(): string[] {
    try {
      const raw = localStorage.getItem(STORAGE_FAVORITES_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as string[];
        if (Array.isArray(parsed)) {
          return parsed;
        }
      }
    } catch {
      
    }
    return ['rec-margherita-pizza', 'rec-chocolate-lava-cake'];
  }

  private buildRecipeForm(): FormGroup {
    return this.fb.group({
      title: ['', [Validators.required, Validators.minLength(2)]],
      category: ['Dinner', Validators.required],
      prepTime: [15, [Validators.required, Validators.min(0)]],
      cookTime: [20, [Validators.required, Validators.min(0)]],
      servings: [2, [Validators.required, Validators.min(1)]],
      description: ['', [Validators.required, Validators.minLength(5)]],
      artworkKey: ['skillet' as CulinaryArtworkKey],
      themeGradient: [THEME_OPTIONS[0].value],
      imageUrl: [''],
      ingredients: this.fb.array([
        this.fb.control('', Validators.required),
        this.fb.control('', Validators.required)
      ]),
      instructions: this.fb.array([
        this.fb.control('', Validators.required),
        this.fb.control('', Validators.required)
      ])
    });
  }

  get ingredientsArray(): FormArray {
    return this.recipeForm.get('ingredients') as FormArray;
  }

  get instructionsArray(): FormArray {
    return this.recipeForm.get('instructions') as FormArray;
  }

  addIngredientField(): void {
    this.ingredientsArray.push(this.fb.control('', Validators.required));
  }

  removeIngredientField(index: number): void {
    if (this.ingredientsArray.length > 1) {
      this.ingredientsArray.removeAt(index);
    }
  }

  addInstructionField(): void {
    this.instructionsArray.push(this.fb.control('', Validators.required));
  }

  removeInstructionField(index: number): void {
    if (this.instructionsArray.length > 1) {
      this.instructionsArray.removeAt(index);
    }
  }

  onSearchInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.searchQuery.set(input.value);
  }

  clearSearch(): void {
    this.searchQuery.set('');
  }

  toggleFavoritesOnly(): void {
    this.showFavoritesOnly.update((prev) => !prev);
  }

  resetAllFilters(): void {
    this.searchQuery.set('');
    this.selectedCategory.set('All');
    this.showFavoritesOnly.set(false);
  }

  isFavorite(recipeId: string): boolean {
    return this.favoriteIds().includes(recipeId);
  }

  toggleFavorite(recipeId: string, event?: Event): void {
    if (event) {
      event.stopPropagation();
    }

    this.favoriteIds.update((ids) => {
      if (ids.includes(recipeId)) {
        this.showToast('Removed from favorites');
        return ids.filter((id) => id !== recipeId);
      } else {
        this.showToast('Saved to favorites');
        return [...ids, recipeId];
      }
    });
  }

  openRecipeDetail(recipe: Recipe): void {
    this.selectedRecipe.set(recipe);
    this.checkedIngredientIndices.set(new Set());
    this.confirmingDelete.set(false);
  }

  closeRecipeDetail(): void {
    this.selectedRecipe.set(null);
    this.confirmingDelete.set(false);
  }

  isIngredientChecked(index: number): boolean {
    return this.checkedIngredientIndices().has(index);
  }

  toggleIngredientCheck(index: number): void {
    this.checkedIngredientIndices.update((current) => {
      const next = new Set(current);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  }

  openCreateModal(): void {
    this.recipeForm = this.buildRecipeForm();
    this.isCreateModalOpen.set(true);
  }

  closeCreateModal(): void {
    this.isCreateModalOpen.set(false);
  }

  submitNewRecipe(): void {
    if (this.recipeForm.invalid) {
      this.recipeForm.markAllAsTouched();
      return;
    }

    const val = this.recipeForm.value;
    const cleanedIngredients = (val.ingredients as string[])
      .map((item) => item.trim())
      .filter((item) => item.length > 0);
    const cleanedInstructions = (val.instructions as string[])
      .map((step) => step.trim())
      .filter((step) => step.length > 0);

    if (cleanedIngredients.length === 0 || cleanedInstructions.length === 0) {
      this.showToast('Please add at least one ingredient and instruction step.');
      return;
    }

    const newRecipe: Recipe = {
      id: 'custom-' + Date.now(),
      title: val.title.trim(),
      category: val.category as RecipeCategory,
      prepTime: Number(val.prepTime) || 0,
      cookTime: Number(val.cookTime) || 0,
      servings: Number(val.servings) || 1,
      description: val.description.trim(),
      ingredients: cleanedIngredients,
      instructions: cleanedInstructions,
      artworkKey: (val.artworkKey as CulinaryArtworkKey) || 'skillet',
      themeGradient: val.themeGradient || THEME_OPTIONS[0].value,
      imageUrl: val.imageUrl?.trim() || undefined,
      isCustom: true,
      createdAt: Date.now()
    };

    this.recipes.update((list) => [newRecipe, ...list]);
    this.closeCreateModal();
    this.resetAllFilters();
    this.showToast(`"${newRecipe.title}" added to your cookbook!`);
  }

  deleteCustomRecipe(recipeId: string): void {
    this.recipes.update((list) => list.filter((r) => r.id !== recipeId));
    this.favoriteIds.update((ids) => ids.filter((id) => id !== recipeId));
    this.closeRecipeDetail();
    this.showToast('Custom recipe deleted');
  }

  handleImageError(event: Event): void {
    const img = event.target as HTMLImageElement;
    img.style.display = 'none';
    const nextSibling = img.nextElementSibling as HTMLElement | null;
    if (nextSibling) {
      nextSibling.style.display = 'flex';
    }
  }


  private toastTimeout: ReturnType<typeof setTimeout> | null = null;

  private showToast(message: string): void {
    this.toastMessage.set(message);
    if (this.toastTimeout) {
      clearTimeout(this.toastTimeout);
    }
    this.toastTimeout = setTimeout(() => {
      this.toastMessage.set(null);
    }, 2800);
  }
}



