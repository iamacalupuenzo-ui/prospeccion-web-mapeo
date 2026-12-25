import sharp from 'sharp';
const [,, dir] = process.argv;
const L = [['hero-escritorio',2880,82],['hero-movil',1620,80],['proyecto-hospital',2880,82],['proyecto-metro',1600,82]];
for (const [n,w,q] of L) { const r = await sharp(`${dir}/${n}.png`).resize({width:w}).webp({quality:q,effort:5}).toFile(`src/assets/img/${n}.webp`); console.log(n, r.width+'x'+r.height, Math.round(r.size/1024)+' KB'); }
await sharp(`${dir}/og-cosapi.png`).jpeg({quality:86,mozjpeg:true}).toFile('public/og-cosapi.jpg'); console.log('og listo');
