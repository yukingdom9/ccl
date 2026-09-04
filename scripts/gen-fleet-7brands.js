// Generates entries for Lexus, Nissan, Suzuki, Daihatsu, Mazda, Subaru, Mitsubishi.
// Lexus and Subaru: full grade x powertrain x drivetrain expansion (data cleanly available).
// Nissan, Suzuki, Daihatsu, Mazda, Mitsubishi: one representative grade per model
// (these makers' sites don't expose scrapable full grade/price tables).
const fs = require('fs');
const path = require('path');

function taxClassFor(disp, isKei, isEvKei, isEv) {
  if (isEvKei) return 'evKei';
  if (isEv) return 'ev';
  if (isKei) return 'kei';
  if (disp <= 1.0) return 'to1000';
  if (disp <= 1.5) return 'to1500';
  if (disp <= 2.0) return 'to2000';
  if (disp <= 2.5) return 'to2500';
  if (disp <= 3.0) return 'to3000';
  if (disp <= 3.5) return 'to3500';
  if (disp <= 4.0) return 'to4000';
  return 'over4000';
}
function slug(s) {
  return String(s).toLowerCase().replace(/[・"“”:]/g, '').replace(/[×]/g, 'x')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}

const PT_LABEL = { hv: 'ハイブリッド', gas: 'ガソリン', phev: 'PHEV', ev: 'EV', diesel: 'ディーゼル' };
const FUEL = { hv: 'regular', gas: 'regular', phev: 'regular', ev: 'ev', diesel: 'diesel' };

const models = [];
function addModel(def) { models.push(def); }

// ============================================================
// LEXUS (full grade expansion)
// ============================================================
addModel({
  maker: 'レクサス', model: 'NX', maker_en: 'lexus', model_en: 'nx',
  bodyType: 'suv', resaleTrend: 'high',
  imageUrl: 'https://lexus.jp/models/car_images/nx.png',
  grades: [
    { name: 'version L', rows: [
      { pt: 'phev', dt: 'AWD', price: 7495000, eco: 19.6, disp: 2.5 },
      { pt: 'hv', dt: '2WD', price: 6376000, eco: 22.2, disp: 2.5 },
      { pt: 'hv', dt: 'AWD', price: 6646000, eco: 20.1, disp: 2.5 },
    ]},
    { name: 'F SPORT', rows: [
      { pt: 'phev', dt: 'AWD', price: 7585000, eco: 19.6, disp: 2.5 },
      { pt: 'hv', dt: '2WD', price: 6406000, eco: 22.2, disp: 2.5 },
      { pt: 'hv', dt: 'AWD', price: 6676000, eco: 20.1, disp: 2.5 },
    ]},
    { name: 'OVERTRAIL', rows: [
      { pt: 'phev', dt: 'AWD', price: 7725000, eco: 19.6, disp: 2.5 },
      { pt: 'hv', dt: 'AWD', price: 6876000, eco: 19.9, disp: 2.5 },
    ]},
    { name: 'NX350h', rows: [
      { pt: 'hv', dt: '2WD', price: 5500000, eco: 22.2, disp: 2.5 },
      { pt: 'hv', dt: 'AWD', price: 5770000, eco: 20.1, disp: 2.5 },
    ]},
  ],
});

addModel({
  maker: 'レクサス', model: 'RX', maker_en: 'lexus', model_en: 'rx',
  bodyType: 'suv', resaleTrend: 'high',
  imageUrl: 'https://lexus.jp/models/car_images/rx.png',
  grades: [
    { name: 'RX500h F SPORT Performance', rows: [{ pt: 'hv', dt: 'AWD', price: 9030000, eco: 14.3, disp: 2.4 }]},
    { name: 'RX450h+ version L', rows: [{ pt: 'phev', dt: 'AWD', price: 8870000, eco: 18.7, disp: 2.5 }]},
    { name: 'RX350h version L', rows: [
      { pt: 'hv', dt: '2WD', price: 7600000, eco: 20.3, disp: 2.5 },
      { pt: 'hv', dt: 'AWD', price: 8110000, eco: 18.7, disp: 2.5 },
    ]},
    { name: 'RX350 version L', rows: [
      { pt: 'gas', dt: '2WD', price: 6680000, eco: 11.8, disp: 2.4 },
      { pt: 'gas', dt: 'AWD', price: 7090000, eco: 11.2, disp: 2.4 },
    ]},
    { name: 'RX350 F SPORT', rows: [{ pt: 'gas', dt: 'AWD', price: 7130000, eco: 11.2, disp: 2.4 }]},
  ],
});

addModel({
  maker: 'レクサス', model: 'UX', maker_en: 'lexus', model_en: 'ux',
  bodyType: 'suv', resaleTrend: 'standard',
  imageUrl: 'https://lexus.jp/models/car_images/ux.png',
  grades: [
    { name: 'Shining Essence', rows: [
      { pt: 'hv', dt: '2WD', price: 5210000, eco: 24.7, disp: 2.0 },
      { pt: 'hv', dt: 'AWD', price: 5475000, eco: 23.4, disp: 2.0 },
    ]},
    { name: 'version L', rows: [
      { pt: 'hv', dt: '2WD', price: 5492000, eco: 26.3, disp: 2.0 },
      { pt: 'hv', dt: 'AWD', price: 5757000, eco: 25.0, disp: 2.0 },
    ]},
    { name: 'F SPORT', rows: [
      { pt: 'hv', dt: '2WD', price: 5341000, eco: 24.7, disp: 2.0 },
      { pt: 'hv', dt: 'AWD', price: 5606000, eco: 23.4, disp: 2.0 },
    ]},
  ],
});

addModel({
  maker: 'レクサス', model: 'LBX', maker_en: 'lexus', model_en: 'lbx',
  bodyType: 'hatch', resaleTrend: 'high',
  imageUrl: 'https://lexus.jp/models/car_images/lbx.png',
  grades: [
    { name: 'MORIZO RR', rows: [{ pt: 'gas', dt: 'AWD(8AT)', price: 6800000, eco: 10.7, disp: 1.6 }]},
    { name: 'MORIZO RR Bespoke Build', rows: [{ pt: 'gas', dt: 'AWD(8AT)', price: 7560000, eco: 10.7, disp: 1.6 }]},
    { name: 'Bespoke Build', rows: [
      { pt: 'hv', dt: '2WD', price: 5500000, eco: 27.7, disp: 1.5 },
      { pt: 'hv', dt: 'AWD', price: 5760000, eco: 26.2, disp: 1.5 },
    ]},
    { name: 'Cool', rows: [
      { pt: 'hv', dt: '2WD', price: 4600000, eco: 27.7, disp: 1.5 },
      { pt: 'hv', dt: 'AWD', price: 4860000, eco: 26.2, disp: 1.5 },
    ]},
    { name: 'Relax', rows: [
      { pt: 'hv', dt: '2WD', price: 4600000, eco: 27.7, disp: 1.5 },
      { pt: 'hv', dt: 'AWD', price: 4860000, eco: 26.2, disp: 1.5 },
    ]},
    { name: 'Active', rows: [
      { pt: 'hv', dt: '2WD', price: 4400000, eco: 27.7, disp: 1.5 },
      { pt: 'hv', dt: 'AWD', price: 4660000, eco: 26.2, disp: 1.5 },
    ]},
    { name: 'Elegant', rows: [
      { pt: 'hv', dt: '2WD', price: 4200000, eco: 27.7, disp: 1.5 },
      { pt: 'hv', dt: 'AWD', price: 4460000, eco: 26.2, disp: 1.5 },
    ]},
  ],
});

addModel({
  maker: 'レクサス', model: 'RZ', maker_en: 'lexus', model_en: 'rz',
  bodyType: 'suv', resaleTrend: 'low',
  imageUrl: 'https://lexus.jp/models/car_images/rz.png',
  grades: [
    { name: 'RZ550e F SPORT', rows: [{ pt: 'ev', dt: 'AWD', price: 9500000, eco: +(1000/144).toFixed(2), disp: 0 }]},
    { name: 'RZ500e version L', rows: [{ pt: 'ev', dt: 'AWD', price: 8500000, eco: +(1000/147).toFixed(2), disp: 0 }]},
    { name: 'RZ350e version L', rows: [{ pt: 'ev', dt: 'FWD', price: 7900000, eco: +(1000/130).toFixed(2), disp: 0 }]},
  ],
});

addModel({
  maker: 'レクサス', model: 'IS', maker_en: 'lexus', model_en: 'is',
  bodyType: 'sedan', resaleTrend: 'standard',
  imageUrl: 'https://lexus.jp/models/car_images/is.png',
  grades: [
    { name: 'F SPORT', rows: [{ pt: 'hv', dt: '2WD', price: 6350000, eco: 17.6, disp: 2.5 }]},
    { name: 'version L', rows: [{ pt: 'hv', dt: '2WD', price: 6100000, eco: 17.6, disp: 2.5 }]},
    { name: 'IS300h', rows: [{ pt: 'hv', dt: '2WD', price: 5800000, eco: 17.6, disp: 2.5 }]},
  ],
});

addModel({
  maker: 'レクサス', model: 'ES', maker_en: 'lexus', model_en: 'es',
  bodyType: 'sedan', resaleTrend: 'standard',
  imageUrl: 'https://lexus.jp/models/car_images/es.png',
  grades: [
    { name: 'ES500e version L', rows: [{ pt: 'ev', dt: 'AWD', price: 9200000, eco: +(1000/136).toFixed(2), disp: 0 }]},
    { name: 'ES500e', rows: [{ pt: 'ev', dt: 'AWD', price: 8300000, eco: +(1000/136).toFixed(2), disp: 0 }]},
    { name: 'ES350e Rr Comfort package', rows: [{ pt: 'ev', dt: 'FWD', price: 9200000, eco: +(1000/125).toFixed(2), disp: 0 }]},
    { name: 'ES350e version L', rows: [{ pt: 'ev', dt: 'FWD', price: 8800000, eco: +(1000/125).toFixed(2), disp: 0 }]},
    { name: 'ES350e', rows: [{ pt: 'ev', dt: 'FWD', price: 7900000, eco: +(1000/125).toFixed(2), disp: 0 }]},
    { name: 'ES350h', rows: [
      { pt: 'hv', dt: 'FWD', price: 7900000, eco: 25.4, disp: 2.5 },
      { pt: 'hv', dt: 'AWD', price: 8100000, eco: 24.8, disp: 2.5 },
    ]},
  ],
});

addModel({
  maker: 'レクサス', model: 'LS', maker_en: 'lexus', model_en: 'ls',
  bodyType: 'sedan', resaleTrend: 'standard',
  imageUrl: 'https://lexus.jp/models/car_images/ls.png',
  grades: [
    { name: 'EXECUTIVE', rows: [
      { pt: 'hv', dt: '2WD', price: 17250000, eco: 13.6, disp: 3.5 },
      { pt: 'hv', dt: 'AWD', price: 17730000, eco: 12.5, disp: 3.5 },
    ]},
    { name: 'version L', rows: [
      { pt: 'hv', dt: '2WD', price: 15570000, eco: 13.6, disp: 3.5 },
      { pt: 'hv', dt: 'AWD', price: 16050000, eco: 12.5, disp: 3.5 },
    ]},
    { name: 'F SPORT', rows: [
      { pt: 'hv', dt: '2WD', price: 13790000, eco: 13.6, disp: 3.5 },
      { pt: 'hv', dt: 'AWD', price: 14270000, eco: 12.5, disp: 3.5 },
    ]},
    { name: 'I package', rows: [
      { pt: 'hv', dt: '2WD', price: 12570000, eco: 13.6, disp: 3.5 },
      { pt: 'hv', dt: 'AWD', price: 13050000, eco: 12.5, disp: 3.5 },
    ]},
  ],
});

addModel({
  maker: 'レクサス', model: 'LM', maker_en: 'lexus', model_en: 'lm',
  bodyType: 'minivan', resaleTrend: 'standard',
  imageUrl: 'https://lexus.jp/models/car_images/lm.png',
  grades: [
    { name: 'EXECUTIVE(4人乗り)', rows: [{ pt: 'hv', dt: 'AWD', price: 20300000, eco: 13.3, disp: 2.4 }]},
    { name: 'version L(6人乗り)', rows: [{ pt: 'hv', dt: 'AWD', price: 15200000, eco: 13.8, disp: 2.4 }]},
  ],
});

addModel({
  maker: 'レクサス', model: 'GX', maker_en: 'lexus', model_en: 'gx',
  bodyType: 'suv', resaleTrend: 'high',
  imageUrl: 'https://lexus.jp/models/car_images/gx.png',
  grades: [
    { name: 'version L', rows: [{ pt: 'gas', dt: 'AWD', price: 12700000, eco: 8.1, disp: 3.5 }]},
    { name: 'OVERTRAIL+', rows: [{ pt: 'gas', dt: 'AWD', price: 11950000, eco: 8.1, disp: 3.5 }]},
  ],
});

addModel({
  maker: 'レクサス', model: 'LX', maker_en: 'lexus', model_en: 'lx',
  bodyType: 'suv', resaleTrend: 'high',
  imageUrl: 'https://lexus.jp/models/car_images/lx.png',
  grades: [
    { name: 'LX700h EXECUTIVE(4人乗り)', rows: [{ pt: 'hv', dt: 'AWD', price: 21000000, eco: 9.3, disp: 3.5 }]},
    { name: 'LX700h(7人乗り)', rows: [{ pt: 'hv', dt: 'AWD', price: 15900000, eco: 9.3, disp: 3.5 }]},
    { name: 'LX700h OVERTRAIL+(7人乗り)', rows: [{ pt: 'hv', dt: 'AWD', price: 15900000, eco: 9.3, disp: 3.5 }]},
    { name: 'LX600 EXECUTIVE(4人乗り)', rows: [{ pt: 'gas', dt: 'AWD', price: 20000000, eco: 7.5, disp: 3.5 }]},
    { name: 'LX600(7人乗り)', rows: [{ pt: 'gas', dt: 'AWD', price: 14500000, eco: 7.5, disp: 3.5 }]},
    { name: 'LX600 OVERTRAIL+(7人乗り)', rows: [{ pt: 'gas', dt: 'AWD', price: 14900000, eco: 7.5, disp: 3.5 }]},
  ],
});

// ============================================================
// NISSAN (one representative grade per model)
// ============================================================
function addSingle(def) {
  addModel({
    maker: def.maker, model: def.model, maker_en: def.maker_en, model_en: def.model_en,
    bodyType: def.bodyType, resaleTrend: def.resaleTrend, isKei: def.isKei, isEvKei: def.isEvKei,
    imageUrl: def.imageUrl,
    grades: [{ name: def.grade, rows: [{ pt: def.pt, dt: def.dt || '', price: def.price, eco: def.eco, disp: def.disp }]}],
  });
}

addModel({
  maker: '日産', model: 'サクラ', maker_en: 'nissan', model_en: 'sakura',
  bodyType: 'kei', resaleTrend: 'kei', isEvKei: true,
  imageUrl: 'https://www.nissan.co.jp/CARLINEUP/CARIMAGES_TYPE_B/THUMB/simpleView_car_SAKURA-pers.webp',
  grades: [
    { name: 'S', rows: [{ pt: 'ev', dt: '2WD', price: 2448600, eco: +(1000/124).toFixed(2), disp: 0 }]},
    { name: 'X', rows: [{ pt: 'ev', dt: '2WD', price: 2599300, eco: +(1000/124).toFixed(2), disp: 0 }]},
    { name: 'G', rows: [{ pt: 'ev', dt: '2WD', price: 2998600, eco: +(1000/124).toFixed(2), disp: 0 }]},
  ],
});
addModel({
  maker: '日産', model: 'ルークス', maker_en: 'nissan', model_en: 'roox',
  bodyType: 'kei', resaleTrend: 'kei', isKei: true,
  imageUrl: 'https://www-asia.nissan-cdn.net/content/dam/Nissan/jp/vehicles/roox/2508/specifications/top/roox_2509_specifications_01.jpg.ximg.l_6_m.smart.jpg',
  grades: [
    { name: 'S', rows: [
      { pt: 'gas', dt: '2WD', price: 1672000, eco: 21.0, disp: 0.66 },
      { pt: 'gas', dt: '4WD', price: 1822700, eco: 19.0, disp: 0.66 },
    ]},
    { name: 'X', rows: [
      { pt: 'gas', dt: '2WD', price: 1739100, eco: 21.0, disp: 0.66 },
      { pt: 'gas', dt: '4WD', price: 1889800, eco: 19.0, disp: 0.66 },
    ]},
    { name: 'ハイウェイスターX', rows: [
      { pt: 'gas', dt: '2WD', price: 1919500, eco: 21.0, disp: 0.66 },
      { pt: 'gas', dt: '4WD', price: 2033900, eco: 19.0, disp: 0.66 },
    ]},
    { name: 'AUTECH LINE', rows: [
      { pt: 'gas', dt: '2WD', price: 2018500, eco: 21.0, disp: 0.66 },
      { pt: 'gas', dt: '4WD', price: 2132900, eco: 19.0, disp: 0.66 },
    ]},
    { name: 'ハイウェイスターGターボ', rows: [
      { pt: 'gas', dt: '2WD', price: 2159300, eco: 19.0, disp: 0.66 },
      { pt: 'gas', dt: '4WD', price: 2273700, eco: 17.5, disp: 0.66 },
    ]},
    { name: 'AUTECH LINE ターボ', rows: [
      { pt: 'gas', dt: '2WD', price: 2258300, eco: 19.0, disp: 0.66 },
      { pt: 'gas', dt: '4WD', price: 2372700, eco: 17.5, disp: 0.66 },
    ]},
  ],
});
addModel({
  maker: '日産', model: 'ノート', maker_en: 'nissan', model_en: 'note',
  bodyType: 'hatch', resaleTrend: 'standard',
  imageUrl: 'https://www-asia.nissan-cdn.net/content/dam/Nissan/jp/vehicles/note/2608/configure/grade/note_2608_x_2wd.webp.ximg.l_12_m.smart.webp',
  grades: [
    { name: 'X', rows: [{ pt: 'hv', dt: '2WD', price: 2399100, eco: 28.4, disp: 1.2 }]},
    { name: 'X Black Edition', rows: [{ pt: 'hv', dt: '2WD', price: 2499200, eco: 28.4, disp: 1.2 }]},
    { name: 'AUTECH LINE', rows: [{ pt: 'hv', dt: '2WD', price: 2509100, eco: 28.4, disp: 1.2 }]},
    { name: 'X FOUR', rows: [{ pt: 'hv', dt: '4WD', price: 2685100, eco: 23.8, disp: 1.2 }]},
    { name: 'X FOUR Black Edition', rows: [{ pt: 'hv', dt: '4WD', price: 2785200, eco: 23.8, disp: 1.2 }]},
    { name: 'AUTECH LINE FOUR', rows: [{ pt: 'hv', dt: '4WD', price: 2795100, eco: 23.8, disp: 1.2 }]},
    { name: 'AUTECH CROSSOVER', rows: [{ pt: 'hv', dt: '2WD', price: 2891900, eco: 27.0, disp: 1.2 }]},
    { name: 'AUTECH CROSSOVER FOUR', rows: [{ pt: 'hv', dt: '4WD', price: 3203200, eco: 22.8, disp: 1.2 }]},
  ],
});
addModel({
  maker: '日産', model: 'ノート オーラ', maker_en: 'nissan', model_en: 'note-aura',
  bodyType: 'hatch', resaleTrend: 'standard',
  imageUrl: 'https://www-asia.nissan-cdn.net/content/dam/Nissan/jp/vehicles/aura/2608/top/aura_2608specifications_01.webp.ximg.l_6_m.smart.webp',
  grades: [
    { name: 'G', rows: [{ pt: 'hv', dt: '2WD', price: 2849000, eco: 27.2, disp: 1.2 }]},
    { name: 'G FOUR', rows: [{ pt: 'hv', dt: '4WD', price: 3096500, eco: 23.0, disp: 1.2 }]},
    { name: 'AUTECH', rows: [{ pt: 'hv', dt: '2WD', price: 3141600, eco: 27.2, disp: 1.2 }]},
    { name: 'AUTECH FOUR', rows: [{ pt: 'hv', dt: '4WD', price: 3389100, eco: 23.0, disp: 1.2 }]},
    { name: 'AUTECH SPORTS SPEC', rows: [{ pt: 'hv', dt: '2WD', price: 3290100, eco: 26.0, disp: 1.2 }]},
    { name: 'NISMO', rows: [{ pt: 'hv', dt: '2WD', price: 3163600, eco: 22.0, disp: 1.2 }]},
    { name: 'NISMO tuned e-POWER 4WD', rows: [{ pt: 'hv', dt: '4WD', price: 3531000, eco: 19.0, disp: 1.2 }]},
  ],
});
addModel({
  maker: '日産', model: 'キックス', maker_en: 'nissan', model_en: 'kicks',
  bodyType: 'suv', resaleTrend: 'standard',
  imageUrl: 'https://www-asia.nissan-cdn.net/content/dam/Nissan/jp/vehicles/kicks/2606/gallery/kicks_2606_gallery_photoGallery_01.webp.ximg.l_12_m.smart.webp',
  grades: [
    { name: 'X シンプルパッケージ', rows: [{ pt: 'hv', dt: '2WD', price: 2999700, eco: 25.7, disp: 1.4 }]},
    { name: 'X', rows: [{ pt: 'hv', dt: '2WD', price: 3259300, eco: 25.7, disp: 1.4 }]},
    { name: 'X e-4ORCE シンプルパッケージ', rows: [{ pt: 'hv', dt: '4WD', price: 3349500, eco: 22.0, disp: 1.4 }]},
    { name: 'X+', rows: [{ pt: 'hv', dt: '2WD', price: 3549700, eco: 25.7, disp: 1.4 }]},
    { name: 'X e-4ORCE', rows: [{ pt: 'hv', dt: '4WD', price: 3599200, eco: 22.0, disp: 1.4 }]},
    { name: 'G', rows: [{ pt: 'hv', dt: '2WD', price: 3898400, eco: 25.7, disp: 1.4 }]},
    { name: 'X+ e-4ORCE', rows: [{ pt: 'hv', dt: '4WD', price: 3899500, eco: 22.0, disp: 1.4 }]},
    { name: 'G e-4ORCE', rows: [{ pt: 'hv', dt: '4WD', price: 4248200, eco: 22.0, disp: 1.4 }]},
  ],
});
addModel({
  maker: '日産', model: 'エクストレイル', maker_en: 'nissan', model_en: 'x-trail',
  bodyType: 'suv', resaleTrend: 'standard',
  imageUrl: 'https://www-asia.nissan-cdn.net/content/dam/Nissan/jp/global/X-trail-webP/Specs/x-trail_2512_specifications_01.webp.ximg.l_6_m.smart.webp',
  grades: [
    { name: 'X', rows: [{ pt: 'hv', dt: '2WD', price: 4092000, eco: 19.4, disp: 1.5 }]},
    { name: 'X e-4ORCE', rows: [{ pt: 'hv', dt: '4WD', price: 4389000, eco: 17.5, disp: 1.5 }]},
    { name: 'G', rows: [{ pt: 'hv', dt: '2WD', price: 4653000, eco: 19.4, disp: 1.5 }]},
    { name: 'ROCK CREEK e-4ORCE', rows: [{ pt: 'hv', dt: '4WD', price: 4757500, eco: 17.0, disp: 1.5 }]},
    { name: 'G e-4ORCE', rows: [{ pt: 'hv', dt: '4WD', price: 4950000, eco: 17.5, disp: 1.5 }]},
    { name: 'AUTECH Advanced Package', rows: [{ pt: 'hv', dt: '2WD', price: 5365800, eco: 19.0, disp: 1.5 }]},
    { name: 'AUTECH e-4ORCE', rows: [{ pt: 'hv', dt: '4WD', price: 5480200, eco: 17.0, disp: 1.5 }]},
    { name: 'AUTECH Advanced Package e-4ORCE', rows: [{ pt: 'hv', dt: '4WD', price: 5662800, eco: 17.0, disp: 1.5 }]},
    { name: 'NISMO e-4ORCE', rows: [{ pt: 'hv', dt: '4WD', price: 5754100, eco: 15.5, disp: 1.5 }]},
    { name: 'AUTECH SPORTS SPEC e-4ORCE', rows: [{ pt: 'hv', dt: '4WD', price: 5904800, eco: 17.0, disp: 1.5 }]},
    { name: 'NISMO Advanced Package e-4ORCE', rows: [{ pt: 'hv', dt: '4WD', price: 5962000, eco: 15.5, disp: 1.5 }]},
  ],
});
addModel({
  maker: '日産', model: 'セレナ', maker_en: 'nissan', model_en: 'serena',
  bodyType: 'minivan', resaleTrend: 'standard',
  imageUrl: 'https://www-asia.nissan-cdn.net/content/dam/Nissan/jp/vehicles/serena/2512/top/serena_2512_top_04.jpg.ximg.l_6_m.smart.jpg',
  grades: [
    { name: 'X（XVパッケージ）', rows: [{ pt: 'gas', dt: '2WD', price: 3043700, eco: 15.0, disp: 1.4 }]},
    { name: 'ハイウェイスターV', rows: [{ pt: 'hv', dt: '2WD', price: 3824700, eco: 20.3, disp: 1.4 }]},
    { name: 'e-4ORCE ハイウェイスターV', rows: [{ pt: 'hv', dt: '4WD', price: 4244900, eco: 18.0, disp: 1.4 }]},
    { name: 'LUXION', rows: [{ pt: 'hv', dt: '2WD', price: 5047900, eco: 20.3, disp: 1.4 }]},
  ],
});
addModel({
  maker: '日産', model: 'エルグランド', maker_en: 'nissan', model_en: 'elgrand',
  bodyType: 'minivan', resaleTrend: 'standard',
  imageUrl: 'https://www-asia.nissan-cdn.net/content/dam/Nissan/jp/vehicles/elgrand/2607/specifications/top/elgrand_2607_specifications_01.webp.ximg.l_6_m.smart.webp',
  grades: [
    { name: 'X e-4ORCE', rows: [{ pt: 'hv', dt: '4WD', price: 6897000, eco: 16.8, disp: 1.5 }]},
    { name: 'AUTECH LINE e-4ORCE', rows: [{ pt: 'hv', dt: '4WD', price: 7179700, eco: 16.8, disp: 1.5 }]},
    { name: 'G e-4ORCE', rows: [{ pt: 'hv', dt: '4WD', price: 7579000, eco: 16.8, disp: 1.5 }]},
    { name: 'AUTECH LINE e-4ORCE G-spec', rows: [{ pt: 'hv', dt: '4WD', price: 7784700, eco: 16.8, disp: 1.5 }]},
    { name: 'AUTECH e-4ORCE', rows: [{ pt: 'hv', dt: '4WD', price: 8247800, eco: 16.8, disp: 1.5 }]},
    { name: 'VIP e-4ORCE', rows: [{ pt: 'hv', dt: '4WD', price: 8698800, eco: 16.0, disp: 1.5 }]},
  ],
});
addModel({
  maker: '日産', model: '日産アリア', maker_en: 'nissan', model_en: 'ariya',
  bodyType: 'suv', resaleTrend: 'low',
  imageUrl: 'https://www.nissan.co.jp/CARLINEUP/CARIMAGES_TYPE_B/THUMB/simpleView_car_ARIYA-pers.webp',
  grades: [
    { name: 'B6', rows: [{ pt: 'ev', dt: '2WD', price: 6675900, eco: +(1000/166).toFixed(2), disp: 0 }]},
    { name: 'B6 e-4ORCE', rows: [{ pt: 'ev', dt: '4WD', price: 7280900, eco: +(1000/176).toFixed(2), disp: 0 }]},
    { name: 'B9', rows: [{ pt: 'ev', dt: '2WD', price: 7467900, eco: +(1000/180).toFixed(2), disp: 0 }]},
    { name: 'B9 e-4ORCE', rows: [{ pt: 'ev', dt: '4WD', price: 8072900, eco: +(1000/190).toFixed(2), disp: 0 }]},
    { name: 'NISMO B6 e-4ORCE', rows: [{ pt: 'ev', dt: '4WD', price: 8498600, eco: +(1000/195).toFixed(2), disp: 0 }]},
    { name: 'NISMO B9 e-4ORCE', rows: [{ pt: 'ev', dt: '4WD', price: 9510600, eco: +(1000/205).toFixed(2), disp: 0 }]},
  ],
});
addModel({
  maker: '日産', model: 'リーフ', maker_en: 'nissan', model_en: 'leaf',
  bodyType: 'hatch', resaleTrend: 'low',
  imageUrl: 'https://www.nissan.co.jp/CARLINEUP/CARIMAGES_TYPE_B/THUMB/simpleView_car_LEAF-pers.webp',
  grades: [
    { name: 'B5 S', rows: [{ pt: 'ev', dt: '2WD', price: 4389000, eco: +(1000/118).toFixed(2), disp: 0 }]},
    { name: 'B5 X', rows: [{ pt: 'ev', dt: '2WD', price: 4738800, eco: +(1000/118).toFixed(2), disp: 0 }]},
    { name: 'B7 X', rows: [{ pt: 'ev', dt: '2WD', price: 5188700, eco: +(1000/128).toFixed(2), disp: 0 }]},
    { name: 'B5 G', rows: [{ pt: 'ev', dt: '2WD', price: 5648500, eco: +(1000/118).toFixed(2), disp: 0 }]},
    { name: 'B7 G', rows: [{ pt: 'ev', dt: '2WD', price: 5999400, eco: +(1000/128).toFixed(2), disp: 0 }]},
    { name: 'AUTECH B5', rows: [{ pt: 'ev', dt: '2WD', price: 6162200, eco: +(1000/118).toFixed(2), disp: 0 }]},
    { name: 'AUTECH B7', rows: [{ pt: 'ev', dt: '2WD', price: 6513100, eco: +(1000/128).toFixed(2), disp: 0 }]},
    { name: 'NISMO B5', rows: [{ pt: 'ev', dt: '2WD', price: 6601100, eco: +(1000/125).toFixed(2), disp: 0 }]},
    { name: 'NISMO B7', rows: [{ pt: 'ev', dt: '2WD', price: 6952000, eco: +(1000/135).toFixed(2), disp: 0 }]},
  ],
});
models[models.length - 1].grades[0].rows[0].pt = 'ev';
addModel({
  maker: '日産', model: 'フェアレディZ', maker_en: 'nissan', model_en: 'fairlady-z',
  bodyType: 'hatch', resaleTrend: 'standard',
  imageUrl: 'https://www-asia.nissan-cdn.net/content/dam/Nissan/jp/vehicles/z/2608/top/z_2608_top_01.webp.ximg.l_6_m.smart.webp',
  grades: [{ name: 'フェアレディZ', rows: [{ pt: 'gas_premium', dt: '2WD(6MT)', price: 5737600, eco: 9.5, disp: 3.0 }]}],
});

// ============================================================
// SUZUKI (starting price + best-case economy from lineup range)
// ============================================================
addModel({
  maker: 'スズキ', model: 'アルト', maker_en: 'suzuki', model_en: 'alto',
  bodyType: 'kei', resaleTrend: 'kei', isKei: true,
  imageUrl: 'https://www.suzuki.co.jp/car/common_r/img/parts/alto.jpg',
  grades: [
    { name: 'HYBRID X', rows: [
      { pt: 'hv', dt: '2WD', price: 1519100, eco: 28.2, disp: 0.66 },
      { pt: 'hv', dt: '4WD', price: 1639000, eco: 26.0, disp: 0.66 },
    ]},
    { name: 'HYBRID S', rows: [
      { pt: 'hv', dt: '2WD', price: 1350800, eco: 28.2, disp: 0.66 },
      { pt: 'hv', dt: '4WD', price: 1481700, eco: 26.0, disp: 0.66 },
    ]},
    { name: 'L アップグレードパッケージ装着車', rows: [
      { pt: 'gas', dt: '2WD', price: 1379400, eco: 25.8, disp: 0.66 },
      { pt: 'gas', dt: '4WD', price: 1510300, eco: 23.6, disp: 0.66 },
    ]},
    { name: 'L', rows: [
      { pt: 'gas', dt: '2WD', price: 1197900, eco: 25.8, disp: 0.66 },
      { pt: 'gas', dt: '4WD', price: 1328800, eco: 23.6, disp: 0.66 },
    ]},
    { name: 'A（受注生産）', rows: [
      { pt: 'gas', dt: '2WD', price: 1142900, eco: 25.8, disp: 0.66 },
      { pt: 'gas', dt: '4WD', price: 1274900, eco: 23.6, disp: 0.66 },
    ]},
  ],
});
addModel({
  maker: 'スズキ', model: 'ジムニー', maker_en: 'suzuki', model_en: 'jimny',
  bodyType: 'kei', resaleTrend: 'kei', isKei: true,
  imageUrl: 'https://www.suzuki.co.jp/car/common_r/img/parts/jimny.jpg',
  grades: [
    { name: 'XC', rows: [{ pt: 'gas', dt: '4WD', price: 2160400, eco: 16.7, disp: 0.66 }]},
    { name: 'XL', rows: [{ pt: 'gas', dt: '4WD', price: 2046000, eco: 16.7, disp: 0.66 }]},
    { name: 'JC', rows: [{ pt: 'gas', dt: '4WD', price: 1918400, eco: 16.7, disp: 0.66 }]},
  ],
});
addModel({
  maker: 'スズキ', model: 'スペーシア', maker_en: 'suzuki', model_en: 'spacia',
  bodyType: 'kei', resaleTrend: 'kei', isKei: true,
  imageUrl: 'https://www.suzuki.co.jp/car/common_r/img/parts/spacia.jpg',
  grades: [
    { name: 'HYBRID G', rows: [
      { pt: 'hv', dt: '2WD', price: 1530100, eco: 25.1, disp: 0.66 },
      { pt: 'hv', dt: '4WD', price: 1656600, eco: 22.4, disp: 0.66 },
    ]},
    { name: 'HYBRID X', rows: [
      { pt: 'hv', dt: '2WD', price: 1705000, eco: 23.9, disp: 0.66 },
      { pt: 'hv', dt: '4WD', price: 1824900, eco: 22.4, disp: 0.66 },
    ]},
  ],
});
addModel({
  maker: 'スズキ', model: 'スペーシア カスタム', maker_en: 'suzuki', model_en: 'spacia-custom',
  bodyType: 'kei', resaleTrend: 'kei', isKei: true,
  imageUrl: 'https://www.suzuki.co.jp/car/common_r/img/parts/spacia_custom.jpg',
  grades: [
    { name: 'HYBRID GS', rows: [
      { pt: 'hv', dt: '2WD', price: 1801800, eco: 23.9, disp: 0.66 },
      { pt: 'hv', dt: '4WD', price: 1925000, eco: 22.4, disp: 0.66 },
    ]},
    { name: 'HYBRID XS', rows: [
      { pt: 'hv', dt: '2WD', price: 1995400, eco: 23.9, disp: 0.66 },
      { pt: 'hv', dt: '4WD', price: 2115300, eco: 22.4, disp: 0.66 },
    ]},
    { name: 'HYBRID XS TURBO', rows: [
      { pt: 'hv', dt: '2WD', price: 2073500, eco: 21.9, disp: 0.66 },
      { pt: 'hv', dt: '4WD', price: 2193400, eco: 19.8, disp: 0.66 },
    ]},
  ],
});
addModel({
  maker: 'スズキ', model: 'ハスラー', maker_en: 'suzuki', model_en: 'hustler',
  bodyType: 'kei', resaleTrend: 'kei', isKei: true,
  imageUrl: 'https://www.suzuki.co.jp/car/common_r/img/parts/hustler.jpg',
  grades: [
    { name: 'HYBRID Xターボ', rows: [
      { pt: 'hv', dt: '2WD', price: 1886500, eco: 22.0, disp: 0.66 },
      { pt: 'hv', dt: '4WD', price: 2020700, eco: 20.0, disp: 0.66 },
    ]},
    { name: 'HYBRID X', rows: [
      { pt: 'hv', dt: '2WD', price: 1808400, eco: 24.3, disp: 0.66 },
      { pt: 'hv', dt: '4WD', price: 1942600, eco: 22.3, disp: 0.66 },
    ]},
    { name: 'HYBRID G', rows: [
      { pt: 'hv', dt: '2WD', price: 1648900, eco: 24.3, disp: 0.66 },
      { pt: 'hv', dt: '4WD', price: 1783100, eco: 22.3, disp: 0.66 },
    ]},
  ],
});
addModel({
  maker: 'スズキ', model: 'ワゴンR', maker_en: 'suzuki', model_en: 'wagonr',
  bodyType: 'kei', resaleTrend: 'kei', isKei: true,
  imageUrl: 'https://www.suzuki.co.jp/car/common_r/img/parts/wagonr.jpg',
  grades: [
    { name: 'HYBRID ZX', rows: [
      { pt: 'hv', dt: '2WD', price: 1736900, eco: 25.1, disp: 0.66 },
      { pt: 'hv', dt: '4WD', price: 1856800, eco: 23.0, disp: 0.66 },
    ]},
    { name: 'ZL', rows: [
      { pt: 'gas', dt: '2WD', price: 1457500, eco: 23.0, disp: 0.66 },
      { pt: 'gas', dt: '4WD', price: 1580700, eco: 21.0, disp: 0.66 },
    ]},
  ],
});
addModel({
  maker: 'スズキ', model: 'クロスビー', maker_en: 'suzuki', model_en: 'xbee',
  bodyType: 'suv', resaleTrend: 'standard',
  imageUrl: 'https://www.suzuki.co.jp/car/common_r/img/parts/xbee.jpg',
  grades: [
    { name: 'HYBRID MZ', rows: [
      { pt: 'hv', dt: '2WD', price: 2335300, eco: 22.8, disp: 1.2 },
      { pt: 'hv', dt: '4WD', price: 2500300, eco: 21.0, disp: 1.2 },
    ]},
    { name: 'HYBRID MX', rows: [
      { pt: 'hv', dt: '2WD', price: 2157100, eco: 22.8, disp: 1.2 },
      { pt: 'hv', dt: '4WD', price: 2333100, eco: 21.0, disp: 1.2 },
    ]},
  ],
});
addModel({
  maker: 'スズキ', model: 'ジムニー シエラ', maker_en: 'suzuki', model_en: 'jimny-sierra',
  bodyType: 'suv', resaleTrend: 'standard',
  imageUrl: 'https://www.suzuki.co.jp/car/common_r/img/parts/jimny_sierra.jpg',
  grades: [
    { name: 'JC', rows: [{ pt: 'gas', dt: '4WD', price: 2385900, eco: 15.4, disp: 1.5 }]},
    { name: 'JL', rows: [{ pt: 'gas', dt: '4WD', price: 2271500, eco: 15.4, disp: 1.5 }]},
  ],
});
addModel({
  maker: 'スズキ', model: 'スイフト', maker_en: 'suzuki', model_en: 'swift',
  bodyType: 'hatch', resaleTrend: 'standard',
  imageUrl: 'https://www.suzuki.co.jp/car/common_r/img/parts/swift.jpg',
  grades: [
    { name: 'HYBRID MZ', rows: [
      { pt: 'hv', dt: '2WD', price: 2167000, eco: 24.5, disp: 1.2 },
      { pt: 'hv', dt: '4WD', price: 2332000, eco: 22.7, disp: 1.2 },
    ]},
    { name: 'HYBRID MX', rows: [
      { pt: 'hv', dt: '2WD', price: 1922800, eco: 24.5, disp: 1.2 },
      { pt: 'hv', dt: '4WD', price: 2087800, eco: 22.7, disp: 1.2 },
    ]},
    { name: 'XG', rows: [
      { pt: 'gas', dt: '2WD', price: 1727000, eco: 23.4, disp: 1.2 },
      { pt: 'gas', dt: '4WD', price: 1892000, eco: 22.0, disp: 1.2 },
    ]},
  ],
});
addModel({
  maker: 'スズキ', model: 'ソリオ', maker_en: 'suzuki', model_en: 'solio',
  bodyType: 'minivan', resaleTrend: 'standard',
  imageUrl: 'https://www.suzuki.co.jp/car/common_r/img/parts/solio.jpg',
  grades: [
    { name: 'HYBRID MX', rows: [
      { pt: 'hv', dt: '2WD', price: 1926100, eco: 22.0, disp: 1.2 },
      { pt: 'hv', dt: '4WD', price: 2051500, eco: 20.0, disp: 1.2 },
    ]},
    { name: 'HYBRID MG', rows: [
      { pt: 'hv', dt: '2WD', price: 2051500, eco: 22.0, disp: 1.2 },
      { pt: 'hv', dt: '4WD', price: 2176900, eco: 20.0, disp: 1.2 },
    ]},
    { name: 'HYBRID MZ', rows: [{ pt: 'hv', dt: '2WD', price: 2248400, eco: 21.0, disp: 1.2 }]},
    { name: 'HYBRID MZ（バンディット）', rows: [{ pt: 'hv', dt: '2WD', price: 2303400, eco: 21.0, disp: 1.2 }]},
  ],
});
addModel({
  maker: 'スズキ', model: 'フロンクス', maker_en: 'suzuki', model_en: 'fronx',
  bodyType: 'suv', resaleTrend: 'standard',
  imageUrl: 'https://www.suzuki.co.jp/car/common_r/img/parts/fronx.jpg',
  grades: [{ name: '標準', rows: [
    { pt: 'hv', dt: '2WD', price: 2541000, eco: 19.0, disp: 1.5 },
    { pt: 'hv', dt: '4WD', price: 2739000, eco: 17.5, disp: 1.5 },
  ]}],
});
addModel({
  maker: 'スズキ', model: 'e ビターラ', maker_en: 'suzuki', model_en: 'e-vitara',
  bodyType: 'suv', resaleTrend: 'low',
  imageUrl: 'https://www.suzuki.co.jp/car/common_r/img/parts/evitara.jpg',
  grades: [
    { name: 'Z', rows: [
      { pt: 'ev', dt: '2WD', price: 3993000, eco: +(1000/124).toFixed(2), disp: 0 },
      { pt: 'ev', dt: '4WD', price: 4488000, eco: +(1000/140).toFixed(2), disp: 0 },
    ]},
  ],
});

// ============================================================
// DAIHATSU
// ============================================================
addModel({
  maker: 'ダイハツ', model: 'ミライース', maker_en: 'daihatsu', model_en: 'mira-es',
  bodyType: 'kei', resaleTrend: 'kei', isKei: true,
  imageUrl: 'https://www.daihatsu.co.jp/lineup/img/index/mira_e-s.png',
  grades: [
    { name: 'X"Limited"', rows: [
      { pt: 'gas', dt: '2WD', price: 1380500, eco: 27.0, disp: 0.66 },
      { pt: 'gas', dt: '4WD', price: 1510500, eco: 24.4, disp: 0.66 },
    ]},
    { name: 'X', rows: [
      { pt: 'gas', dt: '2WD', price: 1256200, eco: 27.0, disp: 0.66 },
      { pt: 'gas', dt: '4WD', price: 1386200, eco: 24.4, disp: 0.66 },
    ]},
    { name: 'L', rows: [
      { pt: 'gas', dt: '2WD', price: 1096700, eco: 27.0, disp: 0.66 },
      { pt: 'gas', dt: '4WD', price: 1226700, eco: 24.4, disp: 0.66 },
    ]},
  ],
});
addModel({
  maker: 'ダイハツ', model: 'タフト', maker_en: 'daihatsu', model_en: 'taft',
  bodyType: 'kei', resaleTrend: 'kei', isKei: true,
  imageUrl: 'https://www.daihatsu.co.jp/lineup/img/index/taft.png',
  grades: [
    { name: 'Gターボ', rows: [
      { pt: 'gas', dt: '2WD', price: 1705000, eco: 21.3, disp: 0.66 },
      { pt: 'gas', dt: '4WD', price: 1836000, eco: 20.7, disp: 0.66 },
    ]},
    { name: 'G', rows: [
      { pt: 'gas', dt: '2WD', price: 1622500, eco: 21.4, disp: 0.66 },
      { pt: 'gas', dt: '4WD', price: 1753500, eco: 20.6, disp: 0.66 },
    ]},
    { name: 'Xターボ', rows: [
      { pt: 'gas', dt: '2WD', price: 1529000, eco: 21.3, disp: 0.66 },
      { pt: 'gas', dt: '4WD', price: 1660000, eco: 20.7, disp: 0.66 },
    ]},
    { name: 'X', rows: [
      { pt: 'gas', dt: '2WD', price: 1435500, eco: 21.4, disp: 0.66 },
      { pt: 'gas', dt: '4WD', price: 1566500, eco: 20.6, disp: 0.66 },
    ]},
  ],
});
addModel({
  maker: 'ダイハツ', model: 'ムーヴ', maker_en: 'daihatsu', model_en: 'move',
  bodyType: 'kei', resaleTrend: 'kei', isKei: true,
  imageUrl: 'https://www.daihatsu.co.jp/lineup/img/index/move.png',
  grades: [
    { name: 'RS', rows: [
      { pt: 'gas', dt: '2WD', price: 1947000, eco: 21.5, disp: 0.66 },
      { pt: 'gas', dt: '4WD', price: 2078000, eco: 19.9, disp: 0.66 },
    ]},
    { name: 'G', rows: [
      { pt: 'gas', dt: '2WD', price: 1765500, eco: 22.6, disp: 0.66 },
      { pt: 'gas', dt: '4WD', price: 1896500, eco: 20.6, disp: 0.66 },
    ]},
    { name: 'X', rows: [
      { pt: 'gas', dt: '2WD', price: 1501500, eco: 22.6, disp: 0.66 },
      { pt: 'gas', dt: '4WD', price: 1632500, eco: 20.6, disp: 0.66 },
    ]},
    { name: 'L', rows: [
      { pt: 'gas', dt: '2WD', price: 1369500, eco: 22.6, disp: 0.66 },
      { pt: 'gas', dt: '4WD', price: 1500500, eco: 20.6, disp: 0.66 },
    ]},
  ],
});
addModel({
  maker: 'ダイハツ', model: 'ムーヴ キャンバス', maker_en: 'daihatsu', model_en: 'move-canbus',
  bodyType: 'kei', resaleTrend: 'kei', isKei: true,
  imageUrl: 'https://www.daihatsu.co.jp/lineup/img/index/move_canbus.png',
  grades: [
    { name: 'ストライプスGターボ', rows: [
      { pt: 'gas', dt: '2WD', price: 1936000, eco: 22.5, disp: 0.66 },
      { pt: 'gas', dt: '4WD', price: 2067000, eco: 20.6, disp: 0.66 },
    ]},
    { name: 'ストライプスG', rows: [
      { pt: 'gas', dt: '2WD', price: 1804000, eco: 22.9, disp: 0.66 },
      { pt: 'gas', dt: '4WD', price: 1935000, eco: 21.2, disp: 0.66 },
    ]},
    { name: 'ストライプスX', rows: [
      { pt: 'gas', dt: '2WD', price: 1644500, eco: 22.9, disp: 0.66 },
      { pt: 'gas', dt: '4WD', price: 1775500, eco: 21.2, disp: 0.66 },
    ]},
  ],
});
addModel({
  maker: 'ダイハツ', model: 'タント', maker_en: 'daihatsu', model_en: 'tanto',
  bodyType: 'kei', resaleTrend: 'kei', isKei: true,
  imageUrl: 'https://www.daihatsu.co.jp/lineup/img/index/tanto.png',
  grades: [
    { name: 'カスタムRS', rows: [
      { pt: 'gas', dt: '2WD', price: 2024000, eco: 20.9, disp: 0.66 },
      { pt: 'gas', dt: '4WD', price: 2145000, eco: 19.3, disp: 0.66 },
    ]},
    { name: 'カスタムX', rows: [
      { pt: 'gas', dt: '2WD', price: 1881000, eco: 21.7, disp: 0.66 },
      { pt: 'gas', dt: '4WD', price: 2002000, eco: 20.8, disp: 0.66 },
    ]},
    { name: 'Xターボ"デイリーツール"', rows: [
      { pt: 'gas', dt: '2WD', price: 1826000, eco: 20.9, disp: 0.66 },
      { pt: 'gas', dt: '4WD', price: 1947000, eco: 19.3, disp: 0.66 },
    ]},
  ],
});
addModel({
  maker: 'ダイハツ', model: 'タント ファンクロス', maker_en: 'daihatsu', model_en: 'tanto-funcross',
  bodyType: 'kei', resaleTrend: 'kei', isKei: true,
  imageUrl: 'https://www.daihatsu.co.jp/lineup/img/index/tanto_funcross.png',
  grades: [
    { name: 'ファンクロスターボ', rows: [
      { pt: 'gas', dt: '2WD', price: 1963500, eco: 20.2, disp: 0.66 },
      { pt: 'gas', dt: '4WD', price: 2094500, eco: 19.3, disp: 0.66 },
    ]},
    { name: 'ファンクロス', rows: [
      { pt: 'gas', dt: '2WD', price: 1820500, eco: 21.7, disp: 0.66 },
      { pt: 'gas', dt: '4WD', price: 1951500, eco: 20.8, disp: 0.66 },
    ]},
  ],
});
addModel({
  maker: 'ダイハツ', model: 'ロッキー', maker_en: 'daihatsu', model_en: 'rocky',
  bodyType: 'suv', resaleTrend: 'standard',
  imageUrl: 'https://www.daihatsu.co.jp/lineup/img/index/rocky.png',
  grades: [
    { name: 'Premium G HEV', rows: [{ pt: 'hv', dt: '2WD', price: 2460700, eco: 28.0, disp: 1.2 }]},
    { name: 'X HEV', rows: [{ pt: 'hv', dt: '2WD', price: 2216500, eco: 28.0, disp: 1.2 }]},
    { name: 'Premium G', rows: [
      { pt: 'gas', dt: '2WD', price: 2171400, eco: 20.7, disp: 1.2 },
      { pt: 'gas', dt: '4WD', price: 2302400, eco: 17.4, disp: 1.0 },
    ]},
    { name: 'X', rows: [
      { pt: 'gas', dt: '2WD', price: 1910700, eco: 20.7, disp: 1.2 },
      { pt: 'gas', dt: '4WD', price: 2041700, eco: 17.4, disp: 1.0 },
    ]},
    { name: 'L', rows: [
      { pt: 'gas', dt: '2WD', price: 1761100, eco: 20.7, disp: 1.2 },
      { pt: 'gas', dt: '4WD', price: 1892100, eco: 17.4, disp: 1.0 },
    ]},
  ],
});
addModel({
  maker: 'ダイハツ', model: 'トール', maker_en: 'daihatsu', model_en: 'thor',
  bodyType: 'minivan', resaleTrend: 'standard',
  imageUrl: 'https://www.daihatsu.co.jp/lineup/img/index/thor.png',
  grades: [
    { name: 'Gターボ', rows: [{ pt: 'gas', dt: '2WD', price: 2117500, eco: 16.8, disp: 1.0 }]},
    { name: 'G', rows: [
      { pt: 'gas', dt: '2WD', price: 1989900, eco: 18.4, disp: 1.0 },
      { pt: 'gas', dt: '4WD', price: 2120900, eco: 16.8, disp: 1.0 },
    ]},
    { name: 'X', rows: [
      { pt: 'gas', dt: '2WD', price: 1830400, eco: 18.4, disp: 1.0 },
      { pt: 'gas', dt: '4WD', price: 1961400, eco: 16.8, disp: 1.0 },
    ]},
  ],
});

// ============================================================
// MAZDA
// ============================================================
addModel({
  maker: 'マツダ', model: 'CX-30', maker_en: 'mazda', model_en: 'cx-30',
  bodyType: 'suv', resaleTrend: 'standard',
  imageUrl: 'https://www.mazda.co.jp/content/dam/mazda/official/mazda-co-jp/cars/cx-30/cx-30/dm9/common/default_s.png',
  grades: [
    { name: '20C', rows: [{ pt: 'gas', dt: '2WD', price: 2640000, eco: 16.2, disp: 2.0 }]},
    { name: '20S', rows: [{ pt: 'gas', dt: '2WD', price: 2734600, eco: 16.2, disp: 2.0 }]},
    { name: '20G', rows: [{ pt: 'gas', dt: '2WD', price: 2970000, eco: 16.2, disp: 2.0 }]},
    { name: '20 Air Edition', rows: [{ pt: 'gas', dt: '2WD', price: 3190000, eco: 16.2, disp: 2.0 }]},
    { name: '25L', rows: [
      { pt: 'gas', dt: '2WD', price: 3410000, eco: 15.5, disp: 2.5 },
      { pt: 'gas', dt: '4WD', price: 3646500, eco: 14.5, disp: 2.5 },
    ]},
    { name: '25 Air Edition', rows: [
      { pt: 'gas', dt: '2WD', price: 3520000, eco: 15.5, disp: 2.5 },
      { pt: 'gas', dt: '4WD', price: 3756500, eco: 14.5, disp: 2.5 },
    ]},
  ],
});
addModel({
  maker: 'マツダ', model: 'CX-5', maker_en: 'mazda', model_en: 'cx-5',
  bodyType: 'suv', resaleTrend: 'standard',
  imageUrl: 'https://www.mazda.co.jp/content/dam/mazda/official/mazda-co-jp/cars/cx-5/cx-5/km1/common/default_s.png',
  grades: [
    { name: 'S', rows: [
      { pt: 'gas', dt: '2WD', price: 3300000, eco: 15.2, disp: 2.5 },
      { pt: 'gas', dt: '4WD', price: 3536500, eco: 14.2, disp: 2.5 },
    ]},
    { name: 'G', rows: [
      { pt: 'gas', dt: '2WD', price: 3520000, eco: 15.2, disp: 2.5 },
      { pt: 'gas', dt: '4WD', price: 3756500, eco: 14.2, disp: 2.5 },
    ]},
    { name: 'L', rows: [
      { pt: 'gas', dt: '2WD', price: 4070000, eco: 15.2, disp: 2.5 },
      { pt: 'gas', dt: '4WD', price: 4306500, eco: 14.2, disp: 2.5 },
    ]},
  ],
});
addModel({
  maker: 'マツダ', model: 'CX-5（従来型）', maker_en: 'mazda', model_en: 'cx-5-kf',
  bodyType: 'suv', resaleTrend: 'standard',
  imageUrl: 'https://www.mazda.co.jp/content/dam/mazda/official/mazda-co-jp/cars/cx-5_kf/cx-5_kf/kx2/common/default_s.png',
  grades: [
    { name: '20S i Selection', rows: [
      { pt: 'gas', dt: '2WD', price: 2810500, eco: 15.6, disp: 2.0 },
      { pt: 'gas', dt: '4WD', price: 3041500, eco: 15.0, disp: 2.0 },
    ]},
    { name: '20S Black Selection', rows: [
      { pt: 'gas', dt: '2WD', price: 3140500, eco: 14.8, disp: 2.0 },
      { pt: 'gas', dt: '4WD', price: 3371500, eco: 15.0, disp: 2.0 },
    ]},
    { name: '25S Sports Appearance', rows: [
      { pt: 'gas', dt: '2WD', price: 3581600, eco: 14.2, disp: 2.5 },
      { pt: 'gas', dt: '4WD', price: 3812600, eco: 13.5, disp: 2.5 },
    ]},
    { name: 'XD i Selection', rows: [
      { pt: 'diesel', dt: '2WD', price: 3129500, eco: 19.0, disp: 2.2 },
      { pt: 'diesel', dt: '4WD', price: 3360500, eco: 18.0, disp: 2.2 },
    ]},
    { name: 'XD Black Selection', rows: [
      { pt: 'diesel', dt: '2WD', price: 3459500, eco: 19.0, disp: 2.2 },
      { pt: 'diesel', dt: '4WD', price: 3690500, eco: 18.0, disp: 2.2 },
    ]},
    { name: 'XD Sports Appearance', rows: [
      { pt: 'diesel', dt: '2WD', price: 3850000, eco: 18.5, disp: 2.2 },
      { pt: 'diesel', dt: '4WD', price: 4081000, eco: 18.0, disp: 2.2 },
    ]},
    { name: 'XD Drive Edition', rows: [
      { pt: 'diesel', dt: '2WD', price: 3901700, eco: 18.5, disp: 2.2 },
      { pt: 'diesel', dt: '4WD', price: 4132700, eco: 18.0, disp: 2.2 },
    ]},
  ],
});
addModel({
  maker: 'マツダ', model: 'CX-60', maker_en: 'mazda', model_en: 'cx-60',
  bodyType: 'suv', resaleTrend: 'standard',
  imageUrl: 'https://www.mazda.co.jp/content/dam/mazda/official/mazda-co-jp/cars/cx-60/cx-60/kh5/common/default_s.png',
  grades: [
    { name: '25S L Package', rows: [
      { pt: 'gas', dt: '2WD', price: 3828000, eco: 14.1, disp: 2.5 },
      { pt: 'gas', dt: '4WD', price: 4053500, eco: 13.0, disp: 2.5 },
    ]},
    { name: '25S Exclusive Mode', rows: [
      { pt: 'gas', dt: '2WD', price: 4130500, eco: 14.1, disp: 2.5 },
      { pt: 'gas', dt: '4WD', price: 4356000, eco: 13.0, disp: 2.5 },
    ]},
    { name: 'XD Drive Edition', rows: [
      { pt: 'diesel', dt: '2WD', price: 4303200, eco: 19.7, disp: 3.3 },
      { pt: 'diesel', dt: '4WD', price: 4528700, eco: 18.4, disp: 3.3 },
    ]},
    { name: 'XD Drive Edition Nappa Leather Package', rows: [
      { pt: 'diesel', dt: '2WD', price: 4598000, eco: 19.7, disp: 3.3 },
      { pt: 'diesel', dt: '4WD', price: 4823500, eco: 18.4, disp: 3.3 },
    ]},
    { name: 'XD Premium Sports', rows: [
      { pt: 'diesel', dt: '2WD', price: 4698100, eco: 19.7, disp: 3.3 },
      { pt: 'diesel', dt: '4WD', price: 4923600, eco: 18.4, disp: 3.3 },
    ]},
    { name: 'XD-HYBRID Drive Edition Nappa Leather Package', rows: [{ pt: 'diesel', dt: '4WD', price: 5340500, eco: 21.0, disp: 3.3 }]},
    { name: 'XD-HYBRID Drive Edition Burgundy Leather Package', rows: [{ pt: 'diesel', dt: '4WD', price: 5494500, eco: 21.0, disp: 3.3 }]},
    { name: 'XD-HYBRID Premium Sports', rows: [{ pt: 'diesel', dt: '4WD', price: 5703500, eco: 21.0, disp: 3.3 }]},
    { name: 'XD-HYBRID Premium Modern', rows: [{ pt: 'diesel', dt: '4WD', price: 5703500, eco: 21.0, disp: 3.3 }]},
    { name: 'PHEV Premium Sports', rows: [{ pt: 'phev', dt: '4WD', price: 6495500, eco: 14.3, disp: 2.5 }]},
    { name: 'PHEV Premium Modern', rows: [{ pt: 'phev', dt: '4WD', price: 6495500, eco: 14.3, disp: 2.5 }]},
  ],
});
addModel({
  maker: 'マツダ', model: 'CX-80', maker_en: 'mazda', model_en: 'cx-80',
  bodyType: 'suv', resaleTrend: 'standard',
  imageUrl: 'https://www.mazda.co.jp/content/dam/mazda/official/mazda-co-jp/cars/cx-80/cx-80/kl3/common/default_s.png',
  grades: [
    { name: 'XD Drive Edition', rows: [
      { pt: 'diesel', dt: '2WD', price: 4781700, eco: 18.2, disp: 3.3 },
      { pt: 'diesel', dt: '4WD', price: 5018200, eco: 16.8, disp: 3.3 },
    ]},
    { name: 'XD Drive Edition Nappa Leather Package', rows: [
      { pt: 'diesel', dt: '2WD', price: 5093000, eco: 18.2, disp: 3.3 },
      { pt: 'diesel', dt: '4WD', price: 5329500, eco: 16.8, disp: 3.3 },
    ]},
    { name: 'XD Premium Sports', rows: [
      { pt: 'diesel', dt: '2WD', price: 5447200, eco: 18.2, disp: 3.3 },
      { pt: 'diesel', dt: '4WD', price: 5683700, eco: 16.8, disp: 3.3 },
    ]},
    { name: 'XD-HYBRID Drive Edition Nappa Leather Package', rows: [{ pt: 'diesel', dt: '4WD', price: 5846500, eco: 19.1, disp: 3.3 }]},
    { name: 'XD-HYBRID Premium Sports', rows: [{ pt: 'diesel', dt: '4WD', price: 6347000, eco: 19.1, disp: 3.3 }]},
    { name: 'XD-HYBRID Premium Modern', rows: [{ pt: 'diesel', dt: '4WD', price: 6347000, eco: 19.1, disp: 3.3 }]},
    { name: 'PHEV Premium Sports', rows: [{ pt: 'phev', dt: '4WD', price: 7144500, eco: 12.9, disp: 2.5 }]},
    { name: 'PHEV Premium Modern', rows: [{ pt: 'phev', dt: '4WD', price: 7144500, eco: 12.9, disp: 2.5 }]},
  ],
});
addModel({
  maker: 'マツダ', model: 'MX-30 ROTARY-EV', maker_en: 'mazda', model_en: 'mx-30-rotaryev',
  bodyType: 'suv', resaleTrend: 'low',
  imageUrl: 'https://www.mazda.co.jp/content/dam/mazda/official/mazda-co-jp/cars/mx-30/mx-30rotaryev/dv3/common/default_s.png',
  grades: [
    { name: 'Rotary-EV', rows: [{ pt: 'phev', dt: '2WD', price: 4433000, eco: 15.4, disp: 0.8 }]},
    { name: 'Natural Monotone', rows: [{ pt: 'phev', dt: '2WD', price: 4983000, eco: 15.4, disp: 0.8 }]},
  ],
});
addModel({
  maker: 'マツダ', model: 'MAZDA2', maker_en: 'mazda', model_en: 'mazda2',
  bodyType: 'hatch', resaleTrend: 'standard',
  imageUrl: 'https://www.mazda.co.jp/content/dam/mazda/official/mazda-co-jp/cars/mazda2/mazda2/dj7/common/default_s.png',
  grades: [
    { name: '15C II', rows: [
      { pt: 'gas', dt: '2WD', price: 1720400, eco: 20.3, disp: 1.5 },
      { pt: 'gas', dt: '4WD', price: 1940400, eco: 18.1, disp: 1.5 },
    ]},
    { name: '15 BD i Selection II', rows: [
      { pt: 'gas', dt: '2WD', price: 1995400, eco: 20.3, disp: 1.5 },
      { pt: 'gas', dt: '4WD', price: 2215400, eco: 18.1, disp: 1.5 },
    ]},
    { name: '15 SPORT II', rows: [
      { pt: 'gas', dt: '2WD', price: 2192300, eco: 20.3, disp: 1.5 },
      { pt: 'gas', dt: '4WD', price: 2412300, eco: 18.1, disp: 1.5 },
    ]},
    { name: '15 SPORT＋', rows: [
      { pt: 'gas', dt: '2WD', price: 2281400, eco: 20.3, disp: 1.5 },
      { pt: 'gas', dt: '4WD', price: 2501400, eco: 18.1, disp: 1.5 },
    ]},
  ],
});
addModel({
  maker: 'マツダ', model: 'MAZDA3 FASTBACK', maker_en: 'mazda', model_en: 'mazda3-fastback',
  bodyType: 'hatch', resaleTrend: 'standard',
  imageUrl: 'https://www.mazda.co.jp/content/dam/mazda/official/mazda-co-jp/cars/mazda3/mazda3-fastback/bf7/common/default_s.png',
  grades: [
    { name: '15C', rows: [{ pt: 'gas', dt: '2WD', price: 2365000, eco: 16.6, disp: 1.5 }]},
    { name: '15S', rows: [{ pt: 'gas', dt: '2WD', price: 2530000, eco: 16.6, disp: 1.5 }]},
    { name: '25S', rows: [
      { pt: 'gas', dt: '2WD', price: 3058000, eco: 17.0, disp: 2.5 },
      { pt: 'gas', dt: '4WD', price: 3294500, eco: 14.6, disp: 2.5 },
    ]},
    { name: '25L', rows: [
      { pt: 'gas', dt: '2WD', price: 3190000, eco: 17.0, disp: 2.5 },
      { pt: 'gas', dt: '4WD', price: 3426500, eco: 14.6, disp: 2.5 },
    ]},
    { name: 'X Touring', rows: [{ pt: 'gas', dt: '4WD', price: 4070000, eco: 16.7, disp: 2.0 }]},
  ],
});
addModel({
  maker: 'マツダ', model: 'MAZDA3 SEDAN', maker_en: 'mazda', model_en: 'mazda3-sedan',
  bodyType: 'sedan', resaleTrend: 'standard',
  imageUrl: 'https://www.mazda.co.jp/content/dam/mazda/official/mazda-co-jp/cars/mazda3/mazda3-sedan/bs7/common/default_s.png',
  grades: [
    { name: '20S', rows: [{ pt: 'gas', dt: '2WD', price: 2750000, eco: 16.7, disp: 2.0 }]},
    { name: '25L', rows: [{ pt: 'gas', dt: '2WD', price: 3190000, eco: 15.9, disp: 2.5 }]},
  ],
});
addModel({
  maker: 'マツダ', model: 'MAZDA ROADSTER', maker_en: 'mazda', model_en: 'roadster',
  bodyType: 'hatch', resaleTrend: 'standard',
  imageUrl: 'https://www.mazda.co.jp/content/dam/mazda/official/mazda-co-jp/cars/roadster/roadster/rs9/common/default_s.png',
  grades: [
    { name: 'S', rows: [{ pt: 'gas', dt: '2WD', price: 2959000, eco: 16.9, disp: 1.5 }]},
    { name: 'S Special Package', rows: [{ pt: 'gas', dt: '2WD', price: 3267000, eco: 17.3, disp: 1.5 }]},
    { name: 'S Leather Package', rows: [{ pt: 'gas', dt: '2WD', price: 3674000, eco: 17.3, disp: 1.5 }]},
    { name: 'S Leather Package V Selection', rows: [{ pt: 'gas', dt: '2WD', price: 3729000, eco: 17.3, disp: 1.5 }]},
    { name: 'PS', rows: [{ pt: 'gas', dt: '2WD', price: 3663000, eco: 16.9, disp: 1.5 }]},
    { name: 'RS', rows: [{ pt: 'gas', dt: '2WD', price: 3740000, eco: 16.9, disp: 1.5 }]},
  ],
});
addModel({
  maker: 'マツダ', model: 'MAZDA ROADSTER RF', maker_en: 'mazda', model_en: 'roadster-rf',
  bodyType: 'hatch', resaleTrend: 'standard',
  imageUrl: 'https://www.mazda.co.jp/content/dam/mazda/official/mazda-co-jp/cars/roadster/roadsterrf/rf9/common/default_s.png',
  grades: [
    { name: 'RF S', rows: [{ pt: 'gas', dt: '2WD', price: 3883000, eco: 15.9, disp: 2.0 }]},
    { name: 'RF VS', rows: [{ pt: 'gas', dt: '2WD', price: 4246000, eco: 15.9, disp: 2.0 }]},
    { name: 'RF RS', rows: [{ pt: 'gas', dt: '2WD', price: 4367000, eco: 15.3, disp: 2.0 }]},
  ],
});
addModel({
  maker: 'マツダ', model: 'CX-3', maker_en: 'mazda', model_en: 'cx-3',
  bodyType: 'suv', resaleTrend: 'standard',
  imageUrl: 'https://www.mazda.co.jp/content/dam/mazda/official/mazda-co-jp/cars/cx-3/cx-3/dkx/common/default_s.png',
  grades: [
    { name: '15S Urban Dresser II', rows: [
      { pt: 'gas', dt: '2WD', price: 2704900, eco: 17.0, disp: 1.5 },
      { pt: 'gas', dt: '4WD', price: 2946900, eco: 15.7, disp: 1.5 },
    ]},
    { name: 'XD Vivid Monotone II', rows: [
      { pt: 'diesel', dt: '2WD', price: 3315400, eco: 20.0, disp: 1.8 },
      { pt: 'diesel', dt: '4WD', price: 3557400, eco: 19.0, disp: 1.8 },
    ]},
  ],
});
addSingle({ maker: 'マツダ', model: 'CAROL', maker_en: 'mazda', model_en: 'carol', grade: '標準', pt: 'gas', dt: '', price: 1222100, eco: 26.0, disp: 0.66, isKei: true, bodyType: 'kei', resaleTrend: 'kei', imageUrl: 'https://www.mazda.co.jp/content/dam/mazda/official/mazda-co-jp/cars/carol/carol/hb5/common/default_s.png' });
addSingle({ maker: 'マツダ', model: 'FLAIR', maker_en: 'mazda', model_en: 'flair', grade: '標準', pt: 'gas', dt: '', price: 1455300, eco: 24.0, disp: 0.66, isKei: true, bodyType: 'kei', resaleTrend: 'kei', imageUrl: 'https://www.mazda.co.jp/content/dam/mazda/official/mazda-co-jp/cars/flair/flair/mjx/common/default_s.png' });

// ============================================================
// SUBARU (full grade expansion, data cleanly available)
// ============================================================
addModel({
  maker: 'スバル', model: 'フォレスター', maker_en: 'subaru', model_en: 'forester',
  bodyType: 'suv', resaleTrend: 'high',
  imageUrl: 'https://www.subaru.jp/assets/images/img_lineup_selecter_forester_2025.webp',
  grades: [
    { name: 'Touring', rows: [{ pt: 'gas', dt: 'AWD', price: 3850000, eco: 13.6, disp: 1.8 }]},
    { name: 'SPORT EX', rows: [{ pt: 'gas', dt: 'AWD', price: 4191000, eco: 13.6, disp: 1.8 }]},
    { name: 'SPORT EX Black Selection', rows: [{ pt: 'gas', dt: 'AWD', price: 4301000, eco: 13.6, disp: 1.8 }]},
    { name: 'Touring EX', rows: [{ pt: 'gas', dt: 'AWD', price: 3993000, eco: 13.6, disp: 1.8 }]},
    { name: 'X-BREAK S:HEV', rows: [{ pt: 'hv', dt: 'AWD', price: 4378000, eco: 19.1, disp: 2.0 }]},
    { name: 'X-BREAK S:HEV EX', rows: [{ pt: 'hv', dt: 'AWD', price: 4521000, eco: 19.1, disp: 2.0 }]},
    { name: 'Premium S:HEV EX', rows: [{ pt: 'hv', dt: 'AWD', price: 4642000, eco: 18.5, disp: 2.0 }]},
  ],
});

addModel({
  maker: 'スバル', model: 'クロストレック', maker_en: 'subaru', model_en: 'crosstrek',
  bodyType: 'suv', resaleTrend: 'standard',
  imageUrl: 'https://www.subaru.jp/assets/images/img_lineup_selecter_crosstrek.webp',
  grades: [
    { name: 'Touring', rows: [
      { pt: 'hv', dt: 'FWD', price: 3014000, eco: 16.4, disp: 2.0 },
      { pt: 'hv', dt: 'AWD', price: 3234000, eco: 15.8, disp: 2.0 },
    ]},
    { name: 'Limited', rows: [
      { pt: 'hv', dt: 'FWD', price: 3234000, eco: 16.4, disp: 2.0 },
      { pt: 'hv', dt: 'AWD', price: 3448500, eco: 15.8, disp: 2.0 },
    ]},
    { name: 'Limited Black', rows: [
      { pt: 'hv', dt: 'FWD', price: 3234000, eco: 16.4, disp: 2.0 },
      { pt: 'hv', dt: 'AWD', price: 3448500, eco: 15.8, disp: 2.0 },
    ]},
    { name: 'Limited Style Edition', rows: [
      { pt: 'hv', dt: 'FWD', price: 3355000, eco: 16.4, disp: 2.0 },
      { pt: 'hv', dt: 'AWD', price: 3569500, eco: 15.8, disp: 2.0 },
    ]},
    { name: 'Premium S:HEV', rows: [{ pt: 'hv', dt: 'AWD', price: 3833500, eco: 18.9, disp: 2.0 }]},
    { name: 'Premium S:HEV EX', rows: [{ pt: 'hv', dt: 'AWD', price: 4053500, eco: 18.9, disp: 2.0 }]},
  ],
});

addModel({
  maker: 'スバル', model: 'インプレッサ', maker_en: 'subaru', model_en: 'impreza',
  bodyType: 'hatch', resaleTrend: 'standard',
  imageUrl: 'https://www.subaru.jp/assets/images/img_lineup_selecter_impreza.webp',
  grades: [
    { name: 'ST Smart Edition', rows: [
      { pt: 'gas', dt: 'FWD', price: 2953500, eco: 14.0, disp: 2.0 },
      { pt: 'gas', dt: 'AWD', price: 3168000, eco: 13.6, disp: 2.0 },
    ]},
    { name: 'ST Style Edition', rows: [
      { pt: 'gas', dt: 'FWD', price: 3096500, eco: 14.0, disp: 2.0 },
      { pt: 'gas', dt: 'AWD', price: 3311000, eco: 13.6, disp: 2.0 },
    ]},
    { name: 'ST Black Selection', rows: [
      { pt: 'gas', dt: 'FWD', price: 3058000, eco: 14.0, disp: 2.0 },
      { pt: 'gas', dt: 'AWD', price: 3272500, eco: 13.6, disp: 2.0 },
    ]},
    { name: 'ST STI Performance Edition', rows: [{ pt: 'gas', dt: 'AWD', price: 3514500, eco: 13.6, disp: 2.0 }]},
    { name: 'ST-H', rows: [
      { pt: 'hv', dt: 'FWD', price: 3157000, eco: 16.6, disp: 2.0 },
      { pt: 'hv', dt: 'AWD', price: 3371500, eco: 16.0, disp: 2.0 },
    ]},
    { name: 'ST-H Style Edition', rows: [
      { pt: 'hv', dt: 'FWD', price: 3300000, eco: 16.6, disp: 2.0 },
      { pt: 'hv', dt: 'AWD', price: 3514500, eco: 16.0, disp: 2.0 },
    ]},
    { name: 'ST-H STI Performance Edition', rows: [{ pt: 'hv', dt: 'AWD', price: 3718000, eco: 16.0, disp: 2.0 }]},
  ],
});

addModel({
  maker: 'スバル', model: 'レヴォーグ レイバック', maker_en: 'subaru', model_en: 'levorg-layback',
  bodyType: 'suv', resaleTrend: 'standard',
  imageUrl: 'https://www.subaru.jp/assets/images/img_lineup_selecter_layback.webp',
  grades: [
    { name: 'Limited EX', rows: [{ pt: 'gas', dt: 'AWD', price: 4059000, eco: 14.1, disp: 1.8 }]},
    { name: 'Black Selection', rows: [{ pt: 'gas', dt: 'AWD', price: 4246000, eco: 14.1, disp: 1.8 }]},
  ],
});

addModel({
  maker: 'スバル', model: 'レヴォーグ', maker_en: 'subaru', model_en: 'levorg',
  bodyType: 'sedan', resaleTrend: 'standard',
  imageUrl: 'https://www.subaru.jp/assets/images/img_lineup_selecter_levorg.webp',
  grades: [
    { name: 'Smart Edition EX', rows: [{ pt: 'gas', dt: 'AWD', price: 3630000, eco: 13.8, disp: 1.8 }]},
    { name: 'V-SPORT', rows: [{ pt: 'gas', dt: 'AWD', price: 3685000, eco: 13.8, disp: 1.8 }]},
    { name: 'GT-H EX', rows: [{ pt: 'gas', dt: 'AWD', price: 3795000, eco: 13.8, disp: 1.8 }]},
    { name: 'STI Sport EX', rows: [{ pt: 'gas', dt: 'AWD', price: 4411000, eco: 13.8, disp: 1.8 }]},
    { name: 'STI Sport R-Black Limited', rows: [{ pt: 'gas', dt: 'AWD', price: 4686000, eco: 13.8, disp: 1.8 }]},
  ],
});

addModel({
  maker: 'スバル', model: 'WRX S4', maker_en: 'subaru', model_en: 'wrx-s4',
  bodyType: 'sedan', resaleTrend: 'standard',
  imageUrl: 'https://www.subaru.jp/assets/images/img_lineup_selecter_wrxs4.webp',
  grades: [
    { name: 'GT-H EX', rows: [{ pt: 'gas', dt: 'AWD', price: 4477000, eco: 10.8, disp: 2.4 }]},
    { name: 'STI Sport R EX', rows: [{ pt: 'gas', dt: 'AWD', price: 5027000, eco: 10.7, disp: 2.4 }]},
    { name: 'STI Sport R-Black Limited', rows: [{ pt: 'gas', dt: 'AWD', price: 5302000, eco: 10.7, disp: 2.4 }]},
  ],
});

addModel({
  maker: 'スバル', model: 'SUBARU BRZ', maker_en: 'subaru', model_en: 'brz',
  bodyType: 'hatch', resaleTrend: 'standard',
  imageUrl: 'https://www.subaru.jp/assets/images/img_lineup_selecter_brz.webp',
  grades: [
    { name: 'R', rows: [
      { pt: 'gas', dt: 'MT', price: 3377000, eco: 12.0, disp: 2.4 },
      { pt: 'gas', dt: 'AT', price: 3410000, eco: 11.8, disp: 2.4 },
    ]},
    { name: 'S', rows: [
      { pt: 'gas', dt: 'MT', price: 3564000, eco: 11.9, disp: 2.4 },
      { pt: 'gas', dt: 'AT', price: 3597000, eco: 11.7, disp: 2.4 },
    ]},
    { name: 'STI Sport', rows: [
      { pt: 'gas', dt: 'MT', price: 3839000, eco: 11.9, disp: 2.4 },
      { pt: 'gas', dt: 'AT', price: 3872000, eco: 11.7, disp: 2.4 },
    ]},
  ],
});

addModel({
  maker: 'スバル', model: 'ソルテラ', maker_en: 'subaru', model_en: 'solterra',
  bodyType: 'suv', resaleTrend: 'low',
  imageUrl: 'https://www.subaru.jp/assets/images/img_lineup_selecter_solterra.webp',
  grades: [
    { name: 'ET-SS', rows: [
      { pt: 'ev', dt: 'FWD', price: 5170000, eco: +(1000/126).toFixed(2), disp: 0 },
      { pt: 'ev', dt: 'AWD', price: 5610000, eco: +(1000/126).toFixed(2), disp: 0 },
    ]},
    { name: 'ET-HS', rows: [{ pt: 'ev', dt: 'AWD', price: 6050000, eco: +(1000/126).toFixed(2), disp: 0 }]},
  ],
});

addModel({
  maker: 'スバル', model: 'レックス', maker_en: 'subaru', model_en: 'rex',
  bodyType: 'kei', resaleTrend: 'kei', isKei: true,
  imageUrl: 'https://www.subaru.jp/assets/images/img_lineup_selecter_rex.webp',
  grades: [
    { name: 'G', rows: [
      { pt: 'gas', dt: '2WD', price: 1910700, eco: 20.7, disp: 0.66 },
      { pt: 'gas', dt: '4WD', price: 2187900, eco: 17.4, disp: 0.66 },
    ]},
    { name: 'Z', rows: [
      { pt: 'gas', dt: '2WD', price: 2274500, eco: 20.7, disp: 0.66 },
      { pt: 'gas', dt: '4WD', price: 2511300, eco: 17.4, disp: 0.66 },
    ]},
    { name: 'G HYBRID', rows: [{ pt: 'hv', dt: '2WD', price: 2216500, eco: 28.0, disp: 0.66 }]},
    { name: 'Z HYBRID', rows: [{ pt: 'hv', dt: '2WD', price: 2608100, eco: 28.0, disp: 0.66 }]},
  ],
});

addModel({
  maker: 'スバル', model: 'ジャスティ', maker_en: 'subaru', model_en: 'justy',
  bodyType: 'minivan', resaleTrend: 'standard',
  imageUrl: 'https://www.subaru.jp/assets/images/img_lineup_selecter_justy.webp',
  grades: [
    { name: 'JUSTY', rows: [
      { pt: 'gas', dt: '2WD', price: 2169200, eco: 18.4, disp: 1.0 },
      { pt: 'gas', dt: '4WD', price: 2369400, eco: 16.8, disp: 1.0 },
    ]},
  ],
});

// ============================================================
// MITSUBISHI
// ============================================================
addModel({
  maker: '三菱', model: 'アウトランダーPHEV', maker_en: 'mitsubishi', model_en: 'outlander-phev',
  bodyType: 'suv', resaleTrend: 'standard',
  imageUrl: 'https://www.mitsubishi-motors.co.jp/assets/img/car/outlander_phev.png',
  grades: [
    { name: 'M', rows: [{ pt: 'phev', dt: '4WD', price: 5369100, eco: 17.6, disp: 2.4 }]},
    { name: 'G', rows: [{ pt: 'phev', dt: '4WD', price: 5985100, eco: 17.2, disp: 2.4 }]},
    { name: 'P', rows: [{ pt: 'phev', dt: '4WD', price: 6419600, eco: 17.2, disp: 2.4 }]},
    { name: 'P Executive Package', rows: [{ pt: 'phev', dt: '4WD', price: 6700100, eco: 17.2, disp: 2.4 }]},
    { name: 'BLACK Edition', rows: [{ pt: 'phev', dt: '4WD', price: 6810100, eco: 17.2, disp: 2.4 }]},
  ],
});
addModel({
  maker: '三菱', model: 'eKクロス EV', maker_en: 'mitsubishi', model_en: 'ek-x-ev',
  bodyType: 'kei', resaleTrend: 'kei', isEvKei: true,
  imageUrl: 'https://www.mitsubishi-motors.co.jp/assets/img/car/ek_x_ev.png',
  grades: [
    { name: 'G', rows: [{ pt: 'ev', dt: '2WD', price: 2662000, eco: +(1000/124).toFixed(2), disp: 0 }]},
    { name: 'P', rows: [{ pt: 'ev', dt: '2WD', price: 3214200, eco: +(1000/124).toFixed(2), disp: 0 }]},
  ],
});
addModel({
  maker: '三菱', model: 'エクリプス クロス', maker_en: 'mitsubishi', model_en: 'eclipse-cross',
  bodyType: 'suv', resaleTrend: 'standard',
  imageUrl: 'https://www.mitsubishi-motors.co.jp/assets/img/car/eclipse_cross.png',
  grades: [
    { name: 'G（ガソリン）', rows: [
      { pt: 'gas', dt: '2WD', price: 3118500, eco: 13.4, disp: 1.5 },
      { pt: 'gas', dt: '4WD', price: 3338500, eco: 12.4, disp: 1.5 },
    ]},
    { name: 'BLACK Edition（ガソリン）', rows: [
      { pt: 'gas', dt: '2WD', price: 3300000, eco: 13.4, disp: 1.5 },
      { pt: 'gas', dt: '4WD', price: 3520000, eco: 12.4, disp: 1.5 },
    ]},
    { name: 'P（ガソリン）', rows: [
      { pt: 'gas', dt: '2WD', price: 3300000, eco: 13.4, disp: 1.5 },
      { pt: 'gas', dt: '4WD', price: 3520000, eco: 12.4, disp: 1.5 },
    ]},
  ],
});
addModel({
  maker: '三菱', model: 'デリカD:5', maker_en: 'mitsubishi', model_en: 'delica-d5',
  bodyType: 'minivan', resaleTrend: 'standard',
  imageUrl: 'https://www.mitsubishi-motors.co.jp/assets/img/car/delica_d5.png',
  grades: [
    { name: 'P', rows: [{ pt: 'diesel', dt: '4WD', price: 4944500, eco: 12.9, disp: 2.3 }]},
    { name: 'G-Power Package', rows: [{ pt: 'diesel', dt: '4WD', price: 4746500, eco: 12.9, disp: 2.3 }]},
    { name: 'G', rows: [{ pt: 'diesel', dt: '4WD', price: 4510000, eco: 12.9, disp: 2.3 }]},
  ],
});
addModel({
  maker: '三菱', model: 'トライトン', maker_en: 'mitsubishi', model_en: 'triton',
  bodyType: 'suv', resaleTrend: 'standard',
  imageUrl: 'https://www.mitsubishi-motors.co.jp/assets/img/car/triton.png',
  grades: [
    { name: 'GSR', rows: [{ pt: 'diesel', dt: '4WD', price: 5518700, eco: 11.3, disp: 2.4 }]},
    { name: 'BLACK Edition', rows: [{ pt: 'diesel', dt: '4WD', price: 5098500, eco: 11.3, disp: 2.4 }]},
    { name: 'GLS', rows: [{ pt: 'diesel', dt: '4WD', price: 4988500, eco: 11.3, disp: 2.4 }]},
  ],
});
addModel({
  maker: '三菱', model: 'デリカD:2', maker_en: 'mitsubishi', model_en: 'delica-d2',
  bodyType: 'minivan', resaleTrend: 'standard',
  imageUrl: 'https://www.mitsubishi-motors.co.jp/assets/img/car/delica_d2.png',
  grades: [
    { name: 'HYBRID MZ 全方位カメラ付ナビパッケージ', rows: [
      { pt: 'hv', dt: '2WD', price: 2517900, eco: 22.0, disp: 1.2 },
      { pt: 'hv', dt: '4WD', price: 2643300, eco: 20.7, disp: 1.2 },
    ]},
    { name: 'CUSTOM HYBRID MV', rows: [{ pt: 'hv', dt: '2WD', price: 2352900, eco: 22.0, disp: 1.2 }]},
    { name: 'HYBRID MX', rows: [
      { pt: 'hv', dt: '2WD', price: 2101000, eco: 22.0, disp: 1.2 },
      { pt: 'hv', dt: '4WD', price: 2226400, eco: 20.7, disp: 1.2 },
    ]},
  ],
});
addModel({
  maker: '三菱', model: 'eKクロス', maker_en: 'mitsubishi', model_en: 'ek-x',
  bodyType: 'kei', resaleTrend: 'kei', isKei: true,
  imageUrl: 'https://www.mitsubishi-motors.co.jp/assets/img/car/ek_x.png',
  grades: [
    { name: 'T Premium', rows: [
      { pt: 'gas', dt: '2WD', price: 2093300, eco: 21.5, disp: 0.66 },
      { pt: 'gas', dt: '4WD', price: 2225300, eco: 19.4, disp: 0.66 },
    ]},
    { name: 'G Premium', rows: [
      { pt: 'gas', dt: '2WD', price: 1999800, eco: 23.2, disp: 0.66 },
      { pt: 'gas', dt: '4WD', price: 2131800, eco: 21.0, disp: 0.66 },
    ]},
    { name: 'T', rows: [
      { pt: 'gas', dt: '2WD', price: 1950300, eco: 21.5, disp: 0.66 },
      { pt: 'gas', dt: '4WD', price: 2082300, eco: 19.4, disp: 0.66 },
    ]},
    { name: 'G', rows: [
      { pt: 'gas', dt: '2WD', price: 1856800, eco: 23.2, disp: 0.66 },
      { pt: 'gas', dt: '4WD', price: 1988800, eco: 21.0, disp: 0.66 },
    ]},
  ],
});
addModel({
  maker: '三菱', model: 'eKワゴン', maker_en: 'mitsubishi', model_en: 'ek-wagon',
  bodyType: 'kei', resaleTrend: 'kei', isKei: true,
  imageUrl: 'https://www.mitsubishi-motors.co.jp/assets/img/car/ek_wagon.png',
  grades: [
    { name: 'G', rows: [
      { pt: 'gas', dt: '2WD', price: 1642300, eco: 23.2, disp: 0.66 },
      { pt: 'gas', dt: '4WD', price: 1774300, eco: 21.0, disp: 0.66 },
    ]},
    { name: 'M', rows: [
      { pt: 'gas', dt: '2WD', price: 1543300, eco: 23.2, disp: 0.66 },
      { pt: 'gas', dt: '4WD', price: 1691800, eco: 21.0, disp: 0.66 },
    ]},
  ],
});
addModel({
  maker: '三菱', model: 'デリカミニ', maker_en: 'mitsubishi', model_en: 'delica-mini',
  bodyType: 'kei', resaleTrend: 'kei', isKei: true,
  imageUrl: 'https://www.mitsubishi-motors.co.jp/assets/img/car/delica_mini.png',
  grades: [
    { name: 'T Premium', rows: [
      { pt: 'gas', dt: '2WD', price: 2219800, eco: 19.5, disp: 0.66 },
      { pt: 'gas', dt: '4WD', price: 2387000, eco: 17.8, disp: 0.66 },
    ]},
    { name: 'T', rows: [
      { pt: 'gas', dt: '2WD', price: 2042700, eco: 19.5, disp: 0.66 },
      { pt: 'gas', dt: '4WD', price: 2258300, eco: 17.8, disp: 0.66 },
    ]},
    { name: 'G Premium', rows: [
      { pt: 'gas', dt: '2WD', price: 2129600, eco: 21.0, disp: 0.66 },
      { pt: 'gas', dt: '4WD', price: 2296800, eco: 18.8, disp: 0.66 },
    ]},
    { name: 'G', rows: [
      { pt: 'gas', dt: '2WD', price: 1964600, eco: 21.0, disp: 0.66 },
      { pt: 'gas', dt: '4WD', price: 2179100, eco: 18.8, disp: 0.66 },
    ]},
  ],
});
addModel({
  maker: '三菱', model: 'eKスペース', maker_en: 'mitsubishi', model_en: 'ek-space',
  bodyType: 'kei', resaleTrend: 'kei', isKei: true,
  imageUrl: 'https://www.mitsubishi-motors.co.jp/assets/img/car/ek_space.png',
  grades: [
    { name: 'G', rows: [
      { pt: 'gas', dt: '2WD', price: 1809500, eco: 21.0, disp: 0.66 },
      { pt: 'gas', dt: '4WD', price: 1945900, eco: 18.8, disp: 0.66 },
    ]},
    { name: 'M', rows: [
      { pt: 'gas', dt: '2WD', price: 1749000, eco: 21.0, disp: 0.66 },
      { pt: 'gas', dt: '4WD', price: 1879900, eco: 18.8, disp: 0.66 },
    ]},
  ],
});

// ============================================================
// GENERATE
// ============================================================
FUEL.gas_premium = 'premium';
PT_LABEL.gas_premium = 'ハイオク';

const out = [];
const seenIds = new Set();

for (const m of models) {
  for (const g of m.grades) {
    for (const r of g.rows) {
      const isEv = r.pt === 'ev' && !m.isEvKei;
      const isEvKei = r.pt === 'ev' && m.isEvKei;
      const taxClass = taxClassFor(r.disp, !!m.isKei, isEvKei, isEv);
      const fuelType = FUEL[r.pt];
      const dtPart = r.dt ? `・${r.dt}` : '';
      const gradeLabel = `${g.name}（${PT_LABEL[r.pt]}${dtPart}）`;
      let id = `${m.maker_en}-${m.model_en}-${slug(g.name)}-${r.pt}-${slug(r.dt || 'std')}`;
      let n = 2;
      while (seenIds.has(id)) { id = `${m.maker_en}-${m.model_en}-${slug(g.name)}-${r.pt}-${slug(r.dt || 'std')}-${n}`; n++; }
      seenIds.add(id);
      out.push({
        id,
        maker: m.maker,
        model: m.model,
        grade: gradeLabel,
        price: r.price,
        fuelType,
        economy: typeof r.eco === 'string' ? parseFloat(r.eco) : r.eco,
        taxClass,
        resaleTrend: m.resaleTrend,
        maintBase: 10000,
        shakenCost: 150000,
        bodyType: m.bodyType,
        imageUrl: m.imageUrl,
      });
    }
  }
}

fs.writeFileSync(
  path.join(__dirname, '..', 'car-fleet-7brands.json'),
  JSON.stringify(out, null, 2) + '\n'
);
console.log('Generated', out.length, 'entries');
