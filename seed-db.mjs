import { drizzle } from 'drizzle-orm/mysql2';
import { branches, products } from './drizzle/schema.ts';

const db = drizzle(process.env.DATABASE_URL);

async function seedDatabase() {
  try {
    console.log('🌱 Starting database seeding...');

    // Get existing branches count
    const existingBranches = await db.select().from(branches).limit(1).catch(() => []);
    
    if (existingBranches.length === 0) {
      console.log('📍 Inserting branches...');
      await db.insert(branches).values([
        { name: 'وسط تطوان', nameAr: 'وسط تطوان', nameFr: 'Centre de Tétouan' },
        { name: 'كورنيش مارتيل', nameAr: 'كورنيش مارتيل', nameFr: 'Corniche Martil' },
        { name: 'شارع أسوان', nameAr: 'شارع أسوان', nameFr: 'Rue Assouan' },
      ]);
    }

    // Get existing products count
    const existingProducts = await db.select().from(products).limit(1).catch(() => []);
    
    if (existingProducts.length === 0) {
      console.log('🍦 Inserting products...');
      const productsData = [
        // Ice Cream
        { name: 'Vanilla', nameAr: 'فانيليا', nameFr: 'Vanille', description: 'Classic vanilla gelato', descriptionAr: 'جيلاتو فانيليا كلاسيكي', descriptionFr: 'Gelato vanille classique', category: 'iceCream', branchId: null, isExclusive: 0 },
        { name: 'Pistachio', nameAr: 'الفستق', nameFr: 'Pistache', description: 'Premium pistachio flavor', descriptionAr: 'نكهة الفستق الممتازة', descriptionFr: 'Saveur de pistache premium', category: 'iceCream', branchId: null, isExclusive: 0 },
        { name: 'Chocolate', nameAr: 'الشوكولاتة', nameFr: 'Chocolat', description: 'Rich dark chocolate', descriptionAr: 'شوكولاتة داكنة غنية', descriptionFr: 'Chocolat noir riche', category: 'iceCream', branchId: null, isExclusive: 0 },
        { name: 'Strawberry', nameAr: 'الفراولة', nameFr: 'Fraise', description: 'Fresh strawberry gelato', descriptionAr: 'جيلاتو فراولة طازة', descriptionFr: 'Gelato fraise frais', category: 'iceCream', branchId: null, isExclusive: 0 },
        // Cakes
        { name: 'Chocolate Cake', nameAr: 'كعكة الشوكولاتة', nameFr: 'Gâteau au Chocolat', description: 'Decadent chocolate cake', descriptionAr: 'كعكة شوكولاتة فاخرة', descriptionFr: 'Gâteau au chocolat décadent', category: 'cakes', branchId: null, isExclusive: 0 },
        { name: 'Cheesecake', nameAr: 'تشيز كيك', nameFr: 'Gâteau au Fromage', description: 'Creamy cheesecake', descriptionAr: 'تشيز كيك كريمي', descriptionFr: 'Gâteau au fromage crémeux', category: 'cakes', branchId: null, isExclusive: 0 },
        // Pancakes
        { name: 'Classic Pancakes', nameAr: 'بان كيك كلاسيكي', nameFr: 'Crêpes Classiques', description: 'Fluffy pancakes with syrup', descriptionAr: 'بان كيك ناعم مع شراب', descriptionFr: 'Crêpes moelleuses avec sirop', category: 'pancakes', branchId: null, isExclusive: 0 },
        { name: 'Nutella Pancakes', nameAr: 'بان كيك نوتيلا', nameFr: 'Crêpes Nutella', description: 'Pancakes with Nutella spread', descriptionAr: 'بان كيك مع نوتيلا', descriptionFr: 'Crêpes avec pâte Nutella', category: 'pancakes', branchId: null, isExclusive: 0 },
        // Frozen Drinks
        { name: 'Frozen Coffee', nameAr: 'قهوة مثلجة', nameFr: 'Café Glacé', description: 'Iced coffee drink', descriptionAr: 'مشروب قهوة مثلج', descriptionFr: 'Boisson café glacée', category: 'frozenDrinks', branchId: null, isExclusive: 0 },
        { name: 'Smoothie', nameAr: 'سموذي', nameFr: 'Smoothie', description: 'Fresh fruit smoothie', descriptionAr: 'سموذي فواكه طازة', descriptionFr: 'Smoothie aux fruits frais', category: 'frozenDrinks', branchId: null, isExclusive: 0 },
        // Coffee
        { name: 'Espresso', nameAr: 'إسبريسو', nameFr: 'Espresso', description: 'Strong espresso shot', descriptionAr: 'إسبريسو قوي', descriptionFr: 'Coup d\'espresso fort', category: 'coffee', branchId: null, isExclusive: 0 },
        { name: 'Cappuccino', nameAr: 'كابتشينو', nameFr: 'Cappuccino', description: 'Creamy cappuccino', descriptionAr: 'كابتشينو كريمي', descriptionFr: 'Cappuccino crémeux', category: 'coffee', branchId: null, isExclusive: 0 },
        // Exclusive products
        { name: 'Exclusive Mango', nameAr: 'مانجو حصري', nameFr: 'Mangue Exclusive', description: 'Exclusive mango flavor', descriptionAr: 'نكهة مانجو حصرية', descriptionFr: 'Saveur mangue exclusive', category: 'iceCream', branchId: 1, isExclusive: 1 },
        { name: 'Exclusive Saffron', nameAr: 'زعفران حصري', nameFr: 'Safran Exclusif', description: 'Exclusive saffron gelato', descriptionAr: 'جيلاتو زعفران حصري', descriptionFr: 'Gelato safran exclusif', category: 'iceCream', branchId: 2, isExclusive: 1 },
      ];

      await db.insert(products).values(productsData);
    }

    console.log('✅ Database seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
