import { getDb } from './mongodb';
import { products as initialProducts } from './db';

const defaultSettings = {
  email: 'salon@visal-jewellers.com',
  phone: '+44 (0) 20 7946 0885',
  address: '102 Elite Avenue, Gold Souk Road, London, United Kingdom',
  brandDesc: 'Shaping raw elegance into timeless masterworks. Since 1980, creating the benchmark in high-end gold and certified diamond designs.',
  storySubtitle: 'A Legacy of Brilliance',
  storyTitle: 'Shaping Ethereal Masterpieces Since 1980',
  storyText: 'Our story began in the heart of London, with a simple vision: to craft jewelry that doesn\'t just catch the light, but tells a story. Over four decades, Visal Jewellers has become synonymous with unmatched design accuracy and the highest standards of certification.'
};

export async function initDb() {
  try {
    const db = await getDb();
    
    // Seed products if collection is empty
    const productsCount = await db.collection('products').countDocuments();
    if (productsCount === 0) {
      console.log('Seeding initial products into MongoDB...');
      await db.collection('products').insertMany(initialProducts);
    }

    // Seed settings if collection is empty
    const settingsCount = await db.collection('settings').countDocuments();
    if (settingsCount === 0) {
      console.log('Seeding default settings into MongoDB...');
      await db.collection('settings').insertOne(defaultSettings);
    }
  } catch (e) {
    console.error('MongoDB database connection/initialization error:', e);
  }
}

export async function getProducts() {
  await initDb();
  try {
    const db = await getDb();
    return await db.collection('products').find({}, { projection: { _id: 0 } }).toArray();
  } catch (error) {
    console.error('Error reading products from MongoDB:', error);
    return initialProducts;
  }
}

export async function saveProducts(products) {
  try {
    const db = await getDb();
    await db.collection('products').deleteMany({});
    if (products.length > 0) {
      await db.collection('products').insertMany(products);
    }
  } catch (e) {
    console.error('Error writing products to MongoDB:', e);
  }
}

export async function getAdmins() {
  try {
    const db = await getDb();
    return await db.collection('admins').find({}, { projection: { _id: 0 } }).toArray();
  } catch (error) {
    console.error('Error reading admins from MongoDB:', error);
    return [];
  }
}

export async function saveAdmins(admins) {
  try {
    const db = await getDb();
    await db.collection('admins').deleteMany({});
    if (admins.length > 0) {
      await db.collection('admins').insertMany(admins);
    }
  } catch (e) {
    console.error('Error writing admins to MongoDB:', e);
  }
}

export async function getSettings() {
  await initDb();
  try {
    const db = await getDb();
    const settings = await db.collection('settings').findOne({}, { projection: { _id: 0 } });
    return settings || defaultSettings;
  } catch (error) {
    console.error('Error reading settings from MongoDB:', error);
    return defaultSettings;
  }
}

export async function saveSettings(settings) {
  try {
    const db = await getDb();
    await db.collection('settings').deleteMany({});
    await db.collection('settings').insertOne(settings);
  } catch (e) {
    console.error('Error writing settings to MongoDB:', e);
  }
}

export async function getOrders() {
  try {
    const db = await getDb();
    return await db.collection('orders').find({}, { projection: { _id: 0 } }).sort({ createdAt: -1 }).toArray();
  } catch (error) {
    console.error('Error reading orders from MongoDB:', error);
    return [];
  }
}

export async function saveOrders(orders) {
  try {
    const db = await getDb();
    await db.collection('orders').deleteMany({});
    if (orders.length > 0) {
      await db.collection('orders').insertMany(orders);
    }
  } catch (e) {
    console.error('Error writing orders to MongoDB:', e);
  }
}
