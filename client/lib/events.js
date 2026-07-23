import { EventEmitter } from 'events';

// In Next.js hot-reloading dev environment, global variables persist across module reloads.
// This prevents multiple event emitters or lost references.
const globalForEvents = global;

export const productEmitter = globalForEvents.productEmitter || new EventEmitter();

if (process.env.NODE_ENV !== 'production') {
  globalForEvents.productEmitter = productEmitter;
}
