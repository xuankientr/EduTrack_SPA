const Stream = {
  events: [],
  stats: {},

  emit(type, payload) {
    console.log('[STREAM]', type, payload);
    this.events.push({ type, payload, time: Date.now() });
    this.stats[type] = (this.stats[type] || 0) + 1;
  },

  getStats() {
    return this.stats;
  },
};

setInterval(() => {
  console.log('[ANALYTICS]', Stream.getStats());
}, 10000);
