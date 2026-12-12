import type { Article, Course, Product } from '../types'

const photos = {
  cream: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=1000&q=85',
  oils: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=1000&q=85',
  botanicals: 'https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=1000&q=85',
  jars: 'https://images.unsplash.com/photo-1601612628452-9e99ced43524?auto=format&fit=crop&w=1000&q=85',
  leaves: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1000&q=85',
  ingredients: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=1000&q=85',
}

const coursePhotos = {
  foundations: '/images/ingredient-collection.png',
  faceCream: '/images/cream-jars.png',
  soapmaking: '/images/oil-bottles.png',
  haircare: '/images/spray-products.png',
  lipBalm: '/images/cream-jars.png',
  ingredientLiteracy: '/images/dropper-products.png',
  hygiene: '/images/spray-products.png',
  bodyButter: '/images/cream-jars.png',
  advancedFormulation: '/images/dropper-products.png',
  cleansing: '/images/flower-hydrosol.png',
}

const productPhotos = {
  oils: '/images/body-oil.png',
  creams: '/images/cream-jars.png',
  hydrosol: '/images/flower-hydrosol.png',
  droppers: '/images/dropper-products.png',
  jars: '/images/cream-jars.png',
  labels: '/images/spray-products.png',
  tools: '/images/ingredient-collection.png',
  ingredients: '/images/ingredient-collection.png',
  cocoaButter: '/images/cream-jars.png',
  starterKit: '/images/ingredient-collection.png',
  creamKit: '/images/cream-jars.png',
  supplement: photos.leaves,
}

export const courses: Course[] = [
  {
    id: 'natural-skincare-foundations', title: 'Natural Skincare Foundations', description: 'Build your formulation confidence with a thoughtful introduction to skin, ingredients and safe making.', level: 'Beginner', duration: '3.5 hours', price: 89, image: coursePhotos.foundations, category: 'Foundations',
    learn: ['Understand skin types and cosmetic formats', 'Choose ingredients for a clear purpose', 'Create a simple, balanced skincare routine'],
    ingredients: ['Carrier oils and botanical hydrosols', 'Digital scale and heat-safe glassware', 'Notebook and sanitising supplies'],
    lessons: ['Welcome to formulation', 'Skin and cosmetic basics', 'Ingredient families', 'Building your first routine'], instructor: 'Amara N., Formulation Educator',
  },
  {
    id: 'botanical-face-cream', title: 'Botanical Face Cream', description: 'Learn the structure behind a stable, elegant emulsion and make a moisturising cream from scratch.', level: 'Intermediate', duration: '4 hours', price: 119, image: coursePhotos.faceCream, category: 'Formulation',
    learn: ['Read an oil-in-water formula', 'Balance the water and oil phases', 'Understand preservation and pH checks'],
    ingredients: ['Distilled water or hydrosol', 'Plant oils and emulsifying wax', 'Broad-spectrum cosmetic preservative'],
    lessons: ['Emulsion essentials', 'Ingredient selection', 'Guided cream formulation', 'Testing, pH and troubleshooting'], instructor: 'Amara N., Formulation Educator',
  },
  {
    id: 'natural-soapmaking', title: 'Artisan Cold Process Soap', description: 'A practical introduction to oils, lye safety and beautifully balanced handmade soap.', level: 'Intermediate', duration: '5 hours', price: 139, image: coursePhotos.soapmaking, category: 'Body Care',
    learn: ['Plan a balanced soap recipe', 'Work safely with sodium hydroxide', 'Understand cure time and quality checks'],
    ingredients: ['Selected soapmaking oils', 'Sodium hydroxide and distilled water', 'Immersion blender and safety equipment'],
    lessons: ['Soap chemistry', 'Workspace and PPE', 'Calculating a recipe', 'Pouring, curing and evaluation'], instructor: 'Leila R., Soapmaking Specialist',
  },
  {
    id: 'natural-haircare', title: 'Botanical Haircare Essentials', description: 'Explore scalp care, botanical oils and the foundations of a considered haircare range.', level: 'Beginner', duration: '2.5 hours', price: 75, image: coursePhotos.haircare, category: 'Hair Care',
    learn: ['Identify common haircare product formats', 'Select oils and botanicals thoughtfully', 'Create a simple pre-wash oil blend'],
    ingredients: ['Jojoba and castor oils', 'Dried botanicals and glass bottles', 'Labels and a precision scale'],
    lessons: ['Hair and scalp overview', 'Botanical ingredient guide', 'Oil blend workshop', 'Storage and use'], instructor: 'Leila R., Soapmaking Specialist',
  },
  {
    id: 'natural-lip-balm', title: 'Nourishing Lip Balm Lab', description: 'Make a smooth, pocket-sized balm while learning the role of waxes, butters and oils.', level: 'Beginner', duration: '90 minutes', price: 39, image: coursePhotos.lipBalm, category: 'Body Care',
    learn: ['Balance wax, butter and liquid oil', 'Adjust texture with small test batches', 'Fill and label tins neatly'],
    ingredients: ['Beeswax or plant wax', 'Cocoa butter and a carrier oil', 'Balm tubes or small tins'], lessons: ['Formulation ratios', 'Melting and filling', 'Texture adjustments', 'Packaging and care'], instructor: 'Amara N., Formulation Educator',
  },
  {
    id: 'ingredient-literacy', title: 'Ingredient Literacy: Oils & Butters', description: 'Decode ingredient functions and make better-informed choices for your next formulation.', level: 'Beginner', duration: '2 hours', price: 49, image: coursePhotos.ingredientLiteracy, category: 'Ingredients',
    learn: ['Compare carrier oils by relevant properties', 'Understand oxidation and storage', 'Match ingredients to a formulation goal'],
    ingredients: ['A selection of carrier oils and butters', 'Ingredient labels or INCI lists', 'Observation worksheet'], lessons: ['Ingredient naming', 'Oils and fatty acids', 'Butters and waxes', 'Sourcing and storage'], instructor: 'Amara N., Formulation Educator',
  },
  {
    id: 'preservation-and-hygiene', title: 'Preservation & Hygiene Essentials', description: 'A safety-first guide to clean production, water-containing products and preservation principles.', level: 'Intermediate', duration: '3 hours', price: 79, image: coursePhotos.hygiene, category: 'Safety',
    learn: ['Distinguish anhydrous and water-based products', 'Build a hygienic workspace routine', 'Understand why preservation testing matters'],
    ingredients: ['Sanitising supplies', 'pH strips or calibrated meter', 'Example product labels'], lessons: ['Microbial risk basics', 'Hygienic workflow', 'Preservative selection overview', 'Testing and documentation'], instructor: 'Amara N., Formulation Educator',
  },
  {
    id: 'natural-body-butter', title: 'Whipped Botanical Body Butter', description: 'Create a silky anhydrous body butter and explore texture, aeration and oxidative stability.', level: 'Beginner', duration: '2 hours', price: 55, image: coursePhotos.bodyButter, category: 'Body Care',
    learn: ['Choose a complementary blend of butters', 'Whip and fill a consistent texture', 'Reduce rancidity risks through good practice'],
    ingredients: ['Shea and cocoa butter', 'Stable carrier oils', 'Sanitised bowls and jars'], lessons: ['Butters in formulation', 'Melting and cooling', 'Whipping technique', 'Packaging and storage'], instructor: 'Leila R., Soapmaking Specialist',
  },
  {
    id: 'advanced-formulation', title: 'Advanced Emulsion Studio', description: 'Refine emulsifier selection, sensory design and structured batch records for leave-on products.', level: 'Advanced', duration: '6 hours', price: 189, image: coursePhotos.advancedFormulation, category: 'Formulation',
    learn: ['Compare emulsifier systems', 'Design for a target skin feel', 'Document repeatable pilot batches'],
    ingredients: ['Several cosmetic emulsifiers', 'Oils, humectants and distilled water', 'Precision scale and pH meter'], lessons: ['Emulsifier systems', 'Sensory design', 'Batch calculations', 'Stability considerations'], instructor: 'Amara N., Formulation Educator',
  },
  {
    id: 'botanical-cleansing', title: 'Gentle Botanical Cleansing', description: 'Explore cleansing formats and learn to create a gentle oil cleanser and botanical cleansing powder.', level: 'Intermediate', duration: '3 hours', price: 69, image: coursePhotos.cleansing, category: 'Skincare',
    learn: ['Compare cleansing product formats', 'Select suitable oils and clays', 'Create two small-batch prototypes'],
    ingredients: ['Carrier oils and cosmetic-grade clay', 'Suitable emulsifier for rinse-off use', 'Clean jars and mixing tools'], lessons: ['Cleansing concepts', 'Oil cleanser workshop', 'Powder cleanser workshop', 'Use and storage'], instructor: 'Leila R., Soapmaking Specialist',
  },
]

export const products: Product[] = [
  { id: 'argan-oil', name: 'Organic Argan Oil', description: 'Golden, cold-pressed oil for learning and small-batch formulation.', price: 18, category: 'Natural oils', image: productPhotos.oils, available: true, tag: 'Bestseller' },
  { id: 'shea-butter', name: 'Raw Shea Butter', description: 'Unrefined butter with a creamy texture for body care experiments.', price: 14, category: 'Butters & waxes', image: productPhotos.creams, available: true },
  { id: 'rose-hydrosol', name: 'Rose Hydrosol', description: 'A versatile aromatic water for formulation demonstrations.', price: 12, category: 'Cosmetic ingredients', image: productPhotos.hydrosol, available: true },
  { id: 'lavender-oil', name: 'Lavender Essential Oil', description: 'A carefully sourced aromatic ingredient for learning purposes.', price: 16, category: 'Essential oils', image: productPhotos.droppers, available: true },
  { id: 'amber-jars', name: 'Amber Glass Jars · Set of 6', description: 'Reusable amber jars for samples, balms and small batches.', price: 11, category: 'Bottles & containers', image: productPhotos.jars, available: true },
  { id: 'label-kit', name: 'Cosmetic Label Starter Set', description: 'Water-resistant labels for keeping sample batches organised.', price: 8, category: 'Packaging materials', image: productPhotos.labels, available: true },
  { id: 'digital-scale', name: 'Precision Digital Scale', description: 'A compact 0.01 g scale for accurate small-batch work.', price: 29, category: 'Tools & equipment', image: productPhotos.tools, available: true },
  { id: 'clay-ghassoul', name: 'Ghassoul Clay', description: 'Cosmetic-grade mineral clay for rinse-off formulation projects.', price: 10, category: 'Cosmetic ingredients', image: productPhotos.ingredients, available: true },
  { id: 'cocoa-butter', name: 'Cocoa Butter Wafers', description: 'Easy-to-weigh wafers for balms, bars and body care.', price: 13, category: 'Butters & waxes', image: productPhotos.cocoaButter, available: true },
  { id: 'starter-kit', name: 'First Formulation Kit', description: 'A guided selection of tools and ingredients for your first lab session.', price: 48, category: 'Cosmetics Making Kits', image: productPhotos.starterKit, available: true, tag: 'Lesson kit' },
  { id: 'cream-kit', name: 'Botanical Cream Making Kit', description: 'A learning kit with core materials for the botanical face cream lesson.', price: 64, category: 'Cosmetics Making Kits', image: productPhotos.creamKit, available: true, tag: 'Pairs with a course' },
  { id: 'vitamin-caps', name: 'Plant-Based Supplement Sample', description: 'Example listing only. Product claims and regulatory details require review.', price: 22, category: 'Supplements', image: productPhotos.supplement, available: false, tag: 'Example listing' },
]

const articleSeeds: Omit<Article, 'body'>[] = [
  { id: 'simple-face-cream', title: 'How to Make a Simple Natural Face Cream', author: 'Academy Editorial', date: 'May 18, 2025', category: 'Natural Cosmetics Recipes', image: photos.cream, excerpt: 'A beginner-friendly look at emulsions, ingredient roles and the safety steps behind a water-based cream.' },
  { id: 'understanding-argan-oil', title: 'Understanding Argan Oil', author: 'Amara N.', date: 'May 08, 2025', category: 'Natural Oils and Their Uses', image: photos.oils, excerpt: 'Explore the properties, sourcing and formulation considerations of this well-known carrier oil.' },
  { id: 'ghassoul-clay', title: 'What Is Ghassoul Clay?', author: 'Leila R.', date: 'Apr 27, 2025', category: 'Understanding Cosmetic Ingredients', image: photos.botanicals, excerpt: 'A clear introduction to this mineral-rich clay and how cosmetic makers use it in rinse-off products.' },
  { id: 'preservatives', title: 'The Role of Preservatives in Cosmetics', author: 'Academy Editorial', date: 'Apr 16, 2025', category: 'Hygiene and Product Preservation', image: photos.ingredients, excerpt: 'Why water-containing products need a considered preservation strategy and appropriate testing.' },
  { id: 'cosmetic-hygiene', title: 'How to Maintain Hygiene When Making Cosmetics', author: 'Amara N.', date: 'Apr 04, 2025', category: 'Tutorials and Practical Guides', image: photos.jars, excerpt: 'Practical habits for a tidy workspace, clean tools and consistent small-batch records.' },
  { id: 'cosmetic-ph', title: 'Understanding Cosmetic pH', author: 'Academy Editorial', date: 'Mar 22, 2025', category: 'Cosmetic Formulation Education', image: photos.leaves, excerpt: 'Learn what pH means in cosmetic formulation and why measurement methods matter.' },
  { id: 'natural-synthetic', title: 'Natural vs Synthetic Ingredients: Understanding the Differences', author: 'Leila R.', date: 'Mar 09, 2025', category: 'Natural Beauty Tips', image: photos.oils, excerpt: 'A balanced look at ingredient origin, function, safety assessment and the limits of labels.' },
]

export const articles: Article[] = articleSeeds.map((article) => ({
  ...article,
  body: [
    article.excerpt,
    'Good formulation starts with understanding what each ingredient contributes and how the finished product will be made, packaged and used. “Natural” is not a guarantee of safety: every ingredient can have limits, sensitivities or handling requirements.',
    'Use cosmetic-grade materials from reliable suppliers, follow the supplier documentation, work hygienically and keep a clear record of every batch. Water-containing products need an appropriate broad-spectrum preservation system and suitable testing; home-made products should not be assumed safe for sale or long-term storage.',
  ],
}))

export const partners = [
  { name: 'Verdant Botanicals', kind: 'Ingredient supplier', description: 'Example partner profile for a botanical raw material supplier.', url: 'https://example.com' },
  { name: 'Form & Vessel Co.', kind: 'Packaging supplier', description: 'Example partner profile for thoughtful jars and bottles.', url: 'https://example.com' },
  { name: 'The Practical Lab', kind: 'Professional educator', description: 'Example partner profile for collaborative learning events.', url: 'https://example.com' },
]

export const categories = ['All', ...Array.from(new Set(products.map((product) => product.category)))]
export const blogCategories = ['All', ...Array.from(new Set(articles.map((article) => article.category)))]
export const imageSet = photos
