import { NextResponse } from 'next/server';
import { getOrders, saveOrders } from '@/lib/db-server';
import { productEmitter } from '@/lib/events';
import { isAdmin } from '@/lib/auth-server';

export async function PUT(request, { params }) {
  try {
    if (!(await isAdmin())) {
      return NextResponse.json({ error: 'Unauthorized. Admin access required' }, { status: 401 });
    }

    const { id } = await params;
    const body = await request.json();
    const { status } = body;

    const orders = await getOrders();
    const index = orders.findIndex(o => o.id === id);

    if (index === -1) {
      return NextResponse.json({ error: 'Order not found' }, { status: 404 });
    }

    if (status) {
      orders[index].status = status;
    }

    await saveOrders(orders);

    // Broadcast update
    productEmitter.emit('order-update', orders);

    return NextResponse.json(orders[index]);
  } catch (error) {
    console.error('Error updating order:', error);
    return NextResponse.json({ error: 'Failed to update order' }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    if (!(await isAdmin())) {
      return NextResponse.json({ error: 'Unauthorized. Admin access required' }, { status: 401 });
    }

    const { id } = await params;
    const orders = await getOrders();
    const filteredOrders = orders.filter(o => o.id !== id);

    if (orders.length === filteredOrders.length) {
      return NextResponse.json({ error: 'Order not found' }, { status: 404 });
    }

    await saveOrders(filteredOrders);

    // Broadcast update
    productEmitter.emit('order-update', filteredOrders);

    return NextResponse.json({ success: true, message: 'Order removed successfully' });
  } catch (error) {
    console.error('Error deleting order:', error);
    return NextResponse.json({ error: 'Failed to delete order' }, { status: 500 });
  }
}
