import {
  ChangeDetectionStrategy,
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  computed,
  effect,
  signal,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

export type RecipeCategory = 'Breakfast' | 'Lunch' | 'Dinner' | 'Dessert';
export type Language = 'en' | 'es' | 'fr' | 'sv' | 'ru' | 'de' | 'hu';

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

export type ThemeOptionKey = 'terracotta' | 'sage' | 'berry' | 'honey' | 'cocoa';

export interface LocalizedRecipeFields {
  title: string;
  description: string;
  ingredients: string[];
  instructions: string[];
}

export interface Recipe {
  id: string;
  title: string;
  category: RecipeCategory;
  prepTime: number;
  cookTime: number;
  servings: number;
  description: string;
  ingredients: string[];
  instructions: string[];
  artworkKey: CulinaryArtworkKey;
  themeKey: ThemeOptionKey;
  themeGradient: string;
  imageUrl?: string;
  isCustom?: boolean;
  createdAt: number;
}

export interface LanguageOption {
  code: Language;
  label: string;
  nativeName: string;
}

export const LANGUAGES: LanguageOption[] = [
  { code: 'en', label: 'EN', nativeName: 'English' },
  { code: 'es', label: 'ES', nativeName: 'Español' },
  { code: 'fr', label: 'FR', nativeName: 'Français' },
  { code: 'sv', label: 'SV', nativeName: 'Svenska' },
  { code: 'ru', label: 'RU', nativeName: 'Русский' },
  { code: 'de', label: 'DE', nativeName: 'Deutsch' },
  { code: 'hu', label: 'HU', nativeName: 'Magyar' },
];

interface Translations {
  appName: string;
  tagline: string;
  switchLanguage: string;
  allCategories: string;
  categories: Record<RecipeCategory, string>;
  artworkLabels: Record<CulinaryArtworkKey, string>;
  themeLabels: Record<ThemeOptionKey, string>;
  searchPlaceholder: string;
  favoritesOnly: string;
  addRecipe: string;
  createTitle: string;
  editTitle: string;
  titleLabel: string;
  categoryLabel: string;
  prepTime: string;
  cookTime: string;
  servings: string;
  minutesShort: string;
  descriptionLabel: string;
  imageUrlLabel: string;
  artworkLabel: string;
  themeLabel: string;
  ingredients: string;
  instructions: string;
  addItem: string;
  emptyTitle: string;
  emptySubtitle: string;
  resetFilters: string;
  savedToast: string;
  deletedToast: string;
  save: string;
  cancel: string;
  edit: string;
  delete: string;
  close: string;
  searchLabel: string;
}

const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    appName: 'Cooking by the Book',
    tagline: 'Personal Kitchen & Recipe Journal',
    switchLanguage: 'Switch language',
    allCategories: 'All',
    categories: { Breakfast: 'Breakfast', Lunch: 'Lunch', Dinner: 'Dinner', Dessert: 'Dessert' },
    artworkLabels: {
      pizza: 'Pizza', pasta: 'Pasta', bowl: 'Bowl', skillet: 'Skillet', cake: 'Cake', salad: 'Salad',
      pancakes: 'Pancakes', tacos: 'Tacos', noodles: 'Noodles', pastry: 'Pastry', avocado: 'Avocado', curry: 'Curry',
    },
    themeLabels: {
      terracotta: 'Warm Terracotta', sage: 'Garden Sage', berry: 'Berry Blush', honey: 'Golden Honey', cocoa: 'Artisan Cocoa',
    },
    searchPlaceholder: 'Search recipes or ingredients...',
    favoritesOnly: 'Favorites',
    addRecipe: 'New Recipe',
    createTitle: 'Create Recipe',
    editTitle: 'Edit Recipe',
    titleLabel: 'Title',
    categoryLabel: 'Category',
    prepTime: 'Prep',
    cookTime: 'Cook',
    servings: 'Servings',
    minutesShort: 'min',
    descriptionLabel: 'Description',
    imageUrlLabel: 'Image URL (optional)',
    artworkLabel: 'Artwork',
    themeLabel: 'Theme',
    ingredients: 'Ingredients',
    instructions: 'Instructions',
    addItem: 'Add',
    emptyTitle: 'No recipes found',
    emptySubtitle: 'Try adjusting your search or category filter.',
    resetFilters: 'Reset filters',
    savedToast: 'Recipe saved',
    deletedToast: 'Recipe deleted',
    save: 'Save',
    cancel: 'Cancel',
    edit: 'Edit',
    delete: 'Delete',
    close: 'Close',
    searchLabel: 'Filter',
  },
  es: {
    appName: 'Cocinar según el libro',
    tagline: 'Cocina personal y diario de recetas',
    switchLanguage: 'Cambiar idioma',
    allCategories: 'Todas',
    categories: { Breakfast: 'Desayuno', Lunch: 'Almuerzo', Dinner: 'Cena', Dessert: 'Postre' },
    artworkLabels: {
      pizza: 'Pizza', pasta: 'Pasta', bowl: 'Tazón', skillet: 'Sartén', cake: 'Pastel', salad: 'Ensalada',
      pancakes: 'Panqueques', tacos: 'Tacos', noodles: 'Fideos', pastry: 'Repostería', avocado: 'Aguacate', curry: 'Curry',
    },
    themeLabels: {
      terracotta: 'Terracota cálida', sage: 'Salvia de jardín', berry: 'Rubor de bayas', honey: 'Miel dorada', cocoa: 'Cacao artesanal',
    },
    searchPlaceholder: 'Buscar recetas o ingredientes...',
    favoritesOnly: 'Favoritos',
    addRecipe: 'Nueva receta',
    createTitle: 'Crear receta',
    editTitle: 'Editar receta',
    titleLabel: 'Título',
    categoryLabel: 'Categoría',
    prepTime: 'Prep.',
    cookTime: 'Cocción',
    servings: 'Porciones',
    minutesShort: 'min',
    descriptionLabel: 'Descripción',
    imageUrlLabel: 'URL de imagen (opcional)',
    artworkLabel: 'Ilustración',
    themeLabel: 'Tema',
    ingredients: 'Ingredientes',
    instructions: 'Instrucciones',
    addItem: 'Añadir',
    emptyTitle: 'No se encontraron recetas',
    emptySubtitle: 'Intenta ajustar tu búsqueda o el filtro de categoría.',
    resetFilters: 'Restablecer filtros',
    savedToast: 'Receta guardada',
    deletedToast: 'Receta eliminada',
    save: 'Guardar',
    cancel: 'Cancelar',
    edit: 'Editar',
    delete: 'Eliminar',
    close: 'Cerrar',
    searchLabel: 'Filtro',
  },
  fr: {
    appName: 'Cuisiner selon le livre',
    tagline: 'Cuisine personnelle et carnet de recettes',
    switchLanguage: 'Changer de langue',
    allCategories: 'Tout',
    categories: { Breakfast: 'Petit-déjeuner', Lunch: 'Déjeuner', Dinner: 'Dîner', Dessert: 'Dessert' },
    artworkLabels: {
      pizza: 'Pizza', pasta: 'Pâtes', bowl: 'Bol', skillet: 'Poêle', cake: 'Gâteau', salad: 'Salade',
      pancakes: 'Crêpes', tacos: 'Tacos', noodles: 'Nouilles', pastry: 'Pâtisserie', avocado: 'Avocat', curry: 'Curry',
    },
    themeLabels: {
      terracotta: 'Terre cuite', sage: 'Sauge du jardin', berry: 'Baies rosées', honey: 'Miel doré', cocoa: 'Cacao artisanal',
    },
    searchPlaceholder: 'Rechercher des recettes ou ingrédients...',
    favoritesOnly: 'Favoris',
    addRecipe: 'Nouvelle recette',
    createTitle: 'Créer une recette',
    editTitle: 'Modifier la recette',
    titleLabel: 'Titre',
    categoryLabel: 'Catégorie',
    prepTime: 'Prép.',
    cookTime: 'Cuisson',
    servings: 'Portions',
    minutesShort: 'min',
    descriptionLabel: 'Description',
    imageUrlLabel: 'URL de l’image (optionnel)',
    artworkLabel: 'Illustration',
    themeLabel: 'Thème',
    ingredients: 'Ingrédients',
    instructions: 'Instructions',
    addItem: 'Ajouter',
    emptyTitle: 'Aucune recette trouvée',
    emptySubtitle: 'Essayez de modifier votre recherche ou votre filtre.',
    resetFilters: 'Réinitialiser',
    savedToast: 'Recette enregistrée',
    deletedToast: 'Recette supprimée',
    save: 'Enregistrer',
    cancel: 'Annuler',
    edit: 'Modifier',
    delete: 'Supprimer',
    close: 'Fermer',
    searchLabel: 'Filtre',
  },
  sv: {
    appName: 'Laga mat efter boken',
    tagline: 'Personligt kök och receptdagbok',
    switchLanguage: 'Byt språk',
    allCategories: 'Alla',
    categories: { Breakfast: 'Frukost', Lunch: 'Lunch', Dinner: 'Middag', Dessert: 'Efterrätt' },
    artworkLabels: {
      pizza: 'Pizza', pasta: 'Pasta', bowl: 'Skål', skillet: 'Stekpanna', cake: 'Tårta', salad: 'Sallad',
      pancakes: 'Pannkakor', tacos: 'Tacos', noodles: 'Nudlar', pastry: 'Bakverk', avocado: 'Avokado', curry: 'Curry',
    },
    themeLabels: {
      terracotta: 'Varm terrakotta', sage: 'Trädgårdssalvia', berry: 'Bärrosa', honey: 'Gyllene honung', cocoa: 'Hantverkskakao',
    },
    searchPlaceholder: 'Sök recept eller ingredienser...',
    favoritesOnly: 'Favoriter',
    addRecipe: 'Nytt recept',
    createTitle: 'Skapa recept',
    editTitle: 'Redigera recept',
    titleLabel: 'Titel',
    categoryLabel: 'Kategori',
    prepTime: 'Förb.',
    cookTime: 'Tillagning',
    servings: 'Portioner',
    minutesShort: 'min',
    descriptionLabel: 'Beskrivning',
    imageUrlLabel: 'Bild-URL (valfritt)',
    artworkLabel: 'Illustration',
    themeLabel: 'Tema',
    ingredients: 'Ingredienser',
    instructions: 'Instruktioner',
    addItem: 'Lägg till',
    emptyTitle: 'Inga recept hittades',
    emptySubtitle: 'Prova att ändra sökningen eller kategorifiltret.',
    resetFilters: 'Återställ filter',
    savedToast: 'Recept sparat',
    deletedToast: 'Recept borttaget',
    save: 'Spara',
    cancel: 'Avbryt',
    edit: 'Redigera',
    delete: 'Ta bort',
    close: 'Stäng',
    searchLabel: 'Filter',
  },
  ru: {
    appName: 'Готовить по книге',
    tagline: 'Личная кухня и дневник рецептов',
    switchLanguage: 'Сменить язык',
    allCategories: 'Все',
    categories: { Breakfast: 'Завтрак', Lunch: 'Обед', Dinner: 'Ужин', Dessert: 'Десерт' },
    artworkLabels: {
      pizza: 'Пицца', pasta: 'Паста', bowl: 'Боул', skillet: 'Сковорода', cake: 'Торт', salad: 'Салат',
      pancakes: 'Блинчики', tacos: 'Тако', noodles: 'Лапша', pastry: 'Выпечка', avocado: 'Авокадо', curry: 'Карри',
    },
    themeLabels: {
      terracotta: 'Тёплая терракота', sage: 'Садовый шалфей', berry: 'Ягодный румянец', honey: 'Золотой мёд', cocoa: 'Ремесленное какао',
    },
    searchPlaceholder: 'Поиск рецептов или ингредиентов...',
    favoritesOnly: 'Избранное',
    addRecipe: 'Новый рецепт',
    createTitle: 'Создать рецепт',
    editTitle: 'Редактировать рецепт',
    titleLabel: 'Название',
    categoryLabel: 'Категория',
    prepTime: 'Подг.',
    cookTime: 'Готовка',
    servings: 'Порции',
    minutesShort: 'мин',
    descriptionLabel: 'Описание',
    imageUrlLabel: 'URL изображения (необязательно)',
    artworkLabel: 'Иллюстрация',
    themeLabel: 'Тема',
    ingredients: 'Ингредиенты',
    instructions: 'Инструкции',
    addItem: 'Добавить',
    emptyTitle: 'Рецепты не найдены',
    emptySubtitle: 'Попробуйте изменить запрос или фильтр категорий.',
    resetFilters: 'Сбросить фильтры',
    savedToast: 'Рецепт сохранён',
    deletedToast: 'Рецепт удалён',
    save: 'Сохранить',
    cancel: 'Отмена',
    edit: 'Изменить',
    delete: 'Удалить',
    close: 'Закрыть',
    searchLabel: 'Фильтр',
  },
  de: {
    appName: 'Kochen nach Buch',
    tagline: 'Persönliche Küche & Rezeptbuch',
    switchLanguage: 'Sprache wechseln',
    allCategories: 'Alle',
    categories: { Breakfast: 'Frühstück', Lunch: 'Mittagessen', Dinner: 'Abendessen', Dessert: 'Dessert' },
    artworkLabels: {
      pizza: 'Pizza', pasta: 'Pasta', bowl: 'Bowl', skillet: 'Pfanne', cake: 'Kuchen', salad: 'Salat',
      pancakes: 'Pfannkuchen', tacos: 'Tacos', noodles: 'Nudeln', pastry: 'Gebäck', avocado: 'Avocado', curry: 'Curry',
    },
    themeLabels: {
      terracotta: 'Warme Terrakotta', sage: 'Gartensalbei', berry: 'Beerenrosa', honey: 'Goldener Honig', cocoa: 'Edler Kakao',
    },
    searchPlaceholder: 'Rezepte oder Zutaten suchen...',
    favoritesOnly: 'Favoriten',
    addRecipe: 'Neues Rezept',
    createTitle: 'Rezept erstellen',
    editTitle: 'Rezept bearbeiten',
    titleLabel: 'Titel',
    categoryLabel: 'Kategorie',
    prepTime: 'Vorb.',
    cookTime: 'Kochzeit',
    servings: 'Portionen',
    minutesShort: 'Min.',
    descriptionLabel: 'Beschreibung',
    imageUrlLabel: 'Bild-URL (optional)',
    artworkLabel: 'Illustration',
    themeLabel: 'Thema',
    ingredients: 'Zutaten',
    instructions: 'Zubereitung',
    addItem: 'Hinzufügen',
    emptyTitle: 'Keine Rezepte gefunden',
    emptySubtitle: 'Passe deine Suche oder den Kategoriefilter an.',
    resetFilters: 'Filter zurücksetzen',
    savedToast: 'Rezept gespeichert',
    deletedToast: 'Rezept gelöscht',
    save: 'Speichern',
    cancel: 'Abbrechen',
    edit: 'Bearbeiten',
    delete: 'Löschen',
    close: 'Schließen',
    searchLabel: 'Filter',
  },
  hu: {
    appName: 'Főzés könyvből',
    tagline: 'Személyes konyha és receptnapló',
    switchLanguage: 'Nyelv váltása',
    allCategories: 'Összes',
    categories: { Breakfast: 'Reggeli', Lunch: 'Ebéd', Dinner: 'Vacsora', Dessert: 'Desszert' },
    artworkLabels: {
      pizza: 'Pizza', pasta: 'Tészta', bowl: 'Tál', skillet: 'Serpenyő', cake: 'Torta', salad: 'Saláta',
      pancakes: 'Palacsinta', tacos: 'Taco', noodles: 'Tésztaleves', pastry: 'Péksütemény', avocado: 'Avokádó', curry: 'Curry',
    },
    themeLabels: {
      terracotta: 'Meleg terrakotta', sage: 'Kerti zsálya', berry: 'Bogyós pír', honey: 'Arany méz', cocoa: 'Kézműves kakaó',
    },
    searchPlaceholder: 'Receptek vagy hozzávalók keresése...',
    favoritesOnly: 'Kedvencek',
    addRecipe: 'Új recept',
    createTitle: 'Recept létrehozása',
    editTitle: 'Recept szerkesztése',
    titleLabel: 'Cím',
    categoryLabel: 'Kategória',
    prepTime: 'Elők.',
    cookTime: 'Főzés',
    servings: 'Adag',
    minutesShort: 'perc',
    descriptionLabel: 'Leírás',
    imageUrlLabel: 'Kép URL (opcionális)',
    artworkLabel: 'Illusztráció',
    themeLabel: 'Téma',
    ingredients: 'Hozzávalók',
    instructions: 'Elkészítés',
    addItem: 'Hozzáadás',
    emptyTitle: 'Nem található recept',
    emptySubtitle: 'Próbáld módosítani a keresést vagy a kategóriaszűrőt.',
    resetFilters: 'Szűrők alaphelyzetbe',
    savedToast: 'Recept mentve',
    deletedToast: 'Recept törölve',
    save: 'Mentés',
    cancel: 'Mégse',
    edit: 'Szerkesztés',
    delete: 'Törlés',
    close: 'Bezárás',
    searchLabel: 'Szűrő',
  },
};

const RECIPE_TRANSLATIONS: Record<string, Partial<Record<Language, LocalizedRecipeFields>>> = {
  'rec-berry-smoothie-bowl': {
    es: {
      title: 'Bowl de batido de frutos rojos y avena',
      description: 'Bowl cremoso de arándanos silvestres y frambuesas con avena tostada, chía y plátano.',
      ingredients: ['1 taza de frutos rojos congelados', '1 plátano congelado', '1/4 taza de avena', '1/2 taza de leche de almendras'],
      instructions: ['Licúa hasta obtener una textura espesa.', 'Sirve en un bowl y decora al gusto.'],
    },
    fr: {
      title: 'Bol smoothie aux fruits rouges et avoine',
      description: 'Bol onctueux aux myrtilles et framboises garni d’avoine grillée, chia et banane.',
      ingredients: ['1 tasse de fruits rouges surgelés', '1 banane surgelée', '1/4 tasse de flocons d’avoine', '1/2 tasse de lait d’amande'],
      instructions: ['Mixez jusqu’à consistance épaisse.', 'Versez dans un bol et garnissez.'],
    },
    sv: {
      title: 'Smoothiebowl med bär och havre',
      description: 'Krämig bowl med vilda blåbär och hallon toppad med rostad havre, chia och banan.',
      ingredients: ['2,5 dl frysta bär', '1 fryst banan', '0,6 dl havregryn', '1,2 dl mandelmjölk'],
      instructions: ['Mixa tills det blir tjockt och slätt.', 'Häll upp i en skål och toppa.'],
    },
    ru: {
      title: 'Смузи-боул с ягодами и овсянкой',
      description: 'Густой боул из черники и малины с обжаренными овсяными хлопьями, чиа и бананом.',
      ingredients: ['1 стакан замороженных ягод', '1 замороженный банан', '1/4 стакана овсянки', '1/2 стакана миндального молока'],
      instructions: ['Взбейте до густой массы.', 'Переложите в миску и украсьте.'],
    },
    de: {
      title: 'Beeren-Hafer-Smoothie-Bowl',
      description: 'Cremige Bowl mit Waldbeeren, gerösteten Haferflocken, Chiasamen und Banane.',
      ingredients: ['1 Tasse TK-Beeren', '1 gefrorene Banane', '1/4 Tasse Haferflocken', '1/2 Tasse Mandelmilch'],
      instructions: ['Dick und glatt mixen.', 'In eine Schüssel füllen und anrichten.'],
    },
    hu: {
      title: 'Bogyós-zabpehely smoothie tál',
      description: 'Sűrű, krémes áfonyás-málnás tál pirított zabbal, chiamaggal és banánnal.',
      ingredients: ['1 csésze fagyasztott bogyós gyümölcs', '1 fagyasztott banán', '1/4 csésze zabpehely', '1/2 csésze mandulatej'],
      instructions: ['Turmixold sűrűre és simára.', 'Tedd tálba, majd díszítsd.'],
    },
  },
  'rec-honey-garlic-chicken': {
    es: {
      title: 'Pollo crujiente a la miel y ajo',
      description: 'Trozos de pollo dorados en sartén glaseados con miel, salsa de soja y ajo asado.',
      ingredients: ['680 g de contramuslos de pollo', '1/3 taza de maicena', '1/3 taza de miel', '3 cdas de salsa de soja', '4 dientes de ajo'],
      instructions: ['Reboza el pollo y fríelo en sartén hasta que esté crujiente.', 'Cocina a fuego lento el glaseado y mezcla para cubrir.'],
    },
    fr: {
      title: 'Poulet croustillant au miel et à l’ail',
      description: 'Bouchées de poulet saisies à la poêle et glacées au miel, sauce soja et ail rôti.',
      ingredients: ['680 g de hauts de cuisse de poulet', '1/3 tasse de fécule de maïs', '1/3 tasse de miel', '3 c. à s. de sauce soja', '4 gousses d’ail'],
      instructions: ['Enrobez le poulet et faites-le revenir jusqu’à ce qu’il soit croustillant.', 'Faites mijoter le glaçage puis enrobez le poulet.'],
    },
    sv: {
      title: 'Krispig honungs- och vitlökskyckling',
      description: 'Stekta kycklingbitar glaserade med honung, sojasås och rostad vitlök.',
      ingredients: ['680 g kycklinglårfilé', '0,8 dl majsstärkelse', '0,8 dl honung', '3 msk sojasås', '4 vitlöksklyftor'],
      instructions: ['Vänd kycklingen och stek krispig i panna.', 'Sjud glasyren och vänd runt kycklingen i den.'],
    },
    ru: {
      title: 'Хрустящая курица в медово-чесночном соусе',
      description: 'Обжаренные кусочки курицы в глазури из мёда, соевого соуса и печёного чеснока.',
      ingredients: ['680 г куриных бёдер', '1/3 стакана кукурузного крахмала', '1/3 стакана мёда', '3 ст. л. соевого соуса', '4 зубчика чеснока'],
      instructions: ['Обваляйте курицу и обжарьте до хрустящей корочки.', 'Уварите глазурь и перемешайте с курицей.'],
    },
    de: {
      title: 'Knuspriges Honig-Knoblauch-Hähnchen',
      description: 'In der Pfanne gebratene Hähnchenstücke in einer Glasur aus Honig, Sojasauce und Röstknoblauch.',
      ingredients: ['680 g Hähnchenschenkel', '1/3 Tasse Speisestärke', '1/3 Tasse Honig', '3 EL Sojasauce', '4 Knoblauchzehen'],
      instructions: ['Hähnchen wenden und in der Pfanne knusprig anbraten.', 'Glasur einköcheln lassen und das Fleisch darin schwenken.'],
    },
    hu: {
      title: 'Ropogós mézes-fokhagymás csirke',
      description: 'Serpenyőben pirított csirkefalatok mézes, szójaszószos és sült fokhagymás mázban.',
      ingredients: ['680 g csirkecombfilé', '1/3 csésze kukoricakeményítő', '1/3 csésze méz', '3 ek szójaszósz', '4 gerezd fokhagyma'],
      instructions: ['Forgasd meg a csirkét, és süsd ropogósra serpenyőben.', 'Főzd össze a mázat, majd forgasd bele a húst.'],
    },
  },
  'rec-chocolate-lava-cake': {
    es: {
      title: 'Bizcocho fundente de chocolate',
      description: 'Pasteles de chocolate negro con exterior crujiente y centro líquido y tibio.',
      ingredients: ['115 g de chocolate negro', '1/2 taza de mantequilla', '1 taza de azúcar glas', '2 huevos', '2 yemas de huevo', '6 cdas de harina'],
      instructions: ['Funde el chocolate con la mantequilla y bate con el azúcar y los huevos.', 'Hornea 12–13 minutos y desmolda.'],
    },
    fr: {
      title: 'Moelleux au chocolat coulant',
      description: 'Gâteaux au chocolat noir à croûte fine et cœur coulant bien chaud.',
      ingredients: ['115 g de chocolat noir', '1/2 tasse de beurre', '1 tasse de sucre glace', '2 œufs', '2 jaunes d’œuf', '6 c. à s. de farine'],
      instructions: ['Faites fondre le chocolat et le beurre, puis fouettez avec le sucre et les œufs.', 'Cuisez 12–13 minutes et démoulez.'],
    },
    sv: {
      title: 'Chokladfondant med rinnande kärna',
      description: 'Mörka chokladkakor med krispig kant och varm, rinnande mitt.',
      ingredients: ['115 g mörk choklad', '1,2 dl smör', '2,4 dl florsocker', '2 ägg', '2 äggulor', '6 msk vetemjöl'],
      instructions: ['Smält choklad och smör, vispa ner socker och ägg.', 'Grädda i 12–13 minuter och vänd upp.'],
    },
    ru: {
      title: 'Шоколадный фондан с жидким центром',
      description: 'Тёмные шоколадные кексы с тонкой корочкой и тёплой жидкой сердцевиной.',
      ingredients: ['115 г тёмного шоколада', '1/2 стакана сливочного масла', '1 стакан сахарной пудры', '2 яйца', '2 желтка', '6 ст. л. муки'],
      instructions: ['Растопите шоколад с маслом, вмешайте пудру и яйца.', 'Выпекайте 12–13 минут и переверните.'],
    },
    de: {
      title: 'Warmes Schokoladen-Lava-Küchlein',
      description: 'Dunkle Schokoküchlein mit feiner Kruste und flüssigem Kern.',
      ingredients: ['115 g Zartbitterschokolade', '1/2 Tasse Butter', '1 Tasse Puderzucker', '2 Eier', '2 Eigelb', '6 EL Mehl'],
      instructions: ['Schokolade und Butter schmelzen, Zucker und Eier unterrühren.', '12–13 Minuten backen und stürzen.'],
    },
    hu: {
      title: 'Olvadó csokoládés lávakocka',
      description: 'Étcsokoládés sütemény ropogós külsővel és meleg, folyós belsővel.',
      ingredients: ['115 g étcsokoládé', '1/2 csésze vaj', '1 csésze porcukor', '2 tojás', '2 tojássárgája', '6 ek liszt'],
      instructions: ['Olvaszd össze a csokit a vajjal, keverd el a cukorral és a tojásokkal.', 'Süsd 12–13 percig, majd fordítsd ki.'],
    },
  },
  'rec-mediterranean-quinoa-salad': {
    es: {
      title: 'Bowl de quinoa con hierbas y limón',
      description: 'Bowl mediterráneo de quinoa con pepino, tomates cherry, aceitunas y queso feta.',
      ingredients: ['1 taza de quinoa', '2 tazas de caldo', '1 taza de tomates cherry', '1/2 pepino', '1/2 taza de queso feta'],
      instructions: ['Cuece la quinoa a fuego lento durante 15 minutos.', 'Mezcla con el aliño, las verduras, las hierbas y el feta.'],
    },
    fr: {
      title: 'Bol de quinoa aux herbes et citron',
      description: 'Bol méditerranéen au quinoa, concombre, tomates cerises, olives et feta.',
      ingredients: ['1 tasse de quinoa', '2 tasses de bouillon', '1 tasse de tomates cerises', '1/2 concombre', '1/2 tasse de feta'],
      instructions: ['Faites mijoter le quinoa 15 minutes.', 'Mélangez avec l’assaisonnement, les légumes, les herbes et la feta.'],
    },
    sv: {
      title: 'Quinoabowl med örter och citron',
      description: 'Medelhavsbowl med quinoa, gurka, körsbärstomater, oliver och fetaost.',
      ingredients: ['2,4 dl quinoa', '4,8 dl buljong', '2,4 dl körsbärstomater', '1/2 gurka', '1,2 dl fetaost'],
      instructions: ['Sjud quinoan i 15 minuter.', 'Vänd ihop med dressing, grönsaker, örter och feta.'],
    },
    ru: {
      title: 'Боул с киноа, зеленью и лимоном',
      description: 'Средиземноморский боул с киноа, огурцом, черри, оливками и фетой.',
      ingredients: ['1 стакан киноа', '2 стакана бульона', '1 стакан томатов черри', '1/2 огурца', '1/2 стакана феты'],
      instructions: ['Томите киноа 15 минут.', 'Смешайте с заправкой, овощами, зеленью и фетой.'],
    },
    de: {
      title: 'Kräuter-Zitronen-Quinoa-Bowl',
      description: 'Mediterrane Bowl mit Quinoa, Gurke, Kirschtomaten, Oliven und Feta.',
      ingredients: ['1 Tasse Quinoa', '2 Tassen Brühe', '1 Tasse Kirschtomaten', '1/2 Gurke', '1/2 Tasse Feta'],
      instructions: ['Quinoa 15 Minuten köcheln lassen.', 'Mit Dressing, Gemüse, Kräutern und Feta vermengen.'],
    },
    hu: {
      title: 'Fűszeres-citromos quinoa tál',
      description: 'Mediterrán tál quinoával, uborkával, koktélparadicsommal, olívabogyóval és fetával.',
      ingredients: ['1 csésze quinoa', '2 csésze alaplé', '1 csésze koktélparadicsom', '1/2 uborka', '1/2 csésze feta'],
      instructions: ['Főzd gyöngyözve 15 percig a quinoát.', 'Forgasd össze az öntettel, zöldségekkel, fűszerekkel és fetával.'],
    },
  },
};

const THEME_OPTIONS: { key: ThemeOptionKey; value: string }[] = [
  { key: 'terracotta', value: 'from-amber-100 via-orange-100 to-rose-100' },
  { key: 'sage', value: 'from-emerald-100 via-teal-50 to-lime-100' },
  { key: 'berry', value: 'from-rose-100 via-purple-100 to-indigo-100' },
  { key: 'honey', value: 'from-yellow-100 via-amber-100 to-orange-100' },
  { key: 'cocoa', value: 'from-stone-200 via-amber-100 to-rose-100' },
];

const ARTWORK_OPTIONS: { key: CulinaryArtworkKey }[] = [
  { key: 'skillet' }, { key: 'salad' }, { key: 'pasta' }, { key: 'pizza' },
  { key: 'pancakes' }, { key: 'cake' }, { key: 'tacos' }, { key: 'noodles' },
  { key: 'pastry' }, { key: 'bowl' }, { key: 'avocado' }, { key: 'curry' },
];

const CATEGORIES: RecipeCategory[] = ['Breakfast', 'Lunch', 'Dinner', 'Dessert'];

const STORAGE_RECIPES_KEY = 'cooking_by_the_book_recipes_v2';
const STORAGE_FAVORITES_KEY = 'cooking_by_the_book_favorites_v2';
const STORAGE_LANG_KEY = 'cooking_by_the_book_lang_v1';

const INITIAL_RECIPES: Recipe[] = [
<<<<<<< HEAD
=======
  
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
  
  
>>>>>>> 5a228204f48d56c74f61b86ca0d18a94f0702e68
  {
    id: 'rec-berry-smoothie-bowl',
    title: 'Berry Oat Smoothie Bowl',
    category: 'Breakfast',
    prepTime: 10,
    cookTime: 0,
    servings: 1,
    description: 'Thick, velvety wild blueberry and raspberry smoothie bowl topped with oats, chia, and banana.',
    ingredients: ['1 cup frozen mixed berries', '1 frozen banana', '1/4 cup rolled oats', '1/2 cup almond milk'],
    instructions: ['Blend until thick and smooth.', 'Spoon into a bowl and add toppings.'],
    artworkKey: 'bowl',
    themeKey: 'berry',
    themeGradient: 'from-rose-100 via-purple-100 to-indigo-100',
    imageUrl: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?auto=format&fit=crop&w=1000&q=80',
    createdAt: Date.now() - 300000,
  },
  {
    id: 'rec-honey-garlic-chicken',
    title: 'Crispy Honey Garlic Chicken',
    category: 'Lunch',
    prepTime: 15,
    cookTime: 18,
    servings: 3,
    description: 'Pan-seared chicken bites glazed in honey, soy sauce, and roasted garlic.',
    ingredients: ['1.5 lbs chicken thighs', '1/3 cup cornstarch', '1/3 cup honey', '3 tbsp soy sauce', '4 cloves garlic'],
    instructions: ['Coat chicken and pan-fry until crisp.', 'Simmer glaze and toss to coat.'],
    artworkKey: 'skillet',
    themeKey: 'honey',
    themeGradient: 'from-yellow-100 via-amber-100 to-orange-100',
    imageUrl: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=1000&q=80',
    createdAt: Date.now() - 200000,
  },
  {
    id: 'rec-chocolate-lava-cake',
    title: 'Molten Chocolate Lava Cake',
    category: 'Dessert',
    prepTime: 15,
    cookTime: 13,
    servings: 2,
    description: 'Dark chocolate cakes with crisp exteriors and a warm liquid center.',
    ingredients: ['4 oz dark chocolate', '1/2 cup butter', '1 cup powdered sugar', '2 eggs', '2 egg yolks', '6 tbsp flour'],
    instructions: ['Melt chocolate and butter, whisk in sugar and eggs.', 'Bake 12–13 minutes and invert.'],
    artworkKey: 'cake',
    themeKey: 'cocoa',
    themeGradient: 'from-stone-200 via-amber-100 to-rose-100',
    imageUrl: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?auto=format&fit=crop&w=1000&q=80',
    createdAt: Date.now() - 100000,
  },
  {
    id: 'rec-mediterranean-quinoa-salad',
    title: 'Herb & Lemon Quinoa Bowl',
    category: 'Lunch',
    prepTime: 15,
    cookTime: 15,
    servings: 2,
    description: 'Mediterranean grain bowl with quinoa, cucumber, cherry tomatoes, olives, and feta.',
    ingredients: ['1 cup quinoa', '2 cups broth', '1 cup cherry tomatoes', '1/2 cucumber', '1/2 cup feta'],
    instructions: ['Simmer quinoa for 15 minutes.', 'Toss with dressing, vegetables, herbs, and feta.'],
    artworkKey: 'salad',
    themeKey: 'sage',
    themeGradient: 'from-emerald-100 via-teal-50 to-lime-100',
    imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1000&q=80',
    createdAt: Date.now() - 50000,
  },
];

function mergeRecipeTranslations(
  base: LocalizedRecipeFields,
  ...overrides: Array<Partial<LocalizedRecipeFields> | undefined>
): LocalizedRecipeFields {
  return overrides.reduce<LocalizedRecipeFields>(
    (acc, patch) => ({
      ...acc,
      ...patch,
      ingredients: patch?.ingredients ?? acc.ingredients,
      instructions: patch?.instructions ?? acc.instructions,
    }),
    base
  );
}

@Component({
  selector: 'app-root',
  imports: [CommonModule, ReactiveFormsModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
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
    .max-w-xl { max-width: 36rem; }
    .max-w-lg { max-width: 32rem; }
    .mx-auto { margin-left: auto; margin-right: auto; }
    .my-auto { margin-top: auto; margin-bottom: auto; }
    .my-8 { margin-top: 2rem; margin-bottom: 2rem; }
    .mb-8 { margin-bottom: 2rem; }
    .mb-4 { margin-bottom: 1rem; }
    .mb-3 { margin-bottom: 0.75rem; }
    .mb-2 { margin-bottom: 0.5rem; }
    [class*="mb-1.5"] { margin-bottom: 0.375rem; }
    .mt-1 { margin-top: 0.25rem; }
    [class*="mt-0.5"] { margin-top: 0.125rem; }
    .mt-2 { margin-top: 0.5rem; }
    [class*="mt-2.5"] { margin-top: 0.625rem; }
    .mt-5 { margin-top: 1.25rem; }
    .mt-6 { margin-top: 1.5rem; }
    .pt-1 { padding-top: 0.25rem; }
    .pt-3 { padding-top: 0.75rem; }
    .pt-4 { padding-top: 1rem; }
    .pb-1 { padding-bottom: 0.25rem; }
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
    .pl-5 { padding-left: 1.25rem; }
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
    .flex-wrap { flex-wrap: wrap; }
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
    .space-y-1 > * + * { margin-top: 0.25rem; }
    [class*="space-y-1.5"] > * + * { margin-top: 0.375rem; }
    .space-y-2 > * + * { margin-top: 0.5rem; }
    [class*="space-y-2.5"] > * + * { margin-top: 0.625rem; }
    .space-y-3 > * + * { margin-top: 0.75rem; }
    .space-y-4 > * + * { margin-top: 1rem; }
    .space-y-5 > * + * { margin-top: 1.25rem; }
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
    .w-44 { width: 11rem; }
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
    .top-3 { top: 0.75rem; }
    [class*="top-3.5"] { top: 0.875rem; }
    .top-4 { top: 1rem; }
    [class*="top-1/2"] { top: 50%; }
    .right-0 { right: 0; }
    .right-3 { right: 0.75rem; }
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
    [class*="bg-black/10"] { background-color: rgba(0, 0, 0, 0.1); }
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
    .text-left { text-align: left; }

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
    .text-lg { font-size: 1.125rem; line-height: 1.75rem; }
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
    .list-disc { list-style-type: disc; }
    .list-decimal { list-style-type: decimal; }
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
    input.ng-invalid.ng-touched,
    select.ng-invalid.ng-touched,
    textarea.ng-invalid.ng-touched {
      border-color: #e11d48;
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
    [class*="hover:shadow-lg"]:hover { box-shadow: 0 10px 25px rgba(28, 25, 23, 0.12); }
    [class*="hover:shadow-xl"]:hover { box-shadow: 0 20px 25px -5px rgba(28, 25, 23, 0.08), 0 8px 10px -6px rgba(28, 25, 23, 0.05); }
    .group:hover [class*="group-hover:scale-105"] { transform: scale(1.05); }
    .transition-all { transition: all 0.2s ease; }
    .transition-colors { transition: color 0.2s ease, background-color 0.2s ease, border-color 0.2s ease; }
    .transition-transform { transition: transform 0.25s ease; }
    .duration-300 { transition-duration: 300ms; }

    @media (min-width: 640px) {
      [class*="sm:px-5"] { padding-left: 1.25rem; padding-right: 1.25rem; }
      [class*="sm:px-6"] { padding-left: 1.5rem; padding-right: 1.5rem; }
      [class*="sm:block"] { display: block; }
      [class*="sm:grid-cols-2"] { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      [class*="sm:gap-3"] { gap: 0.75rem; }
      [class*="sm:text-2xl"] { font-size: 1.5rem; line-height: 2rem; }
    }

    @media (min-width: 768px) {
      [class*="md:flex-row"] { flex-direction: row; }
      [class*="md:items-center"] { align-items: center; }
      [class*="md:inline"] { display: inline; }
      [class*="md:w-72"] { width: 18rem; }
    }

    @media (min-width: 1024px) {
      [class*="lg:px-8"] { padding-left: 2rem; padding-right: 2rem; }
      [class*="lg:grid-cols-3"] { grid-template-columns: repeat(3, minmax(0, 1fr)); }
    }
  `],
  template: `
    <header class="sticky top-0 z-30 bg-[#FAF7F2]/90 backdrop-blur-md border-b border-[#E8E0D4]">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        <div class="flex items-center gap-3 cursor-pointer select-none" (click)="resetAllFilters()">
          <div class="w-11 h-11 rounded-2xl bg-[#C85A32] text-white flex items-center justify-center shadow-sm">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 3c-4.5 0-8 3.2-8 7.2 0 2.5 1.3 4.7 3.3 6L7 20h10l-.3-3.8c2-1.3 3.3-3.5 3.3-6C20 6.2 16.5 3 12 3z" />
            </svg>
          </div>
          <div>
            <h1 class="font-serif-display text-xl sm:text-2xl font-bold tracking-tight text-stone-900 leading-none">
              {{ t().appName }}
            </h1>
            <p class="text-xs text-stone-500 font-medium mt-1 hidden sm:block">
              {{ t().tagline }}
            </p>
          </div>
        </div>

        <div class="flex items-center gap-2.5 sm:gap-3">
          <div class="relative">
            <button
              type="button"
              (click)="toggleLangMenu()"
              [attr.aria-label]="t().switchLanguage"
              [attr.aria-expanded]="langMenuOpen()"
              class="inline-flex items-center gap-2 px-3 py-2.5 rounded-xl border border-[#E5DDD0] bg-white text-sm font-semibold text-stone-800 hover:bg-[#FAF7F2] cursor-pointer transition-all"
            >
              <span aria-hidden="true">🌐</span>
              <span>{{ currentLang().toUpperCase() }}</span>
            </button>

            @if (langMenuOpen()) {
              <div class="absolute right-0 mt-2 w-44 rounded-xl border border-[#E3D9C8] bg-white shadow-lg py-1 z-50" role="menu">
                @for (lang of languages; track lang.code) {
                  @let langMeta = { code: lang.code, nativeName: lang.nativeName, label: lang.label };
                  <button
                    type="button"
                    role="menuitem"
                    (click)="setLanguage(langMeta)"
                    class="w-full px-3.5 py-2 text-left text-sm flex items-center justify-between hover:bg-[#FAF7F2] cursor-pointer"
                    [class.font-semibold]="currentLang() === lang.code"
                    [class.text-[#C85A32]]="currentLang() === lang.code"
                  >
                    <span>{{ lang.nativeName }}</span>
                    <span class="text-xs text-stone-400">{{ lang.label }}</span>
                  </button>
                }
              </div>
            }
          </div>

          <button
            type="button"
            (click)="toggleFavoritesOnly()"
            [class]="showFavoritesOnly()
              ? 'bg-rose-600 text-white border-rose-600 shadow-sm'
              : 'bg-white text-stone-700 border-[#E5DDD0] hover:border-rose-300 hover:bg-rose-50/50'"
            class="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl border text-sm font-semibold transition-all cursor-pointer"
            [attr.aria-label]="t().favoritesOnly"
          >
            <span>♥</span>
            <span class="hidden md:inline">{{ t().favoritesOnly }}</span>
            <span class="px-2 py-0.5 rounded-full text-xs font-bold bg-black/10">{{ favoriteIds().length }}</span>
          </button>

          <button
            type="button"
            (click)="openCreateModal()"
            class="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl bg-[#4A6B53] hover:bg-[#3D5945] text-white text-sm font-semibold shadow-sm transition-all cursor-pointer"
          >
            <span>+</span>
            <span>{{ t().addRecipe }}</span>
          </button>
        </div>
      </div>
    </header>

    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <section class="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div class="flex items-center gap-2 overflow-x-auto pb-1">
          <button
            type="button"
            (click)="selectedCategory.set('All')"
            [class]="selectedCategory() === 'All'
              ? 'bg-stone-900 text-white border-stone-900 shadow-sm'
              : 'bg-white text-stone-700 border-[#E5DDD0] hover:border-stone-300'"
            class="px-4 py-2 rounded-full border text-sm font-semibold cursor-pointer whitespace-nowrap transition-all"
          >
            {{ t().allCategories }}
          </button>
          @for (cat of categories; track cat) {
            <button
              type="button"
              (click)="selectedCategory.set(cat)"
              [class]="selectedCategory() === cat
                ? 'bg-stone-900 text-white border-stone-900 shadow-sm'
                : 'bg-white text-stone-700 border-[#E5DDD0] hover:border-stone-300'"
              class="px-4 py-2 rounded-full border text-sm font-semibold cursor-pointer whitespace-nowrap transition-all"
            >
              {{ t().categories[cat] }}
            </button>
          }
        </div>

        <ion-searchbar
          [value]="searchQuery()"
          [placeholder]="t().searchPlaceholder"
          debounce="150"
          (ionInput)="searchQuery.set($any($event).detail.value ?? '')"
          (ionClear)="searchQuery.set('')"
          class="w-full md:w-72"
        ></ion-searchbar>
      </section>

      @if (filteredRecipes().length === 0) {
        <section class="rounded-3xl border border-[#E8E0D4] bg-white p-12 text-center space-y-3">
          <h2 class="font-serif-display text-2xl font-bold">{{ t().emptyTitle }}</h2>
          <p class="text-stone-500 text-sm">{{ t().emptySubtitle }}</p>
          <ion-button (click)="resetAllFilters()">{{ t().resetFilters }}</ion-button>
        </section>
      } @else {
        <section class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          @for (recipe of filteredRecipes(); track recipe.id) {
            @let text = getRecipeText(recipe);
            @let meta = extractRecipeSummary(recipe);
            <ion-card
              button
              (click)="selectedRecipe.set(recipe)"
              class="group rounded-3xl border border-[#E8E0D4] bg-white overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer flex flex-col m-0"
            >
              <div class="h-48 bg-gradient-to-br {{ recipe.themeGradient }} relative overflow-hidden">
                @if (recipe.imageUrl) {
                  <img [src]="recipe.imageUrl" [alt]="text.title" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                }
                <button
                  type="button"
                  (click)="$event.stopPropagation(); toggleFavorite(recipe.id)"
                  class="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 flex items-center justify-center text-rose-600 font-bold cursor-pointer"
                >
                  {{ isFavorite(recipe.id) ? '♥' : '♡' }}
                </button>
              </div>
              <ion-card-header class="p-5 pb-2">
                <ion-card-subtitle class="text-xs font-semibold uppercase tracking-wider text-[#C85A32]">
                  {{ t().categories[recipe.category] }}
                </ion-card-subtitle>
                <ion-card-title class="font-serif-display text-xl font-bold text-stone-900">
                  {{ text.title }}
                </ion-card-title>
              </ion-card-header>
              <ion-card-content class="p-5 pt-0 flex-1 flex flex-col justify-between gap-4">
                <p class="text-sm text-stone-600 line-clamp-2">{{ text.description }}</p>
                <div class="text-xs text-stone-500 flex items-center justify-between pt-3 border-t border-[#F0E9DE]">
                  <span>{{ t().prepTime }}: {{ meta.prepTime }} {{ t().minutesShort }}</span>
                  <span>{{ t().cookTime }}: {{ meta.cookTime }} {{ t().minutesShort }}</span>
                  <span>{{ t().servings }}: {{ meta.servings }}</span>
                </div>
              </ion-card-content>
            </ion-card>
          }
        </section>
      }
    </main>

    @if (selectedRecipe(); as recipe) {
      @let text = getRecipeText(recipe);
      <div class="fixed inset-0 z-50 bg-stone-950/50 flex items-center justify-center p-4" (click)="selectedRecipe.set(null)">
        <div class="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 space-y-5" (click)="$event.stopPropagation()">
          <div class="flex items-start justify-between gap-4">
            <div>
              <ion-badge color="tertiary">{{ t().categories[recipe.category] }}</ion-badge>
              <h2 class="font-serif-display text-2xl font-bold mt-2">{{ text.title }}</h2>
            </div>
            <ion-button fill="outline" size="small" (click)="selectedRecipe.set(null)">
              {{ t().close }}
            </ion-button>
          </div>
          <p class="text-sm text-stone-600">{{ text.description }}</p>
          <div>
            <h3 class="font-bold text-sm uppercase tracking-wider mb-2">{{ t().ingredients }}</h3>
            <ul class="list-disc pl-5 space-y-1 text-sm">
              @for (item of text.ingredients; track $index) {
                <li>{{ item }}</li>
              }
            </ul>
          </div>
          <div>
            <h3 class="font-bold text-sm uppercase tracking-wider mb-2">{{ t().instructions }}</h3>
            <ol class="list-decimal pl-5 space-y-1.5 text-sm">
              @for (step of text.instructions; track $index) {
                <li>{{ step }}</li>
              }
            </ol>
          </div>
          <div class="flex justify-end gap-2 pt-4 border-t border-[#F0E9DE]">
            <ion-button fill="outline" (click)="openEditModal(recipe)">{{ t().edit }}</ion-button>
            @if (recipe.isCustom) {
              <ion-button color="danger" (click)="deleteRecipe(recipe.id)">{{ t().delete }}</ion-button>
            }
          </div>
        </div>
      </div>
    }

    @if (formModalOpen()) {
      <div class="fixed inset-0 z-50 bg-stone-950/50 flex items-center justify-center p-4" (click)="closeFormModal()">
        <form [formGroup]="recipeForm" (ngSubmit)="saveRecipe()" class="bg-white rounded-3xl max-w-xl w-full max-h-[90vh] overflow-y-auto p-6 space-y-4" (click)="$event.stopPropagation()">
          <h2 class="font-serif-display text-2xl font-bold">{{ editingRecipeId() ? t().editTitle : t().createTitle }}</h2>

          @if (formSubmitAttempted() && recipeForm.invalid) {
            <div class="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
              Please fill in all required fields (title, description, and at least one ingredient and instruction).
            </div>
          }

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label class="block text-sm font-medium">
              {{ t().titleLabel }}
              <input type="text" formControlName="title" class="mt-1 w-full px-3 py-2 rounded-xl border border-[#E5DDD0]" />
            </label>
            <label class="block text-sm font-medium">
              {{ t().categoryLabel }}
              <select formControlName="category" class="mt-1 w-full px-3 py-2 rounded-xl border border-[#E5DDD0]">
                @for (cat of categories; track cat) {
                  <option [value]="cat">{{ t().categories[cat] }}</option>
                }
              </select>
            </label>
            <label class="block text-sm font-medium">
              {{ t().prepTime }} ({{ t().minutesShort }})
              <input type="number" formControlName="prepTime" class="mt-1 w-full px-3 py-2 rounded-xl border border-[#E5DDD0]" />
            </label>
            <label class="block text-sm font-medium">
              {{ t().cookTime }} ({{ t().minutesShort }})
              <input type="number" formControlName="cookTime" class="mt-1 w-full px-3 py-2 rounded-xl border border-[#E5DDD0]" />
            </label>
            <label class="block text-sm font-medium">
              {{ t().servings }}
              <input type="number" formControlName="servings" class="mt-1 w-full px-3 py-2 rounded-xl border border-[#E5DDD0]" />
            </label>
            <label class="block text-sm font-medium">
              {{ t().themeLabel }}
              <select formControlName="themeKey" class="mt-1 w-full px-3 py-2 rounded-xl border border-[#E5DDD0]">
                @for (theme of themeOptions; track theme.key) {
                  <option [value]="theme.key">{{ t().themeLabels[theme.key] }}</option>
                }
              </select>
            </label>
          </div>

          <label class="block text-sm font-medium">
            {{ t().artworkLabel }}
            <select formControlName="artworkKey" class="mt-1 w-full px-3 py-2 rounded-xl border border-[#E5DDD0]">
              @for (art of artworkOptions; track art.key) {
                <option [value]="art.key">{{ t().artworkLabels[art.key] }}</option>
              }
            </select>
          </label>

          <label class="block text-sm font-medium">
            {{ t().imageUrlLabel }}
            <input type="url" formControlName="imageUrl" class="mt-1 w-full px-3 py-2 rounded-xl border border-[#E5DDD0]" />
          </label>

          <label class="block text-sm font-medium">
            {{ t().descriptionLabel }}
            <textarea rows="3" formControlName="description" class="mt-1 w-full px-3 py-2 rounded-xl border border-[#E5DDD0]"></textarea>
          </label>

          <div class="space-y-2">
            <div class="flex items-center justify-between">
              <span class="text-sm font-semibold">{{ t().ingredients }}</span>
              <button type="button" (click)="addIngredient()" class="text-xs font-semibold text-[#4A6B53] cursor-pointer">+ {{ t().addItem }}</button>
            </div>
            <div formArrayName="ingredients" class="space-y-2">
              @for (ctrl of ingredientsArray.controls; track $index) {
                <input type="text" [formControlName]="$index" class="w-full px-3 py-2 rounded-xl border border-[#E5DDD0] text-sm" />
              }
            </div>
          </div>

          <div class="space-y-2">
            <div class="flex items-center justify-between">
              <span class="text-sm font-semibold">{{ t().instructions }}</span>
              <button type="button" (click)="addInstruction()" class="text-xs font-semibold text-[#4A6B53] cursor-pointer">+ {{ t().addItem }}</button>
            </div>
            <div formArrayName="instructions" class="space-y-2">
              @for (ctrl of instructionsArray.controls; track $index) {
                <input type="text" [formControlName]="$index" class="w-full px-3 py-2 rounded-xl border border-[#E5DDD0] text-sm" />
              }
            </div>
          </div>

          <div class="flex justify-end gap-2 pt-4 border-t border-[#F0E9DE]">
            <button
              type="button"
              (click)="closeFormModal()"
              class="px-4 py-2 rounded-xl border border-[#E5DDD0] bg-white text-stone-700 text-sm font-semibold hover:bg-[#FAF7F2] cursor-pointer"
            >
              {{ t().cancel }}
            </button>
            <button
              type="submit"
              class="px-5 py-2 rounded-xl bg-[#4A6B53] hover:bg-[#3D5945] text-white text-sm font-semibold shadow-sm cursor-pointer"
            >
              {{ t().save }}
            </button>
          </div>
        </form>
      </div>
    }

    @if (toastMessage(); as msg) {
      <div class="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-stone-900 text-white text-sm font-medium px-4 py-2.5 rounded-full shadow-lg">
        {{ msg }}
      </div>
    }
  `,
})
export class App {
  readonly languages = LANGUAGES;
  readonly categories = CATEGORIES;
  readonly themeOptions = THEME_OPTIONS;
  readonly artworkOptions = ARTWORK_OPTIONS;

  readonly currentLang = signal<Language>(this.loadLanguage());
  readonly langMenuOpen = signal(false);
  readonly t = computed(() => TRANSLATIONS[this.currentLang()]);

  readonly recipes = signal<Recipe[]>(this.loadRecipes());
  readonly favoriteIds = signal<string[]>(this.loadFavorites());
  readonly selectedCategory = signal<RecipeCategory | 'All'>('All');
  readonly searchQuery = signal('');
  readonly showFavoritesOnly = signal(false);
  readonly selectedRecipe = signal<Recipe | null>(null);
  readonly formModalOpen = signal(false);
  readonly editingRecipeId = signal<string | null>(null);
  readonly formSubmitAttempted = signal(false);
  readonly toastMessage = signal<string | null>(null);

  readonly recipeForm: FormGroup;

  readonly filteredRecipes = computed(() => {
    const q = this.searchQuery().trim().toLowerCase();
    const cat = this.selectedCategory();
    const favOnly = this.showFavoritesOnly();
    const favSet = new Set(this.favoriteIds());

    return this.recipes().filter((r) => {
      if (cat !== 'All' && r.category !== cat) return false;
      if (favOnly && !favSet.has(r.id)) return false;
      if (!q) return true;
      const { title, description, ingredients } = this.getRecipeText(r);
      return (
        title.toLowerCase().includes(q) ||
        description.toLowerCase().includes(q) ||
        ingredients.some((i) => i.toLowerCase().includes(q))
      );
    });
  });

  constructor(private readonly fb: FormBuilder) {
    this.recipeForm = this.fb.group({
      title: ['', Validators.required],
      category: ['Lunch' as RecipeCategory, Validators.required],
      prepTime: [10, [Validators.required, Validators.min(0)]],
      cookTime: [15, [Validators.required, Validators.min(0)]],
      servings: [2, [Validators.required, Validators.min(1)]],
      description: ['', Validators.required],
      imageUrl: [''],
      artworkKey: ['bowl' as CulinaryArtworkKey, Validators.required],
      themeKey: ['terracotta' as ThemeOptionKey, Validators.required],
      ingredients: this.fb.array([this.fb.control('', Validators.required)]),
      instructions: this.fb.array([this.fb.control('', Validators.required)]),
    });

    effect(() => {
      const lang = this.currentLang();
      try {
        localStorage.setItem(STORAGE_LANG_KEY, lang);
        document.documentElement.lang = lang;
      } catch {}
    });

    effect(() => {
      try {
        localStorage.setItem(STORAGE_RECIPES_KEY, JSON.stringify(this.recipes()));
      } catch {}
    });

    effect(() => {
      try {
        localStorage.setItem(STORAGE_FAVORITES_KEY, JSON.stringify(this.favoriteIds()));
      } catch {}
    });
  }

  get ingredientsArray(): FormArray {
    return this.recipeForm.get('ingredients') as FormArray;
  }

  get instructionsArray(): FormArray {
    return this.recipeForm.get('instructions') as FormArray;
  }

  toggleLangMenu(): void {
    this.langMenuOpen.update((v) => !v);
  }

  setLanguage({ code }: LanguageOption): void {
    this.currentLang.set(code);
    this.langMenuOpen.set(false);
  }

  extractRecipeSummary({ prepTime, cookTime, servings }: Recipe) {
    return { prepTime, cookTime, servings };
  }

  getRecipeText(recipe: Recipe): LocalizedRecipeFields {
    const lang = this.currentLang();
    const { title, description, ingredients, instructions } = recipe;
    const base: LocalizedRecipeFields = { title, description, ingredients, instructions };
    if (lang === 'en') return base;
    return mergeRecipeTranslations(base, RECIPE_TRANSLATIONS[recipe.id]?.[lang]);
  }

  toggleFavoritesOnly(): void {
    this.showFavoritesOnly.update((v) => !v);
  }

  isFavorite(id: string): boolean {
    return this.favoriteIds().includes(id);
  }

  toggleFavorite(id: string): void {
    this.favoriteIds.update((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]));
  }

  removeFavoriteIds(...idsToRemove: string[]): void {
    const removeSet = new Set(idsToRemove);
    this.favoriteIds.update((ids) => ids.filter((id) => !removeSet.has(id)));
  }

  resetAllFilters(): void {
    this.selectedCategory.set('All');
    this.searchQuery.set('');
    this.showFavoritesOnly.set(false);
    this.langMenuOpen.set(false);
  }

  addIngredient(): void {
    this.ingredientsArray.push(this.fb.control('', Validators.required));
  }

  addInstruction(): void {
    this.instructionsArray.push(this.fb.control('', Validators.required));
  }

  openCreateModal(): void {
    this.editingRecipeId.set(null);
    this.formSubmitAttempted.set(false);
    this.ingredientsArray.clear();
    this.instructionsArray.clear();
    this.addIngredient();
    this.addInstruction();
    this.recipeForm.reset({
      title: '',
      category: 'Lunch',
      prepTime: 10,
      cookTime: 15,
      servings: 2,
      description: '',
      imageUrl: '',
      artworkKey: 'bowl',
      themeKey: 'terracotta',
    });
    this.formModalOpen.set(true);
  }

  openEditModal(recipe: Recipe): void {
    this.selectedRecipe.set(null);
    this.editingRecipeId.set(recipe.id);
    this.formSubmitAttempted.set(false);
    this.ingredientsArray.clear();
    this.instructionsArray.clear();
    recipe.ingredients.forEach((i) => this.ingredientsArray.push(this.fb.control(i, Validators.required)));
    recipe.instructions.forEach((s) => this.instructionsArray.push(this.fb.control(s, Validators.required)));
    const {
      title,
      category,
      prepTime,
      cookTime,
      servings,
      description,
      imageUrl = '',
      artworkKey,
      themeKey,
    } = recipe;
    this.recipeForm.patchValue({
      title,
      category,
      prepTime,
      cookTime,
      servings,
      description,
      imageUrl,
      artworkKey,
      themeKey,
    });
    this.formModalOpen.set(true);
  }

  closeFormModal(): void {
    this.formModalOpen.set(false);
    this.editingRecipeId.set(null);
    this.formSubmitAttempted.set(false);
  }

  saveRecipe(): void {
    this.formSubmitAttempted.set(true);
    if (this.recipeForm.invalid) {
      this.recipeForm.markAllAsTouched();
      return;
    }

    const {
      title,
      category,
      prepTime,
      cookTime,
      servings,
      description,
      imageUrl,
      artworkKey,
      themeKey,
      ingredients: rawIngredients,
      instructions: rawInstructions,
    } = this.recipeForm.getRawValue();

    const { key: resolvedThemeKey, value: themeGradient } =
      THEME_OPTIONS.find((t) => t.key === themeKey) ?? THEME_OPTIONS[0];
    const ingredients = (rawIngredients as string[]).map((s) => s.trim()).filter(Boolean);
    const instructions = (rawInstructions as string[]).map((s) => s.trim()).filter(Boolean);

    const editingId = this.editingRecipeId();
    if (editingId) {
      this.recipes.update((list) =>
        list.map((r) =>
          r.id === editingId
            ? {
                ...r,
                title: title.trim(),
                category,
                prepTime: Number(prepTime),
                cookTime: Number(cookTime),
                servings: Number(servings),
                description: description.trim(),
                imageUrl: imageUrl?.trim() || undefined,
                artworkKey,
                themeKey: resolvedThemeKey,
                themeGradient,
                ingredients,
                instructions,
              }
            : r
        )
      );
    } else {
      const created: Recipe = {
        id: `custom-${Date.now()}`,
        title: title.trim(),
        category,
        prepTime: Number(prepTime),
        cookTime: Number(cookTime),
        servings: Number(servings),
        description: description.trim(),
        imageUrl: imageUrl?.trim() || undefined,
        artworkKey,
        themeKey: resolvedThemeKey,
        themeGradient,
        ingredients,
        instructions,
        isCustom: true,
        createdAt: Date.now(),
      };
      this.recipes.update((list) => [created, ...list]);
    }

    this.closeFormModal();
    this.showToast(this.t().savedToast);
  }

  deleteRecipe(id: string): void {
    this.recipes.update((list) => list.filter((r) => r.id !== id));
    this.removeFavoriteIds(id);
    this.selectedRecipe.set(null);
    this.showToast(this.t().deletedToast);
  }

  private showToast(msg: string): void {
    this.toastMessage.set(msg);
    setTimeout(() => {
      if (this.toastMessage() === msg) {
        this.toastMessage.set(null);
      }
    }, 2400);
  }

<<<<<<< HEAD
  private loadLanguage(): Language {
    try {
      const saved = localStorage.getItem(STORAGE_LANG_KEY) as Language | null;
      if (saved && LANGUAGES.some(({ code }) => code === saved)) return saved;
    } catch {}
    return 'en';
  }

  private loadRecipes(): Recipe[] {
    try {
      const raw = localStorage.getItem(STORAGE_RECIPES_KEY);
      if (raw) {
        const [first, ...rest] = JSON.parse(raw) as Recipe[];
        if (first) return [first, ...rest];
      }
    } catch {}
    return INITIAL_RECIPES;
  }

  private loadFavorites(): string[] {
    try {
      const raw = localStorage.getItem(STORAGE_FAVORITES_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as unknown;
        if (Array.isArray(parsed)) return [...parsed];
      }
    } catch {}
    return [];
  }
}
=======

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



>>>>>>> 5a228204f48d56c74f61b86ca0d18a94f0702e68
