const FILES = {
  "access-control.html": "fc4fad903134e69dc2a77e3c41d2e4968ac0897756bd675c71d182ac4ad18963",
  "api-validation.html": "97b1357c7a8a5c53410c33901df4ad4860e62a94cf4e3d48191fbbcf0c40183e",
  "app-store-gallery/gallery.css": "f938e61a0e0981e2ec585060b5c701475581344624bfe8783fbd03588be40332",
  "app-store-gallery/mockup-01.webp": "d0d5fccea2f6a90810c4c1f3f1715cee3b6c3cae79d0e9c2e165860d8eef5f0e",
  "app-store-gallery/mockup-02.webp": "c06104279694ead4be310ecbec3d88131bfbab5f3004344f5c80842802d8eebf",
  "app-store-gallery/mockup-03.webp": "eb3a009740f3e50703300ea4c447ec48b89faf4711fe5bb62cb70a383f494cc2",
  "app-store-gallery/mockup-04.webp": "8b450298a83b2d3023ff39c8f1808b4591baad4250f9ebfce41b9ef4a1411852",
  "app-store-gallery/mockup-05.webp": "aa21723c57819c369465ae7f6e2f2eea4c141cf907dc3ce90d7db0af1064e66b",
  "app-store-gallery/mockup-06.webp": "d57647dcf8cb2c14371bdcd9ff93ba6e9cd9dd01d5b7bd98b3a4184e6cc19c0c",
  "app-store-gallery/mockup-07.webp": "230ae0e26eb0ae38993a6ac7982276fc9807a407189bfc0c1f234961091fab09",
  "app-store-gallery/mockup-08.webp": "e212091190d68f2864373b6ee5de806cff4cd0397a41af9450754475b2f18aba",
  "app-store-gallery/mockup-09.webp": "0431cf2d3ca4bb636ef5e4660d4f6d8be32c983e2e86047fc4adab28e56e0b17",
  "app-store.html": "4be7c1ed8e9be24294fc6ae972ff61207b8c80edb85095703999fc228c87a144",
  "assets/access-control-0.css": "16db1caf1439bc8816aa59ac8d98838fbfc2c9d8ca954186ab1b25d1b4ca50b5",
  "assets/access-control-0.js": "ae2047f069beeebf432bb43277d5ebab09d33ab6ae3e2759233b766aa4afc975",
  "assets/antistress-trade-icon.webp": "518ee1c5b6bfd4ec13d5a4d241f0546819e11eabab60fc5ffd31901bb0827a8a",
  "assets/api-validation-0.css": "f0fb07c67334f8df51cc63dfaf4ab739454388c908a8852ce799d67507914fb8",
  "assets/api-validation-0.js": "78e04e047c704db7659d870d35d5dd12c2eefff2720900a814cc20b138a64b8b",
  "assets/articles.css": "4f2dab2c1cdecba70796b12bafede90fc4cdc8b587d604b79d68241b9af75eda",
  "assets/audit-background.webp": "070f9796677324c47f5484295c00a53f45c68b6787d461fa6579c5361e074feb",
  "assets/csrf.js": "89db23bfb9c9d0359193f05f0d4ea5398729f98e95e07285c16b8e328235797f",
  "assets/extra-labs.css": "b81c5513f0b56aeac6bf8088367959f64dd3fc115c8afc870b3c8d888233c65e",
  "assets/ga.css": "88076c562cb0db260a935432ffe4f272c426c2e17ccdec46be775836aa682524",
  "assets/ga.js": "e8d2cd846d69c93a20e51a01fc7be947b9a9898ff00da7284bf156fab22bff3c",
  "assets/index-0.css": "4d039c016625e832d17409d08b104b65386b84d5f4f65932c066322864898b63",
  "assets/index-0.js": "d25f2edc074a2994555f4995ebab2a73800dbb3a6e2ac0b2c54acf5ea70938e0",
  "assets/language.js": "f3586b7ec4be2feed3c5d8d2b16d7849e060f0cb7150b60636ac68785568cf73",
  "assets/offline.css": "a9fd6980cad714b72eaf56fbf3d42f586058e0984fcefd7f07adcf21296f4289",
  "assets/offline.js": "c4e292cb746a7870702f366de89afb679f920e110a39016e58c0d385e9aebb08",
  "assets/path-traversal.js": "818c295ffcef1ea8c6630c7de7d9e5da5d3b189a294b08d1543350ce39a79645",
  "assets/rate-limiting.js": "568eec9bd0a57fe9b5cfb1261ad0dd0b9359656750bdde0e91b005310e1b7c3f",
  "assets/security-audit.css": "9e9c027a1be78621123ced87689e150502aa35775f4f24c9100a291e96881af5",
  "assets/sql-injection-0.css": "974226db59af4c12f642f9e1af0aa284b04344530d3cd35be1e53a6efb859eeb",
  "assets/sql-injection-0.js": "b28c5e11f407148a5fa682fd4d10370560ab99d3b5e472881782aa9284aee191",
  "assets/xss-0.css": "6bfa38f23290d1455c1fa34af2675e913668be98465cfbe4e29ee531a3c528b6",
  "assets/xss-0.js": "8969967318435bd3da88f9a738cd21c94897736c1558748c3e96b12eecc90e0d",
  "banner.png": "c9dc109cdedb7aa7438199bb3295b41579cb346630a9ecebb892cc38daef513e",
  "csrf.html": "ac2701809e5298acad9a84ec6916d39176b901f91eaa02f744a8171a8928bab5",
  "favicon.png": "b8ce71bb1141a5595f0b56c4a23ab01c7b99e4261c9871dee035796fcd57a5d9",
  "index-backup.html": "bc90d96cf881857b35f8314c0946a13f6402ee65d9a2ff951c83929c4f1ddcc3",
  "index.html": "c5b30d72b2b45fa6faed028667a94ebf6cb1fdb1912fbde95ac7368e285fb7ef",
  "path-traversal.html": "66868b28fdf610f8589ecd3e713c253eb992995f42f7e6b75a2c246adf8815a8",
  "rate-limiting.html": "b27a46be37417f01685e65352725b43399328652409982e6f78d82f41e5c6317",
  "security-audit.html": "bb03931d5334c4eba4f3bb15e5d1d32289af2c2f6a85eeab3d6b859de9f187af",
  "sql-injection.html": "552f6912b34993edc6ea49780935ca769b525c614d88f012ae3927c464e77862",
  "xss.html": "8ddee9206fcaea9ba3399b1527702570405e8c109125258526dcd383a2070dfa"
};
const BASE = new URL('./', self.location.href);
const PREFIX = 'iwsl-offline-' + BASE.pathname + '-';
const CACHE = PREFIX + 'a72009cfba740333';
self.addEventListener('install', event => event.waitUntil((async () => {
 const cache = await caches.open(CACHE);
 try {
  for (const [path, hash] of Object.entries(FILES)) {
   const response = await fetch(new URL(path, BASE), {cache:'no-store',credentials:'omit',redirect:'error'});
   if (!response.ok) throw new Error('Offline asset unavailable: '+path);
   const digest = await crypto.subtle.digest('SHA-256',await response.clone().arrayBuffer());
   const actual=Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,'0')).join('');
   if (actual!==hash) throw new Error('Offline asset version mismatch: '+path);
   await cache.put(new URL(path,BASE).href,response);
  }
 } catch(error) {await caches.delete(CACHE);throw error;}
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(PREFIX)&&key!==CACHE)await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener('message',event=>{if(event.data?.type==='ACTIVATE_UPDATE')event.waitUntil(self.skipWaiting());});
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url);
 if(event.request.method!=='GET'||url.origin!==BASE.origin||!url.pathname.startsWith(BASE.pathname))return;
 let path=url.pathname.slice(BASE.pathname.length);if(path==='')path='index.html';
 if(!Object.hasOwn(FILES,path))return;
 event.respondWith((async()=>{
  const saved=await (await caches.open(CACHE)).match(new URL(path,BASE).href);
  if(saved)return saved;
  return fetch(event.request);
 })());
});
