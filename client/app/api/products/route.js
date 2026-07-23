import { NextResponse } from 'next/server';
import { getProducts, saveProducts } from '@/lib/db-server';
import { productEmitter } from '@/lib/events';
import { isAdmin } from '@/lib/auth-server';

export async function GET() {
  try {
    const products = await getProducts();
    return NextResponse.json(products);
  } catch (error) {
    console.error('Error fetching products:', error);
    return NextResponse.json({ error: 'Failed to fetch products' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    if (!(await isAdmin())) {
      return NextResponse.json({ error: 'Unauthorized. Admin access required' }, { status: 401 });
    }

    let productData = {};
    let imageUrls = [];

    const contentType = request.headers.get('content-type') || '';
    if (contentType.includes('multipart/form-data')) {
      const formData = await request.formData();
      
      productData = {
        category: formData.get('category'),
        brand: formData.get('brand'),
        title: formData.get('title'),
        description: formData.get('description'),
        stars: formData.get('stars'),
        price: formData.get('price'),
        oldPrice: formData.get('oldPrice'),
        tag: formData.get('tag'),
        svgType: formData.get('svgType'),
        color: formData.get('color'),
        specs: formData.get('specs') ? JSON.parse(formData.get('specs')) : []
      };

      // Process uploaded images
      const images = formData.getAll('images');
      for (const file of images) {
        if (file && file.size > 0 && typeof file !== 'string') {
          const bytes = await file.arrayBuffer();
          const buffer = Buffer.from(bytes);

          const filename = `${Date.now()}-${file.name.replace(/\s+/g, '-')}`;
          const uploadDir = path.join(process.cwd(), 'public', 'uploads');
          if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir, { recursive: true });
          }
          const filePath = path.join(uploadDir, filename);
          fs.writeFileSync(filePath, buffer);
          imageUrls.push(`/uploads/${filename}`);
        } else if (typeof file === 'string' && file.trim()) {
          // Keep existing image paths if passed
          imageUrls.push(file);
        }
      }
    } else {
      const body = await request.json();
      productData = body;
      imageUrls = body.images || [];
    }

    const {
      category,
      brand,
      title,
      description,
      stars,
      price,
      oldPrice,
      tag,
      svgType,
      color,
      specs
    } = productData;

    // Validation
    if (!category || !brand || !title || !price || !svgType) {
      return NextResponse.json({ error: 'Missing required product fields' }, { status: 400 });
    }

    const products = await getProducts();

    // Generate unique ID
    const randomId = Math.random().toString(36).substr(2, 9);
    const newId = `${category.slice(0, -1) || category}-${randomId}`;

    const newProduct = {
      id: newId,
      category,
      brand,
      title,
      description: description || '',
      stars: parseInt(stars) || 5,
      price: price.startsWith('$') ? price : `$${price}`,
      oldPrice: oldPrice ? (oldPrice.startsWith('$') ? oldPrice : `$${oldPrice}`) : null,
      tag: tag || null,
      svgType,
      color: color || '#C5A059',
      specs: Array.isArray(specs) ? specs : [],
      images: imageUrls
    };

    products.push(newProduct);
    await saveProducts(products);

    // Broadcast the update to SSE clients
    productEmitter.emit('change', products);

    return NextResponse.json(newProduct, { status: 201 });
  } catch (error) {
    console.error('Error adding product:', error);
    return NextResponse.json({ error: 'Failed to add product' }, { status: 500 });
  }
}
