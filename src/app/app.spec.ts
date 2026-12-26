import { TestBed } from '@angular/core/testing';
import { App } from './app';

const STORAGE_RECIPES_KEY = 'cooking_by_the_book_recipes_v2';
const STORAGE_FAVORITES_KEY = 'cooking_by_the_book_favorites_v2';
const STORAGE_LANG_KEY = 'cooking_by_the_book_lang_v1';

describe('App', () => {
  beforeEach(() => {
    localStorage.clear();
    jest.restoreAllMocks();
    TestBed.configureTestingModule({
      imports: [App],
    });
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  test('seeds initial recipes and persists to localStorage', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    const app = fixture.componentInstance;
    expect(app.recipes()).toHaveLength(4);
    expect(JSON.parse(localStorage.getItem(STORAGE_RECIPES_KEY) ?? '[]')).toHaveLength(4);
  });

  test('recovers from invalid JSON in localStorage', () => {
    localStorage.setItem(STORAGE_RECIPES_KEY, '{bad-json');
    localStorage.setItem(STORAGE_FAVORITES_KEY, 'not-an-array');
    localStorage.setItem(STORAGE_LANG_KEY, 'xx');

    const fixture = TestBed.createComponent(App);
    expect(() => fixture.detectChanges()).not.toThrow();
    expect(fixture.componentInstance.currentLang()).toBe('en');
    expect(fixture.componentInstance.recipes()).toHaveLength(4);
    expect(fixture.componentInstance.favoriteIds()).toEqual([]);
  });

  test('switches language and localizes recipe text', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const app = fixture.componentInstance;

    app.setLanguage({ code: 'es', label: 'ES', nativeName: 'Español' });
    fixture.detectChanges();

    const lavaCake = app.recipes().find((r) => r.id === 'rec-chocolate-lava-cake')!;
    expect(app.currentLang()).toBe('es');
    expect(app.getRecipeText(lavaCake).title).toBe('Bizcocho fundente de chocolate');
    expect(localStorage.getItem(STORAGE_LANG_KEY)).toBe('es');
  });

  test('filters by category, favorites, and search query', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const app = fixture.componentInstance;

    app.selectedCategory.set('Breakfast');
    expect(app.filteredRecipes().map((r) => r.id)).toEqual(['rec-berry-smoothie-bowl']);

    app.selectedCategory.set('All');
    app.toggleFavorite('rec-honey-garlic-chicken');
    app.toggleFavoritesOnly();
    expect(app.filteredRecipes().map((r) => r.id)).toEqual(['rec-honey-garlic-chicken']);

    app.toggleFavoritesOnly();
    app.searchQuery.set('quinoa');
    expect(app.filteredRecipes().map((r) => r.id)).toEqual(['rec-mediterranean-quinoa-salad']);
  });

  test('creates, edits, and deletes a custom recipe while cleaning favorites', () => {
    jest.useFakeTimers();
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const app = fixture.componentInstance;

    app.openCreateModal();
    app.recipeForm.patchValue({
      title: '  Garlic Toast  ',
      category: 'Dinner',
      prepTime: 5,
      cookTime: 5,
      servings: 2,
      description: 'Crispy sourdough',
      imageUrl: '  ',
      artworkKey: 'pastry',
      themeKey: 'honey',
    });
    app.ingredientsArray.at(0).setValue('Sourdough');
    app.instructionsArray.at(0).setValue('Toast in oven');
    app.saveRecipe();

    const created = app.recipes()[0];
    expect(created.title).toBe('Garlic Toast');
    expect(created.isCustom).toBe(true);
    expect(created.imageUrl).toBeUndefined();
    expect(app.toastMessage()).toBe('Recipe saved');

    jest.advanceTimersByTime(2400);
    expect(app.toastMessage()).toBeNull();

    app.toggleFavorite(created.id);
    expect(app.isFavorite(created.id)).toBe(true);

    app.openEditModal(created);
    app.recipeForm.patchValue({ title: 'Herb Garlic Toast', servings: 4 });
    app.saveRecipe();
    expect(app.recipes()[0].title).toBe('Herb Garlic Toast');
    expect(app.recipes()[0].servings).toBe(4);

    app.deleteRecipe(created.id);
    expect(app.recipes().some((r) => r.id === created.id)).toBe(false);
    expect(app.isFavorite(created.id)).toBe(false);
    expect(app.toastMessage()).toBe('Recipe deleted');
  });

  test('does not save when recipeForm is invalid', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const app = fixture.componentInstance;
    const initialCount = app.recipes().length;

    app.openCreateModal();
    app.saveRecipe();

    expect(app.recipes()).toHaveLength(initialCount);
  });
});
