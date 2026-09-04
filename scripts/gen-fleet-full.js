// Generates car-fleet-toyota-honda-full.json (all grades x powertrain x drivetrain)
const fs = require('fs');

const FUEL = { hv: 'regular', gas: 'regular', phev: 'regular', ev: 'ev' };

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
  return String(s)
    .toLowerCase()
    .replace(/[・"“”]/g, '')
    .replace(/[×]/g, 'x')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

const models = [];

function addModel(def) {
  models.push(def);
}

// ===================== TOYOTA =====================

addModel({
  maker: 'トヨタ', model: 'ヤリス', maker_en: 'toyota', model_en: 'yaris',
  bodyType: 'hatch', resaleTrend: 'high',
  imageUrl: 'https://toyota.jp/tcv/resources/yaris/001_p_015/images/assy/3t3/mxph14-ahxeb_0_30.png',
  grades: [
    { name: 'Z', rows: [
      { pt: 'hv', dt: '2WD', price: 2669700, eco: 35.4, disp: 1.5 },
      { pt: 'hv', dt: 'E-Four', price: 2884200, eco: 30.2, disp: 1.5 },
      { pt: 'gas', dt: '2WD(CVT)', price: 2301200, eco: 20.3, disp: 1.5 },
      { pt: 'gas', dt: '4WD(CVT)', price: 2515700, eco: 18.6, disp: 1.5 },
      { pt: 'gas', dt: '2WD(6MT)', price: 2197800, eco: 19.1, disp: 1.5 },
    ]},
    { name: 'G', rows: [
      { pt: 'hv', dt: '2WD', price: 2445300, eco: 35.8, disp: 1.5 },
      { pt: 'hv', dt: 'E-Four', price: 2669700, eco: 30.2, disp: 1.5 },
      { pt: 'gas', dt: '2WD(CVT)1.5L', price: 2072400, eco: 20.0, disp: 1.5 },
      { pt: 'gas', dt: '4WD(CVT)1.5L', price: 2286900, eco: 18.6, disp: 1.5 },
      { pt: 'gas', dt: '2WD(6MT)1.5L', price: 1996500, eco: 19.1, disp: 1.5 },
      { pt: 'gas', dt: '2WD(CVT)1.0L', price: 1921700, eco: 20.2, disp: 1.0 },
    ]},
    { name: 'X', rows: [
      { pt: 'hv', dt: '2WD', price: 2249500, eco: 36.0, disp: 1.5 },
      { pt: 'hv', dt: 'E-Four', price: 2473900, eco: 30.2, disp: 1.5 },
      { pt: 'gas', dt: '2WD(CVT)1.5L', price: 1848000, eco: 20.3, disp: 1.5 },
      { pt: 'gas', dt: '4WD(CVT)1.5L', price: 2061400, eco: 18.6, disp: 1.5 },
      { pt: 'gas', dt: '2WD(6MT)1.5L', price: 1771000, eco: 19.1, disp: 1.5 },
      { pt: 'gas', dt: '2WD(CVT)1.0L', price: 1697300, eco: 20.2, disp: 1.0 },
    ]},
  ],
});

addModel({
  maker: 'トヨタ', model: 'ヤリス クロス', maker_en: 'toyota', model_en: 'yariscross',
  bodyType: 'suv', resaleTrend: 'high',
  imageUrl: 'https://toyota.jp/tcv/resources/yariscross/001_p_012/images/assy/4v6/mxpj10-bhxgb(r)_0_30.png',
  grades: [
    { name: 'Z Adventure', rows: [
      { pt: 'hv', dt: '2WD', price: 3107500, eco: 27.8, disp: 1.5 },
      { pt: 'hv', dt: 'E-Four', price: 3355000, eco: 26.0, disp: 1.5 },
      { pt: 'gas', dt: '2WD', price: 2736800, eco: 17.9, disp: 1.5 },
      { pt: 'gas', dt: '4WD', price: 2984300, eco: 16.7, disp: 1.5 },
    ]},
    { name: 'Z', rows: [
      { pt: 'hv', dt: '2WD', price: 2992000, eco: 27.8, disp: 1.5 },
      { pt: 'hv', dt: 'E-Four', price: 3239500, eco: 26.0, disp: 1.5 },
      { pt: 'gas', dt: '2WD', price: 2621300, eco: 17.9, disp: 1.5 },
      { pt: 'gas', dt: '4WD', price: 2868800, eco: 16.7, disp: 1.5 },
    ]},
    { name: 'G', rows: [
      { pt: 'hv', dt: '2WD', price: 2712600, eco: 30.2, disp: 1.5 },
      { pt: 'hv', dt: 'E-Four', price: 2960100, eco: 28.1, disp: 1.5 },
      { pt: 'gas', dt: '2WD', price: 2341900, eco: 18.8, disp: 1.5 },
      { pt: 'gas', dt: '4WD', price: 2589400, eco: 17.6, disp: 1.5 },
    ]},
    { name: 'X', rows: [
      { pt: 'hv', dt: '2WD', price: 2510200, eco: 30.8, disp: 1.5 },
      { pt: 'hv', dt: 'E-Four', price: 2757700, eco: 28.6, disp: 1.5 },
      { pt: 'gas', dt: '2WD', price: 2126300, eco: 18.9, disp: 1.5 },
      { pt: 'gas', dt: '4WD', price: 2373800, eco: 17.6, disp: 1.5 },
    ]},
    { name: 'GR SPORT', rows: [
      { pt: 'hv', dt: '2WD', price: 3169100, eco: 26.8, disp: 1.5 },
      { pt: 'gas', dt: '2WD', price: 2789600, eco: 17.6, disp: 1.5 },
    ]},
  ],
});

addModel({
  maker: 'トヨタ', model: 'カローラ', maker_en: 'toyota', model_en: 'corolla',
  bodyType: 'sedan', resaleTrend: 'standard',
  imageUrl: 'https://toyota.jp/tcv/resources/corolla/002_p_013/images/assy/089/zwe219-aexgb_0_30.png',
  grades: [
    { name: '特別仕様車 ACTIVE SPORT', rows: [
      { pt: 'hv', dt: '2WD', price: 3231800, eco: 27.3, disp: 1.8 },
      { pt: 'hv', dt: 'E-Four', price: 3446300, eco: 25.3, disp: 1.8 },
    ]},
    { name: 'W×B', rows: [
      { pt: 'hv', dt: '2WD', price: 3128400, eco: 27.3, disp: 1.8 },
      { pt: 'hv', dt: 'E-Four', price: 3342900, eco: 25.3, disp: 1.8 },
    ]},
    { name: 'G', rows: [
      { pt: 'hv', dt: '2WD', price: 2745600, eco: 29.8, disp: 1.8 },
      { pt: 'hv', dt: 'E-Four', price: 2960100, eco: 28.1, disp: 1.8 },
    ]},
    { name: 'X', rows: [
      { pt: 'hv', dt: '2WD', price: 2380400, eco: 29.1, disp: 1.8 },
      { pt: 'hv', dt: 'E-Four', price: 2594900, eco: 27.1, disp: 1.8 },
    ]},
  ],
});

addModel({
  maker: 'トヨタ', model: 'カローラ クロス', maker_en: 'toyota', model_en: 'corollacross',
  bodyType: 'suv', resaleTrend: 'standard',
  imageUrl: 'https://toyota.jp/tcv/resources/corollacross/001_p_005/images/assy/m21/zvg13-rhxeb(a)_0_30.png',
  grades: [
    { name: 'Z Adventure', rows: [
      { pt: 'hv', dt: '2WD', price: 3663000, eco: 26.4, disp: 1.8 },
      { pt: 'hv', dt: 'E-Four', price: 3921500, eco: 24.6, disp: 1.8 },
    ]},
    { name: 'GR SPORT', rows: [
      { pt: 'hv', dt: 'E-Four', price: 4077700, eco: 23.3, disp: 2.0 },
    ]},
    { name: 'Z', rows: [
      { pt: 'hv', dt: '2WD', price: 3613500, eco: 26.4, disp: 1.8 },
      { pt: 'hv', dt: 'E-Four', price: 3872000, eco: 24.6, disp: 1.8 },
    ]},
    { name: 'S', rows: [
      { pt: 'hv', dt: '2WD', price: 2981000, eco: 26.4, disp: 1.8 },
      { pt: 'hv', dt: 'E-Four', price: 3239500, eco: 24.6, disp: 1.8 },
    ]},
  ],
});

addModel({
  maker: 'トヨタ', model: 'アクア', maker_en: 'toyota', model_en: 'aqua',
  bodyType: 'hatch', resaleTrend: 'high',
  imageUrl: 'https://toyota.jp/tcv/resources/aqua/002_p_012/images/assy/1l0/mxpk13-ahxeb_0_30.png',
  grades: [
    { name: 'Z', rows: [
      { pt: 'hv', dt: '2WD', price: 2857800, eco: 33.6, disp: 1.5 },
      { pt: 'hv', dt: 'E-Four', price: 3072300, eco: 30.0, disp: 1.5 },
    ]},
    { name: 'G', rows: [
      { pt: 'hv', dt: '2WD', price: 2687300, eco: 33.6, disp: 1.5 },
      { pt: 'hv', dt: 'E-Four', price: 2901800, eco: 30.0, disp: 1.5 },
    ]},
    { name: 'X', rows: [
      { pt: 'hv', dt: '2WD', price: 2497000, eco: 34.3, disp: 1.5 },
      { pt: 'hv', dt: 'E-Four', price: 2711500, eco: 30.0, disp: 1.5 },
    ]},
    { name: 'GR SPORT', rows: [
      { pt: 'hv', dt: '2WD', price: 3238400, eco: 30.7, disp: 1.5 },
    ]},
  ],
});

addModel({
  maker: 'トヨタ', model: 'プリウス', maker_en: 'toyota', model_en: 'prius',
  bodyType: 'sedan', resaleTrend: 'high',
  imageUrl: 'https://toyota.jp/tcv/resources/prius/005_p_006/images/assy/3u5/mxwh61-ahxhb_0_30.png',
  grades: [
    { name: 'Z PHEV', rows: [
      { pt: 'phev', dt: '2WD', price: 4645300, eco: 25.9, disp: 2.0 },
    ]},
    { name: 'G PHEV', rows: [
      { pt: 'phev', dt: '2WD', price: 3884100, eco: 25.9, disp: 2.0 },
    ]},
    { name: 'Z', rows: [
      { pt: 'hv', dt: '2WD', price: 3998500, eco: 28.4, disp: 2.0 },
      { pt: 'hv', dt: 'E-Four', price: 4251500, eco: 26.8, disp: 2.0 },
    ]},
    { name: 'G', rows: [
      { pt: 'hv', dt: '2WD', price: 3324200, eco: 28.4, disp: 2.0 },
      { pt: 'hv', dt: 'E-Four', price: 3577200, eco: 26.8, disp: 2.0 },
    ]},
    { name: 'X', rows: [
      { pt: 'hv', dt: '2WD', price: 2796200, eco: 32.6, disp: 1.8 },
      { pt: 'hv', dt: 'E-Four', price: 3049200, eco: 30.7, disp: 1.8 },
    ]},
  ],
});

addModel({
  maker: 'トヨタ', model: 'RAV4', maker_en: 'toyota', model_en: 'rav4',
  bodyType: 'suv', resaleTrend: 'high',
  imageUrl: 'https://toyota.jp/tcv/resources/rav4/003_p_002/images/assy/2sq/axap64-anxpb_0_30.png',
  grades: [
    { name: 'Z PHEV', rows: [{ pt: 'phev', dt: 'E-Four', price: 6000000, eco: 22.2, disp: 2.5 }]},
    { name: 'Z', rows: [{ pt: 'hv', dt: 'E-Four', price: 4900000, eco: 22.5, disp: 2.5 }]},
    { name: 'Adventure', rows: [{ pt: 'hv', dt: 'E-Four', price: 4500000, eco: 22.9, disp: 2.5 }]},
    { name: 'GR SPORT PHEV', rows: [{ pt: 'phev', dt: 'E-Four', price: 6300000, eco: 21.5, disp: 2.5 }]},
  ],
});

addModel({
  maker: 'トヨタ', model: 'ハリアー', maker_en: 'toyota', model_en: 'harrier',
  bodyType: 'suv', resaleTrend: 'high',
  imageUrl: 'https://toyota.jp/tcv/resources/harrier/004_p_006/images/assy/202/axuh80-anxsb(a)_0_30.png',
  grades: [
    { name: 'Z Leather Package Night Shade', rows: [
      { pt: 'hv', dt: '2WD', price: 5341600, eco: 22.4, disp: 2.5 },
      { pt: 'hv', dt: 'E-Four', price: 5561600, eco: 21.7, disp: 2.5 },
    ]},
    { name: 'Z Night Shade', rows: [
      { pt: 'hv', dt: '2WD', price: 5021500, eco: 22.4, disp: 2.5 },
      { pt: 'hv', dt: 'E-Four', price: 5241500, eco: 21.7, disp: 2.5 },
    ]},
    { name: 'Z Leather Package', rows: [
      { pt: 'hv', dt: '2WD', price: 5186500, eco: 22.4, disp: 2.5 },
      { pt: 'hv', dt: 'E-Four', price: 5406500, eco: 21.7, disp: 2.5 },
    ]},
    { name: 'Z', rows: [
      { pt: 'hv', dt: '2WD', price: 4866400, eco: 22.4, disp: 2.5 },
      { pt: 'hv', dt: 'E-Four', price: 5086400, eco: 21.7, disp: 2.5 },
    ]},
    { name: 'G', rows: [
      { pt: 'hv', dt: '2WD', price: 4396700, eco: 22.7, disp: 2.5 },
      { pt: 'hv', dt: 'E-Four', price: 4616700, eco: 22.0, disp: 2.5 },
    ]},
  ],
});

addModel({
  maker: 'トヨタ', model: 'アルファード', maker_en: 'toyota', model_en: 'alphard',
  bodyType: 'minivan', resaleTrend: 'high',
  imageUrl: 'https://toyota.jp/tcv/resources/alphard/004_p_006/images/assy/4y7/aahp45w-ppxvb_0_30.png',
  grades: [
    { name: 'Executive Lounge PHEV', rows: [
      { pt: 'phev', dt: 'E-Four(6人)', price: 10699700, eco: 16.7, disp: 2.5 },
    ]},
    { name: 'Executive Lounge', rows: [
      { pt: 'hv', dt: '2WD(7人)', price: 8649300, eco: 17.5, disp: 2.5 },
      { pt: 'hv', dt: 'E-Four(7人)', price: 8869300, eco: 16.8, disp: 2.5 },
    ]},
    { name: 'Z PHEV', rows: [
      { pt: 'phev', dt: 'E-Four(6人)', price: 7649400, eco: 16.8, disp: 2.5 },
    ]},
    { name: 'Z', rows: [
      { pt: 'hv', dt: '2WD(7人)', price: 6399800, eco: 18.0, disp: 2.5 },
      { pt: 'hv', dt: 'E-Four(7人)', price: 6619800, eco: 17.4, disp: 2.5 },
      { pt: 'gas', dt: '2WD(7人)', price: 5599000, eco: 10.9, disp: 2.5 },
      { pt: 'gas', dt: '4WD(7人)', price: 5797000, eco: 10.4, disp: 2.5 },
    ]},
    { name: 'G', rows: [
      { pt: 'hv', dt: '2WD(7人)', price: 5599000, eco: 18.8, disp: 2.5 },
      { pt: 'hv', dt: 'E-Four(7人)', price: 5819000, eco: 17.8, disp: 2.5 },
    ]},
  ],
});

addModel({
  maker: 'トヨタ', model: 'ノア', maker_en: 'toyota', model_en: 'noah',
  bodyType: 'minivan', resaleTrend: 'standard',
  imageUrl: 'https://toyota.jp/tcv/resources/noah/004_p_005/images/assy/089/zwr90w-apxrb_0_30.png',
  grades: [
    { name: 'S-Z', rows: [
      { pt: 'hv', dt: '2WD(7人)', price: 4056800, eco: 23.4, disp: 1.8 },
      { pt: 'hv', dt: 'E-Four(7人)', price: 4309800, eco: 21.8, disp: 1.8 },
    ]},
    { name: 'S-G', rows: [
      { pt: 'hv', dt: '2WD(7人)', price: 3700400, eco: 23.6, disp: 1.8 },
      { pt: 'hv', dt: 'E-Four(7人)', price: 3953400, eco: 21.9, disp: 1.8 },
    ]},
    { name: 'S-X', rows: [
      { pt: 'hv', dt: '2WD(7人)', price: 3261500, eco: 23.8, disp: 1.8 },
      { pt: 'hv', dt: 'E-Four(7人)', price: 3514500, eco: 22.1, disp: 1.8 },
    ]},
  ],
});

addModel({
  maker: 'トヨタ', model: 'シエンタ', maker_en: 'toyota', model_en: 'sienta',
  bodyType: 'minivan', resaleTrend: 'standard',
  imageUrl: 'https://toyota.jp/tcv/resources/sienta/003_p_008/images/assy/6x3/mxpl10g-mwxub_0_30.png',
  grades: [
    { name: 'Z', rows: [
      { pt: 'hv', dt: '2WD(7人)', price: 3183400, eco: 27.6, disp: 1.5 },
      { pt: 'hv', dt: 'E-Four(7人)', price: 3397900, eco: 24.6, disp: 1.5 },
      { pt: 'gas', dt: '2WD(7人)', price: 2802800, eco: 18.0, disp: 1.5 },
    ]},
    { name: 'G', rows: [
      { pt: 'hv', dt: '2WD(7人)', price: 2874300, eco: 27.6, disp: 1.5 },
      { pt: 'hv', dt: 'E-Four(7人)', price: 3088800, eco: 24.9, disp: 1.5 },
      { pt: 'gas', dt: '2WD(7人)', price: 2526700, eco: 18.0, disp: 1.5 },
    ]},
    { name: 'X', rows: [
      { pt: 'hv', dt: '2WD(7人)', price: 2544300, eco: 28.0, disp: 1.5 },
      { pt: 'hv', dt: 'E-Four(7人)', price: 2758800, eco: 24.9, disp: 1.5 },
      { pt: 'gas', dt: '2WD(7人)', price: 2185700, eco: 18.0, disp: 1.5 },
    ]},
  ],
});

addModel({
  maker: 'トヨタ', model: 'ライズ', maker_en: 'toyota', model_en: 'raize',
  bodyType: 'suv', resaleTrend: 'standard',
  imageUrl: 'https://toyota.jp/tcv/resources/raize/001_p_005/images/assy/xh3/a202a-gbsh_0_30.png',
  grades: [
    { name: 'Z', rows: [
      { pt: 'hv', dt: '2WD', price: 2442000, eco: 28.0, disp: 1.2 },
      { pt: 'gas', dt: '2WD', price: 2152700, eco: 20.7, disp: 1.2 },
      { pt: 'gas', dt: '4WD', price: 2413400, eco: 17.4, disp: 1.0 },
    ]},
    { name: 'G', rows: [
      { pt: 'hv', dt: '2WD', price: 2263800, eco: 28.0, disp: 1.2 },
      { pt: 'gas', dt: '2WD', price: 1958000, eco: 20.7, disp: 1.2 },
      { pt: 'gas', dt: '4WD', price: 2235200, eco: 17.4, disp: 1.0 },
    ]},
    { name: 'X', rows: [
      { pt: 'gas', dt: '2WD', price: 1800700, eco: 20.7, disp: 1.2 },
      { pt: 'gas', dt: '4WD', price: 2079000, eco: 17.4, disp: 1.0 },
    ]},
  ],
});

addModel({
  maker: 'トヨタ', model: 'ランドクルーザー250', maker_en: 'toyota', model_en: 'landcruiser250',
  bodyType: 'suv', resaleTrend: 'high',
  imageUrl: 'https://toyota.jp/tcv/resources/landcruiser250/001_p_003/images/assy/089/trj250w-gzttk_0_30.png',
  grades: [
    { name: 'VX', rows: [{ pt: 'gas', dt: '4WD(7人)', price: 5779400, eco: 7.5, disp: 2.7 }]},
  ],
});

addModel({
  maker: 'トヨタ', model: 'クラウン クロスオーバー', maker_en: 'toyota', model_en: 'crowncrossover',
  bodyType: 'suv', resaleTrend: 'standard',
  imageUrl: 'https://toyota.jp/tcv/resources/crowncrossover/001_p_008/images/assy/2xy/tzsh35-aetat_0_30.png',
  grades: [
    { name: 'CROSSOVER RS', rows: [{ pt: 'hv', dt: 'E-Four Advanced', price: 6739700, eco: 15.6, disp: 2.4 }]},
    { name: 'CROSSOVER Z', rows: [{ pt: 'hv', dt: 'E-Four', price: 5999400, eco: 22.7, disp: 2.5 }]},
    { name: 'CROSSOVER G', rows: [{ pt: 'hv', dt: 'E-Four', price: 5179900, eco: 23.1, disp: 2.5 }]},
  ],
});

addModel({
  maker: 'トヨタ', model: 'bZ4X', maker_en: 'toyota', model_en: 'bz4x',
  bodyType: 'suv', resaleTrend: 'low',
  imageUrl: 'https://toyota.jp/tcv/resources/bz4x/001_p_003/images/assy/2ps/xeam11-mwdhn_0_30.png',
  grades: [
    { name: 'Z', rows: [
      { pt: 'ev', dt: 'FWD', price: 5500000, eco: +(1000/113).toFixed(2), disp: 0 },
      { pt: 'ev', dt: '4WD', price: 6000000, eco: +(1000/121).toFixed(2), disp: 0 },
    ]},
    { name: 'G', rows: [
      { pt: 'ev', dt: 'FWD', price: 4800000, eco: +(1000/111).toFixed(2), disp: 0 },
    ]},
  ],
});

// ===================== HONDA =====================

addModel({
  maker: 'ホンダ', model: 'N-BOX', maker_en: 'honda', model_en: 'nbox',
  bodyType: 'kei', resaleTrend: 'kei', isKei: true,
  imageUrl: 'https://www.honda.co.jp/auto-lineup/common/images/lineup/nbox/img_car.jpg',
  grades: [
    { name: 'N-BOX', rows: [
      { pt: 'gas', dt: 'FF', price: 1768800, eco: 21.6, disp: 0.66 },
      { pt: 'gas', dt: '4WD', price: 1914000, eco: 19.5, disp: 0.66 },
    ]},
    { name: 'ファッションスタイル', rows: [
      { pt: 'gas', dt: 'FF', price: 1867800, eco: 21.6, disp: 0.66 },
      { pt: 'gas', dt: '4WD', price: 2013000, eco: 19.5, disp: 0.66 },
    ]},
    { name: 'JOY', rows: [
      { pt: 'gas', dt: 'FF', price: 1981100, eco: 21.3, disp: 0.66 },
      { pt: 'gas', dt: '4WD', price: 2126300, eco: 19.3, disp: 0.66 },
    ]},
    { name: 'JOY ターボ', rows: [
      { pt: 'gas', dt: 'FF', price: 2456300, eco: 20.2, disp: 0.66 },
      { pt: 'gas', dt: '4WD', price: 2601500, eco: 18.3, disp: 0.66 },
    ]},
    { name: 'CUSTOM', rows: [
      { pt: 'gas', dt: 'FF', price: 1994300, eco: 21.3, disp: 0.66 },
      { pt: 'gas', dt: '4WD', price: 2139500, eco: 19.2, disp: 0.66 },
    ]},
    { name: 'CUSTOM ターボ', rows: [
      { pt: 'gas', dt: 'FF', price: 2436500, eco: 20.0, disp: 0.66 },
      { pt: 'gas', dt: '4WD', price: 2581700, eco: 18.1, disp: 0.66 },
    ]},
  ],
});

addModel({
  maker: 'ホンダ', model: 'N-WGN', maker_en: 'honda', model_en: 'nwgn',
  bodyType: 'kei', resaleTrend: 'kei', isKei: true,
  imageUrl: 'https://www.honda.co.jp/auto-lineup/common/images/lineup/nwgn/img_car.jpg',
  grades: [
    { name: 'L', rows: [
      { pt: 'gas', dt: 'FF', price: 1576300, eco: 23.0, disp: 0.66 },
      { pt: 'gas', dt: '4WD', price: 1721500, eco: 20.7, disp: 0.66 },
    ]},
    { name: 'L ファッションスタイル', rows: [
      { pt: 'gas', dt: 'FF', price: 1675300, eco: 23.0, disp: 0.66 },
      { pt: 'gas', dt: '4WD', price: 1820500, eco: 20.7, disp: 0.66 },
    ]},
    { name: 'CUSTOM L', rows: [
      { pt: 'gas', dt: 'FF', price: 1794100, eco: 23.1, disp: 0.66 },
      { pt: 'gas', dt: '4WD', price: 1939300, eco: 20.6, disp: 0.66 },
    ]},
    { name: 'CUSTOM L ターボ', rows: [
      { pt: 'gas', dt: 'FF', price: 1912900, eco: 21.7, disp: 0.66 },
      { pt: 'gas', dt: '4WD', price: 2058100, eco: 19.5, disp: 0.66 },
    ]},
  ],
});

addModel({
  maker: 'ホンダ', model: 'N-ONE', maker_en: 'honda', model_en: 'none',
  bodyType: 'kei', resaleTrend: 'kei', isKei: true,
  imageUrl: 'https://www.honda.co.jp/auto-lineup/common/images/lineup/none/img_car.jpg',
  grades: [
    { name: 'Original', rows: [
      { pt: 'gas', dt: 'FF', price: 1767700, eco: 23.2, disp: 0.66 },
      { pt: 'gas', dt: '4WD', price: 1912900, eco: 21.0, disp: 0.66 },
    ]},
    { name: 'Premium Tourer', rows: [
      { pt: 'gas', dt: 'FF', price: 2173600, eco: 21.9, disp: 0.66 },
      { pt: 'gas', dt: '4WD', price: 2318800, eco: 19.8, disp: 0.66 },
    ]},
    { name: 'RS', rows: [
      { pt: 'gas', dt: 'FF(6MT)', price: 2278100, eco: 21.6, disp: 0.66 },
    ]},
    { name: 'Premium', rows: [
      { pt: 'gas', dt: 'FF', price: 1966800, eco: 23.2, disp: 0.66 },
      { pt: 'gas', dt: '4WD', price: 2112000, eco: 21.0, disp: 0.66 },
    ]},
  ],
});

addModel({
  maker: 'ホンダ', model: 'N-ONE e:', maker_en: 'honda', model_en: 'nonee',
  bodyType: 'kei', resaleTrend: 'kei', isEvKei: true,
  imageUrl: 'https://www.honda.co.jp/auto-lineup/common/images/lineup/nonee/img_car.jpg',
  grades: [
    { name: 'e: L', rows: [{ pt: 'ev', dt: 'FF', price: 3198800, eco: 9.52, disp: 0 }]},
    { name: 'e: G', rows: [{ pt: 'ev', dt: 'FF', price: 2699400, eco: 9.52, disp: 0 }]},
  ],
});

addModel({
  maker: 'ホンダ', model: 'フィット', maker_en: 'honda', model_en: 'fit',
  bodyType: 'hatch', resaleTrend: 'standard',
  imageUrl: 'https://www.honda.co.jp/auto-lineup/common/images/lineup/fit/img_car.jpg',
  grades: [
    { name: 'e:HEV Z', rows: [
      { pt: 'hv', dt: 'FF', price: 2499200, eco: 28.4, disp: 1.5 },
      { pt: 'hv', dt: '4WD', price: 2719200, eco: 24.2, disp: 1.5 },
    ]},
    { name: 'e:HEV RS', rows: [{ pt: 'hv', dt: 'FF', price: 2899600, eco: 27.6, disp: 1.5 }]},
    { name: 'e:HEV CROSSTAR', rows: [
      { pt: 'hv', dt: 'FF', price: 2735700, eco: 27.0, disp: 1.5 },
      { pt: 'hv', dt: '4WD', price: 2955700, eco: 23.3, disp: 1.5 },
    ]},
    { name: 'e:HEV X', rows: [
      { pt: 'hv', dt: 'FF', price: 2238500, eco: 29.1, disp: 1.5 },
      { pt: 'hv', dt: '4WD', price: 2458500, eco: 24.3, disp: 1.5 },
    ]},
    { name: 'Z', rows: [
      { pt: 'gas', dt: 'FF', price: 2145000, eco: 18.1, disp: 1.5 },
      { pt: 'gas', dt: '4WD', price: 2365000, eco: 16.0, disp: 1.5 },
    ]},
    { name: 'X', rows: [
      { pt: 'gas', dt: 'FF', price: 1806200, eco: 18.3, disp: 1.5 },
      { pt: 'gas', dt: '4WD', price: 2026200, eco: 16.0, disp: 1.5 },
    ]},
  ],
});

addModel({
  maker: 'ホンダ', model: 'フリード', maker_en: 'honda', model_en: 'freed',
  bodyType: 'minivan', resaleTrend: 'standard',
  imageUrl: 'https://www.honda.co.jp/auto-lineup/common/images/lineup/freed/img_car.jpg',
  grades: [
    { name: 'e:HEV AIR EX', rows: [
      { pt: 'hv', dt: 'FF(6人)', price: 3212000, eco: 25.4, disp: 1.5 },
      { pt: 'hv', dt: '4WD(6人)', price: 3443000, eco: 21.2, disp: 1.5 },
    ]},
    { name: 'e:HEV CROSSTAR', rows: [
      { pt: 'hv', dt: 'FF(6人)', price: 3371500, eco: 25.3, disp: 1.5 },
      { pt: 'hv', dt: '4WD(6人)', price: 3602500, eco: 21.1, disp: 1.5 },
    ]},
    { name: 'AIR EX', rows: [
      { pt: 'gas', dt: 'FF(6人)', price: 2812700, eco: 16.4, disp: 1.5 },
      { pt: 'gas', dt: '4WD(6人)', price: 3043700, eco: 14.4, disp: 1.5 },
    ]},
    { name: 'AIR', rows: [
      { pt: 'gas', dt: 'FF(6人)', price: 2623500, eco: 16.5, disp: 1.5 },
      { pt: 'gas', dt: '4WD(6人)', price: 2854500, eco: 14.5, disp: 1.5 },
    ]},
    { name: 'CROSSTAR', rows: [
      { pt: 'gas', dt: 'FF(6人)', price: 2972200, eco: 16.4, disp: 1.5 },
      { pt: 'gas', dt: '4WD(6人)', price: 3203200, eco: 14.4, disp: 1.5 },
    ]},
    { name: 'e:HEV AIR', rows: [
      { pt: 'hv', dt: 'FF(6人)', price: 3022800, eco: 25.6, disp: 1.5 },
      { pt: 'hv', dt: '4WD(6人)', price: 3253800, eco: 21.3, disp: 1.5 },
    ]},
  ],
});

addModel({
  maker: 'ホンダ', model: 'ヴェゼル', maker_en: 'honda', model_en: 'vezel',
  bodyType: 'suv', resaleTrend: 'high',
  imageUrl: 'https://www.honda.co.jp/auto-lineup/common/images/lineup/vezel/img_car.jpg',
  grades: [
    { name: 'e:HEV Z', rows: [
      { pt: 'hv', dt: 'FF', price: 3268100, eco: 25.3, disp: 1.5 },
      { pt: 'hv', dt: '4WD', price: 3488100, eco: 21.3, disp: 1.5 },
    ]},
    { name: 'e:HEV RS', rows: [
      { pt: 'hv', dt: 'FF', price: 3748800, eco: 25.4, disp: 1.5 },
      { pt: 'hv', dt: '4WD', price: 3968800, eco: 21.4, disp: 1.5 },
    ]},
    { name: 'e:HEV X', rows: [
      { pt: 'hv', dt: 'FF', price: 2998600, eco: 26.0, disp: 1.5 },
      { pt: 'hv', dt: '4WD', price: 3218600, eco: 21.5, disp: 1.5 },
    ]},
    { name: 'G', rows: [
      { pt: 'gas', dt: '4WD', price: 2758800, eco: 15.0, disp: 1.5 },
    ]},
  ],
});

addModel({
  maker: 'ホンダ', model: 'ZR-V', maker_en: 'honda', model_en: 'zrv',
  bodyType: 'suv', resaleTrend: 'standard',
  imageUrl: 'https://www.honda.co.jp/auto-lineup/common/images/lineup/zrv/img_car.jpg',
  grades: [
    { name: 'e:HEV Z', rows: [
      { pt: 'hv', dt: 'FF', price: 4307600, eco: 22.0, disp: 2.0 },
      { pt: 'hv', dt: '4WD', price: 4527600, eco: 20.5, disp: 2.0 },
    ]},
    { name: 'e:HEV X', rows: [
      { pt: 'hv', dt: 'FF', price: 3707000, eco: 22.1, disp: 2.0 },
      { pt: 'hv', dt: '4WD', price: 3927000, eco: 20.8, disp: 2.0 },
    ]},
  ],
});

addModel({
  maker: 'ホンダ', model: 'CR-V', maker_en: 'honda', model_en: 'crv',
  bodyType: 'suv', resaleTrend: 'standard',
  imageUrl: 'https://www.honda.co.jp/auto-lineup/common/images/lineup/crv/img_car.jpg',
  grades: [
    { name: 'e:HEV RS', rows: [
      { pt: 'hv', dt: 'FF', price: 5122700, eco: 19.8, disp: 2.0 },
      { pt: 'hv', dt: '4WD', price: 5392200, eco: 18.2, disp: 2.0 },
    ]},
  ],
});

addModel({
  maker: 'ホンダ', model: 'WR-V', maker_en: 'honda', model_en: 'wrv',
  bodyType: 'suv', resaleTrend: 'standard',
  imageUrl: 'https://www.honda.co.jp/auto-lineup/common/images/lineup/wrv/img_car.jpg',
  grades: [
    { name: 'Z+', rows: [{ pt: 'gas', dt: 'FF', price: 2549800, eco: 16.2, disp: 1.5 }]},
    { name: 'Z', rows: [{ pt: 'gas', dt: 'FF', price: 2398000, eco: 16.2, disp: 1.5 }]},
    { name: 'X', rows: [{ pt: 'gas', dt: 'FF', price: 2149400, eco: 16.4, disp: 1.5 }]},
  ],
});

addModel({
  maker: 'ホンダ', model: 'シビック', maker_en: 'honda', model_en: 'civic',
  bodyType: 'hatch', resaleTrend: 'standard',
  imageUrl: 'https://www.honda.co.jp/auto-lineup/common/images/lineup/civic/img_car.jpg',
  grades: [
    { name: 'e:HEV RS', rows: [{ pt: 'hv', dt: 'FF', price: 4659600, eco: 24.0, disp: 2.0 }]},
    { name: 'RS', rows: [{ pt: 'gas', dt: 'FF', price: 4488000, eco: 15.3, disp: 1.5 }]},
    { name: 'e:HEV EX', rows: [{ pt: 'hv', dt: 'FF', price: 4448400, eco: 24.2, disp: 2.0 }]},
    { name: 'e:HEV LX', rows: [{ pt: 'hv', dt: 'FF', price: 4132700, eco: 24.2, disp: 2.0 }]},
    { name: 'EX', rows: [{ pt: 'gas', dt: 'FF', price: 3946800, eco: 15.7, disp: 1.5 }]},
  ],
});

addModel({
  maker: 'ホンダ', model: 'ステップワゴン', maker_en: 'honda', model_en: 'stepwgn',
  bodyType: 'minivan', resaleTrend: 'standard',
  imageUrl: 'https://www.honda.co.jp/auto-lineup/common/images/lineup/stepwgn/img_car.jpg',
  grades: [
    { name: 'e:HEV AIR EX', rows: [{ pt: 'hv', dt: 'FF', price: 3938000, eco: 19.8, disp: 2.0 }]},
    { name: 'e:HEV SPADA', rows: [{ pt: 'hv', dt: 'FF', price: 3998500, eco: 19.6, disp: 2.0 }]},
    { name: 'e:HEV SPADA PREMIUM LINE', rows: [{ pt: 'hv', dt: 'FF', price: 4268000, eco: 19.5, disp: 2.0 }]},
    { name: 'AIR EX', rows: [
      { pt: 'gas', dt: 'FF', price: 3543100, eco: 13.1, disp: 1.5 },
      { pt: 'gas', dt: '4WD', price: 3763100, eco: 12.2, disp: 1.5 },
    ]},
    { name: 'SPADA', rows: [
      { pt: 'gas', dt: 'FF', price: 3603600, eco: 12.9, disp: 1.5 },
      { pt: 'gas', dt: '4WD', price: 3823600, eco: 12.1, disp: 1.5 },
    ]},
    { name: 'AIR', rows: [{ pt: 'gas', dt: 'FF', price: 3348400, eco: 13.2, disp: 1.5 }]},
    { name: 'SPADA PREMIUM LINE', rows: [
      { pt: 'gas', dt: 'FF', price: 3873100, eco: 12.5, disp: 1.5 },
      { pt: 'gas', dt: '4WD', price: 4063400, eco: 12.1, disp: 1.5 },
    ]},
  ],
});

addModel({
  maker: 'ホンダ', model: 'オデッセイ', maker_en: 'honda', model_en: 'odyssey',
  bodyType: 'minivan', resaleTrend: 'standard',
  imageUrl: 'https://www.honda.co.jp/auto-lineup/common/images/lineup/odyssey/img_car.jpg',
  grades: [
    { name: 'e:HEV ABSOLUTE', rows: [{ pt: 'hv', dt: 'FF', price: 5086400, eco: 19.9, disp: 2.0 }]},
    { name: 'e:HEV ABSOLUTE EX', rows: [{ pt: 'hv', dt: 'FF', price: 5286600, eco: 19.6, disp: 2.0 }]},
  ],
});

addModel({
  maker: 'ホンダ', model: 'アコード', maker_en: 'honda', model_en: 'accord',
  bodyType: 'sedan', resaleTrend: 'standard',
  imageUrl: 'https://www.honda.co.jp/auto-lineup/common/images/lineup/accord/img_car.jpg',
  grades: [
    { name: 'e:HEV Honda SENSING 360+', rows: [{ pt: 'hv', dt: 'FF', price: 6351400, eco: 23.8, disp: 2.0 }]},
    { name: 'e:HEV', rows: [{ pt: 'hv', dt: 'FF', price: 5951000, eco: 23.8, disp: 2.0 }]},
  ],
});

// ===================== GENERATE =====================

const PT_LABEL = { hv: 'ハイブリッド', gas: 'ガソリン', phev: 'PHEV', ev: 'EV' };

const out = [];
const seenIds = new Set();

for (const m of models) {
  for (const g of m.grades) {
    for (const r of g.rows) {
      const isEv = r.pt === 'ev' && !m.isEvKei;
      const isEvKei = r.pt === 'ev' && m.isEvKei;
      const taxClass = taxClassFor(r.disp, !!m.isKei, isEvKei, isEv);
      const fuelType = FUEL[r.pt];
      const gradeLabel = `${g.name}（${PT_LABEL[r.pt]}・${r.dt}）`;
      let id = `${m.maker_en}-${m.model_en}-${slug(g.name)}-${r.pt}-${slug(r.dt)}`;
      let n = 2;
      while (seenIds.has(id)) { id = `${m.maker_en}-${m.model_en}-${slug(g.name)}-${r.pt}-${slug(r.dt)}-${n}`; n++; }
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
  require('path').join(__dirname, '..', 'car-fleet-toyota-honda-full.json'),
  JSON.stringify(out, null, 2) + '\n'
);
console.log('Generated', out.length, 'entries');
