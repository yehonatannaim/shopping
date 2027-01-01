// רשת קודם, ואם אין קליטה: העותק השמור
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(
    fetch(e.request).then(res => {
      const copy = res.clone();
      if (res.ok) caches.open('shop').then(c => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match(e.request))
  );
});
