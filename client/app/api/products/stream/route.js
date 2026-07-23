import { productEmitter } from '@/lib/events';
import { getProducts, getSettings, getOrders } from '@/lib/db-server';
import { isAdmin } from '@/lib/auth-server';

export async function GET(request) {
  const encoder = new TextEncoder();
  const isAdminSession = await isAdmin();

  const stream = new ReadableStream({
    async start(controller) {
      // Function to send structured events
      const sendEvent = (type, payload) => {
        try {
          const message = { type, ...payload };
          const data = `data: ${JSON.stringify(message)}\n\n`;
          controller.enqueue(encoder.encode(data));
        } catch (e) {
          // Stream might be closed
        }
      };

      // Send initial load of both products, settings, and orders (if admin)
      const initialProducts = await getProducts();
      const initialSettings = await getSettings();
      const initialOrders = isAdminSession ? await getOrders() : null;

      sendEvent('initial', {
        products: initialProducts,
        settings: initialSettings,
        ...(isAdminSession ? { orders: initialOrders } : {})
      });

      // Register listeners for changes
      const onProductsChange = (updatedProducts) => {
        sendEvent('products', { products: updatedProducts });
      };

      const onSettingsChange = (updatedSettings) => {
        sendEvent('settings', { settings: updatedSettings });
      };

      const onOrdersChange = (updatedOrders) => {
        if (isAdminSession) {
          sendEvent('orders', { orders: updatedOrders });
        }
      };

      productEmitter.on('change', onProductsChange);
      productEmitter.on('settings-change', onSettingsChange);
      productEmitter.on('order-update', onOrdersChange);

      // Handle client disconnection
      request.signal.addEventListener('abort', () => {
        productEmitter.off('change', onProductsChange);
        productEmitter.off('settings-change', onSettingsChange);
        productEmitter.off('order-update', onOrdersChange);
        try {
          controller.close();
        } catch (e) {
          // Ignore close errors if already closed
        }
      });
    }
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache, no-transform',
      'Connection': 'keep-alive',
    },
  });
}
