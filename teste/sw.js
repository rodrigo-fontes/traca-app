// Traça · service worker: guarda os arquivos do app para abrir sem internet.
// Os dados vêm da API (outro endereço) e não passam por aqui: o app guarda o último estado no aparelho.
const CACHE = 'traca-teste-v40';
const ARQUIVOS = ['./', 'index.html', 'manifest.webmanifest', 'icone-192.png', 'icone-512.png', 'icone-180.png', 'kalam-700.woff2'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ARQUIVOS)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => /^traca-teste-v\d+$/.test(k) && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
const lento = (ms) => new Promise((_, nao) => setTimeout(() => nao(new Error('lento')), ms));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;     // API e fontes: direto da rede
  const escopo = new URL(self.registration.scope).pathname;
  if (!u.pathname.startsWith(escopo) || (u.pathname.includes('/teste/') && !escopo.includes('/teste/'))) return;   // a versão de teste tem o próprio service worker
  // A consulta de versão muda a URL a cada tentativa e deve ir direto à rede (PR #10 do QA).
  if (u.pathname === escopo + 'sw.js' && u.searchParams.has('c')) return;
  if (e.request.mode === 'navigate') {
    // Abrir o app: rede (até 4 s), senão a cópia guardada. Nunca devolve uma resposta redirecionada
    // (o Safari do iPhone mostra tela branca nesse caso).
    e.respondWith((async () => {
      const c = await caches.open(CACHE);
      try {
        const r = await Promise.race([fetch(e.request), lento(4000)]);
        if (r.redirected) return Response.redirect(r.url, 302);
        if (r.ok) c.put('index.html', r.clone());
        return r;
      } catch (x) {
        return (await c.match('index.html')) || (await c.match('./')) || fetch(e.request);
      }
    })());
    return;
  }
  e.respondWith(fetch(e.request).then((r) => {                                 // rede primeiro (versão nova), cache se offline
    if (r.ok && !r.redirected) { const copia = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copia)); }
    return r;
  }).catch(() => caches.match(e.request)));
});
