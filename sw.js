// sw.js（jolil.jp の一番上）：12-26 に MEMoL は /record/ へ引っ越した。
//   以前ホーム画面に置いた人のスマホに残る古い見張り番を、静かに引退させる（看板は電波なしで開く必要がない）
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(ks => Promise.all(ks.filter(k => /^memol-v0\.[0-9]\./.test(k)).map(k => caches.delete(k))))
      .then(() => self.registration.unregister())
  );
});
