import { NextResponse } from 'next/server';
import { getProducts, saveProducts } from '@/lib/db-server';
import { productEmitter } from '@/lib/events';
import { isAdmin } from '@/lib/auth-server';

export async function GET(request, { params }) {
  try {
    const { id } = await params;
    const products = await getProducts();
    const product = products.find(p => p.id === id);

    if (!product) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    return NextResponse.json(product);
  } catch (error) {
    console.error('Error fetching product:', error);
    return NextResponse.json({ error: 'Failed to fetch product' }, { status: 500 });
  }
}

export async function PUT(request, { params }) {
  try {
    if (!(await isAdmin())) {
      return NextResponse.json({ error: 'Unauthorized. Admin access required' }, { status: 401 });
    }

    const { id } = await params;
    const products = await getProducts();
    const index = products.findIndex(p => p.id === id);

    if (index === -1) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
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
        specs: formData.get('specs') ? JSON.parse(formData.get('specs')) : undefined
      };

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
          imageUrls.push(file);
        }
      }
    } else {
      const body = await request.json();
      productData = body;
      imageUrls = body.images || products[index].images || [];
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

    // Update product
    const updatedProduct = {
      ...products[index],
      category: category || products[index].category,
      brand: brand || products[index].brand,
      title: title || products[index].title,
      description: description !== undefined ? description : products[index].description,
      stars: stars !== undefined ? parseInt(stars) : products[index].stars,
      price: price ? (price.startsWith('$') ? price : `$${price}`) : products[index].price,
      oldPrice: oldPrice === '' ? null : (oldPrice ? (oldPrice.startsWith('$') ? oldPrice : `$${oldPrice}`) : products[index].oldPrice),
      tag: tag === '' ? null : (tag !== undefined ? tag : products[index].tag),
      svgType: svgType || products[index].svgType,
      color: color || products[index].color,
      specs: Array.isArray(specs) ? specs : products[index].specs,
      images: imageUrls
    };

    products[index] = updatedProduct;
    await saveProducts(products);

    // Broadcast the update to SSE clients
    productEmitter.emit('change', products);

    return NextResponse.json(updatedProduct);
  } catch (error) {
    console.error('Error updating product:', error);
    return NextResponse.json({ error: 'Failed to update product' }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    if (!(await isAdmin())) {
      return NextResponse.json({ error: 'Unauthorized. Admin access required' }, { status: 401 });
    }

    const { id } = await params;
    const products = await getProducts();
    const filteredProducts = products.filter(p => p.id !== id);

    if (products.length === filteredProducts.length) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    await saveProducts(filteredProducts);

    // Broadcast the update to SSE clients
    productEmitter.emit('change', filteredProducts);

    return NextResponse.json({ success: true, message: 'Product deleted successfully' });
  } catch (error) {
    console.error('Error deleting product:', error);
    return NextResponse.json({ error: 'Failed to delete product' }, { status: 500 });
  }
}
