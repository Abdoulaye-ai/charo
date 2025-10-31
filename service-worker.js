self.addEventListener('install', function(event) {
  self.skipWaiting();
});
self.addEventListener('fetch', function(event) {
  // simple : ne fait rien, mais permet à Chrome de détecter la SW
});