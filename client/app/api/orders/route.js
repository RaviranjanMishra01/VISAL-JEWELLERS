import { NextResponse } from 'next/server';
import { getOrders, saveOrders } from '@/lib/db-server';
import { productEmitter } from '@/lib/events';
import { isAdmin } from '@/lib/auth-server';

export async function GET() {
  try {
    if (!(await isAdmin())) {
      return NextResponse.json({ error: 'Unauthorized. Admin access required' }, { status: 401 });
    }

    const orders = await getOrders();
    return NextResponse.json(orders);
  } catch (error) {
    console.error('Error fetching orders:', error);
    return NextResponse.json({ error: 'Failed to fetch orders' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const {
      customerName,
      customerEmail,
      customerPhone,
      address,
      city,
      zip,
      country,
      items,
      paymentMethod
    } = body;

    // Validation
    if (!customerName || !customerEmail || !customerPhone || !address || !city || !country || !items || !items.length) {
      return NextResponse.json({ error: 'Missing customer details or cart items' }, { status: 400 });
    }

    const orders = await getOrders();

    // Calculate totals
    let subtotal = 0;
    const orderItems = items.map(item => {
      const priceNum = parseFloat(item.price.replace('$', '')) || 0;
      const qty = parseInt(item.quantity) || 1;
      const itemCost = priceNum * qty;
      subtotal += itemCost;

      return {
        id: item.id,
        title: item.title,
        price: item.price,
        quantity: qty,
        metal: item.metal || 'yellow',
        size: item.size || '7',
        image: item.image || null
      };
    });

    const tax = subtotal * 0.15; // 15% estimated luxury tax
    const shipping = subtotal > 1000 ? 0 : 50; // free over $1000, else $50
    const total = subtotal + tax + shipping;

    const invoiceId = `VSL-${Math.floor(100000 + Math.random() * 900000)}`;

    const newOrder = {
      id: invoiceId,
      customerName: customerName.trim(),
      customerEmail: customerEmail.trim(),
      customerPhone: customerPhone.trim(),
      address: `${address.trim()}, ${city.trim()} - ${zip ? zip.trim() + ', ' : ''}${country.trim()}`,
      items: orderItems,
      subtotal: `$${subtotal.toFixed(2)}`,
      tax: `$${tax.toFixed(2)}`,
      shipping: `$${shipping.toFixed(2)}`,
      total: `$${total.toFixed(2)}`,
      paymentMethod: paymentMethod || 'Mock Card Payment',
      status: 'Pending',
      createdAt: new Date().toISOString()
    };

    orders.unshift(newOrder); // Add to the beginning of list
    await saveOrders(orders);

    // Broadcast the update to SSE streams
    productEmitter.emit('order-update', orders);

    return NextResponse.json({ success: true, order: newOrder }, { status: 201 });
  } catch (error) {
    console.error('Error placing order:', error);
    return NextResponse.json({ error: 'Failed to place order' }, { status: 500 });
  }
}
