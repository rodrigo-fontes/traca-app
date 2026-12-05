// Traça · service worker: guarda os arquivos do app para abrir sem internet.
// Os dados vêm da API (outro endereço) e não passam por aqui: o app guarda o último estado no aparelho.
const CACHE = 'traca-teste-v51';
const ARQUIVOS = ['./', 'index.html', 'manifest.webmanifest', 'icone-192.png', 'icone-512.png', 'icone-180.png', 'kalam-700.woff2'];
// 'reload' e 'no-cache': pulam a cópia de 10 minutos do navegador (o GitHub Pages manda guardar), senão a versão
// nova do service worker nasceria com a página velha e o aviso de versão nova recarregaria sem mudar nada.
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ARQUIVOS.map((a) => new Request(a, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => /^traca-teste-v\d+$/.test(k) && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;     // API e fontes: direto da rede
  const escopo = new URL(self.registration.scope).pathname;
  if (!u.pathname.startsWith(escopo) || (u.pathname.includes('/teste/') && !escopo.includes('/teste/'))) return;   // a versão de teste tem o próprio service worker
  // A consulta de versão muda a URL a cada tentativa e deve ir direto à rede (PR #10 do QA).
  if (u.pathname === escopo + 'sw.js' && u.searchParams.has('c')) return;
  if (e.request.mode === 'navigate') {
    // Abrir o app (v51): a versão do site, se chegar em até 1,5 s; senão, a cópia guardada (sem esperar a internet
    // lenta), e a busca continua por trás para a próxima abertura. Sem cópia (primeira vez), vai à rede. Nunca devolve
    // uma resposta redirecionada (o Safari do iPhone mostra tela branca nesse caso).
    const atualizar = caches.open(CACHE).then((c) => fetch(new Request(e.request.url, { cache: 'no-cache', credentials: 'same-origin' })).then((r) => {
      if (r.ok && !r.redirected) return c.put('index.html', r.clone()).then(() => r);
      return r;
    }));
    e.waitUntil(atualizar.catch(() => null));                                   // termina de guardar mesmo depois de abrir
    e.respondWith((async () => {
      const c = await caches.open(CACHE);
      const guardada = (await c.match('index.html')) || (await c.match('./'));
      if (guardada) {
        const rede = atualizar.then((r) => (r && r.ok && !r.redirected ? r : null)).catch(() => null);
        const prazo = new Promise((pronto) => setTimeout(() => pronto(null), 1500));
        return (await Promise.race([rede, prazo])) || guardada;
      }
      try {
        const r = await atualizar;
        return r.redirected ? Response.redirect(r.url, 302) : r;
      } catch (x) { return fetch(e.request); }
    })());
    return;
  }
  e.respondWith(fetch(e.request).then((r) => {                                 // rede primeiro (versão nova), cache se offline
    if (r.ok && !r.redirected) { const copia = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copia)); }
    return r;
  }).catch(() => caches.match(e.request)));
});
