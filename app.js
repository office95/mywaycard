// Compatibility shim: if old index.html still loads app.js, forward to app_v2.js
var s = document.createElement('script');
s.src = 'app_v2.js?v=' + Date.now();
document.head.appendChild(s);
