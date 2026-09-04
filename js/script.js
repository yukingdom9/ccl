(function(){
  "use strict";

  /* ============================================================
   * 定数データ
   * ========================================================== */
  var TAX_TABLE = {
    kei:10800, to1000:25000, to1500:30500, to2000:36000, to2500:43500,
    to3000:50000, to3500:57000, to4000:65500, over4000:75500,
    ev:25000, evKei:10800
  };
  var TAX_LABELS = {
    kei:"軽自動車", to1000:"普通車(〜1000cc)", to1500:"普通車(1000〜1500cc)",
    to2000:"普通車(1500〜2000cc)", to2500:"普通車(2000〜2500cc)", to3000:"普通車(2500〜3000cc)",
    to3500:"普通車(3000〜3500cc)", to4000:"普通車(3500〜4000cc)", over4000:"普通車(4000cc超)",
    ev:"EV(普通車)", evKei:"EV(軽自動車)"
  };
  var RESALE_CURVES = {
    kei:      [.80,.71,.64,.58,.52,.47,.43,.39,.36,.33,.30,.28,.26,.24,.22],
    high:     [.86,.79,.73,.68,.63,.58,.54,.50,.46,.43,.40,.37,.35,.33,.31],
    standard: [.76,.65,.56,.48,.42,.36,.32,.28,.25,.22,.20,.18,.16,.14,.13],
    low:      [.66,.52,.42,.34,.28,.23,.19,.16,.14,.12,.10,.09,.08,.07,.06]
  };
  var RESALE_LABELS = { kei:"軽自動車の標準相場", high:"リセール高め(SUV/一部人気車)", standard:"標準的な値下がり", low:"値下がりが早め(輸入車/EV等)" };
  var FUEL_TYPES = { regular:"レギュラー", premium:"ハイオク", diesel:"軽油", ev:"電気(EV)" };
  var BODY_TYPE_LABELS = { kei:"軽自動車(背高)", hatch:"ハッチバック/コンパクト", sedan:"セダン", suv:"SUV/クロスオーバー", minivan:"ミニバン" };

  var DEFAULT_FUEL_PRICES = { regular:160, premium:175, diesel:148, electricity:31 };
  var DEFAULT_YEARS = 5;
  var DEFAULT_KM = 10000;

  var DEFAULT_MASTER = [
    {
      "id": "mazda-cx5-L4WD",
      "maker": "マツダ",
      "model": "CX-5",
      "grade": "L 4WD",
      "price": 4306500,
      "fuelType": "regular",
      "economy": 15.4,
      "taxClass": "to2500",
      "resaleTrend": "standard",
      "maintBase": 10000,
      "shakenCost": 150000,
      "bodyType": "suv",
      "imageUrl": "https://www.mazda.co.jp/content/dam/mazda/official/mazda-co-jp/cars/cx-5/cx-5/km1/s/common/s_default_l.png"
    },
    {
      "id": "toyota-rav4-adventure",
      "maker": "トヨタ",
      "model": "RAV4",
      "grade": "Adventure",
      "price": 4500000,
      "fuelType": "premium",
      "economy": 22.9,
      "taxClass": "to2500",
      "resaleTrend": "high",
      "maintBase": 10000,
      "shakenCost": 150000,
      "bodyType": "suv",
      "imageUrl": "https://toyota.jp/tcv/resources/rav4/003_p_002/images/assy/1m6/axan64-anxvb_0_30.png"
    },
    {
      "id": "toyota-yariscross-z-efore",
      "maker": "トヨタ",
      "model": "ヤリスクロス",
      "grade": "Z E-fore",
      "price": 3272500,
      "fuelType": "regular",
      "economy": 26,
      "taxClass": "to1500",
      "resaleTrend": "high",
      "maintBase": 10000,
      "shakenCost": 150000,
      "bodyType": "suv",
      "imageUrl": "https://toyota.jp/tcv/resources/yariscross/001_p_012/images/assy/089/mxpj15-bhxgb_0_30.png"
    },
    {
      "id": "tesla-modely-L",
      "maker": "テスラ",
      "model": "Model Y",
      "grade": "L",
      "price": 6900000,
      "fuelType": "ev",
      "economy": 6.5,
      "taxClass": "ev",
      "resaleTrend": "low",
      "maintBase": 10000,
      "shakenCost": 100000,
      "bodyType": "suv",
      "imageUrl": "https://www.tesla.com/ownersmanual/images/GUID-BA11FAE9-99BA-4B1D-B22E-1CAF1663A74E-online-en-US.png"
    }
  ];

  var STORAGE_KEY = "car-comparison-state";

  // 初回アクセス時（保存データがまだない場合）に読み込む車種データファイルと、
  // その中から最初に比較表へ並べる3台。
  var FLEET_DATA_URL = "car-fleet-all-makers.json";
  var DEFAULT_CARD_GRADE_IDS = [
    "toyota-rav4-adventure-hv-e-four",     // トヨタ RAV4 Adventure（ハイブリッド・E-Four）
    "toyota-yariscross-z-hv-e-four",       // トヨタ ヤリスクロス Z（ハイブリッド・E-Four）
    "honda-vezel-e-hev-z-hv-4wd"           // ホンダ ヴェゼル e:HEV Z（ハイブリッド・4WD）
  ];
  // car-fleet-all-makers.json の取得に失敗した場合のフォールバック（回線がない/file://で開いた等）。
  var INITIAL_MASTER = null;

  function fetchFleetData(){
    return fetch(FLEET_DATA_URL)
      .then(function(res){
        if(!res.ok) throw new Error("HTTP " + res.status);
        return res.json();
      })
      .then(function(data){
        return (Array.isArray(data) && data.length) ? data : null;
      })
      .catch(function(err){
        console.error("車種データ(" + FLEET_DATA_URL + ")の読み込みに失敗しました。", err);
        return null;
      });
  }

  /* ============================================================
   * 自動車シルエット（写真がない場合の自動表示用アイコン）
   * ========================================================== */
  var BODY_ICON_DEFS = {
    kei:     {bodyX1:16,bodyX2:144,bodyY:48,bodyH:20, cabinX1:26,cabinX2:134,cabinY:14,cabinH:34,cabinRX:14, wheelCx:[42,118], wheelR:13},
    hatch:   {bodyX1:14,bodyX2:146,bodyY:48,bodyH:20, cabinX1:46,cabinX2:118,cabinY:20,cabinH:28,cabinRX:10, wheelCx:[40,120], wheelR:12},
    sedan:   {bodyX1:8, bodyX2:152,bodyY:48,bodyH:18, cabinX1:48,cabinX2:112,cabinY:22,cabinH:26,cabinRX:9,  wheelCx:[36,124], wheelR:12},
    suv:     {bodyX1:14,bodyX2:146,bodyY:42,bodyH:26, cabinX1:38,cabinX2:124,cabinY:10,cabinH:32,cabinRX:10, wheelCx:[42,118], wheelR:15},
    minivan: {bodyX1:12,bodyX2:148,bodyY:50,bodyH:18, cabinX1:22,cabinX2:140,cabinY:10,cabinH:40,cabinRX:12, wheelCx:[40,120], wheelR:13}
  };
  function carIconSVG(bodyType){
    var d = BODY_ICON_DEFS[bodyType] || BODY_ICON_DEFS.hatch;
    var wcy = d.bodyY + d.bodyH - 2;
    var winX1 = d.cabinX1 + 10, winX2 = d.cabinX2 - 10;
    var winY = d.cabinY + 6, winH = Math.max(9, d.cabinH * 0.4);
    return '<svg viewBox="0 0 160 90" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">'
      + '<rect x="' + d.bodyX1 + '" y="' + d.bodyY + '" width="' + (d.bodyX2 - d.bodyX1) + '" height="' + d.bodyH + '" rx="' + Math.min(10, d.bodyH/2) + '" fill="var(--accent-soft-strong)" stroke="var(--accent-solid)" stroke-width="1.5"></rect>'
      + '<rect x="' + d.cabinX1 + '" y="' + d.cabinY + '" width="' + (d.cabinX2 - d.cabinX1) + '" height="' + d.cabinH + '" rx="' + d.cabinRX + '" fill="var(--accent-soft-strong)" stroke="var(--accent-solid)" stroke-width="1.5"></rect>'
      + '<rect x="' + winX1 + '" y="' + winY + '" width="' + (winX2 - winX1) + '" height="' + winH + '" rx="4" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1"></rect>'
      + '<circle cx="' + d.wheelCx[0] + '" cy="' + wcy + '" r="' + d.wheelR + '" fill="var(--ink)"></circle>'
      + '<circle cx="' + d.wheelCx[1] + '" cy="' + wcy + '" r="' + d.wheelR + '" fill="var(--ink)"></circle>'
      + '<circle cx="' + d.wheelCx[0] + '" cy="' + wcy + '" r="' + (d.wheelR*0.4) + '" fill="var(--surface)"></circle>'
      + '<circle cx="' + d.wheelCx[1] + '" cy="' + wcy + '" r="' + (d.wheelR*0.4) + '" fill="var(--surface)"></circle>'
      + '</svg>';
  }

  function esc(s){
    return String(s == null ? "" : s)
      .replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
  }

  /* ============================================================
  * 状態（このブラウザの localStorage に保存）
   * ========================================================== */
  var state = null;
  var uidN = 0;
  function uid(prefix){ uidN++; return prefix + "-" + Date.now().toString(36) + uidN; }

  function normalizeState(parsed, masterFallback){
    var fallback = {
      master: (masterFallback || DEFAULT_MASTER).map(function(e){ return Object.assign({}, e); }),
      fuelPrices: Object.assign({}, DEFAULT_FUEL_PRICES),
      years: DEFAULT_YEARS,
      annualKm: DEFAULT_KM,
      cards: null
    };
    if(!parsed || typeof parsed !== "object") return fallback;
    return {
      master: Array.isArray(parsed.master) && parsed.master.length ? parsed.master : fallback.master,
      fuelPrices: Object.assign({}, DEFAULT_FUEL_PRICES, parsed.fuelPrices || {}),
      years: parsed.years || DEFAULT_YEARS,
      annualKm: (parsed.annualKm != null) ? parsed.annualKm : DEFAULT_KM,
      cards: Array.isArray(parsed.cards) ? parsed.cards : null
    };
  }

  function showStorageError(){
    var el = document.getElementById("connBanner");
    if(el) el.hidden = false;
  }
  function hideStorageError(){
    var el = document.getElementById("connBanner");
    if(el) el.hidden = true;
  }

  function loadState(masterFallback){
    try{
      var raw = window.localStorage.getItem(STORAGE_KEY);
      hideStorageError();
      return Promise.resolve(normalizeState(raw ? JSON.parse(raw) : null, masterFallback));
    }catch(err){
      console.error("ブラウザの保存データを読み込めませんでした。", err);
      showStorageError();
      return Promise.resolve(normalizeState(null, masterFallback));
    }
  }

  function persist(){
    if(!state) return;
    try{
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({
        master: state.master, fuelPrices: state.fuelPrices,
        years: state.years, annualKm: state.annualKm, cards: state.cards
      }));
      hideStorageError();
    }catch(err){
      console.error("ブラウザへの保存に失敗しました。", err);
      showStorageError();
    }
  }

  function findEntry(id){
    for(var i=0;i<state.master.length;i++){ if(state.master[i].id === id) return state.master[i]; }
    return null;
  }
  function modelKeyOf(e){ return e.maker + "｜" + e.model; }
  function groupedByModel(){
    var makerOrder = [], modelOrder = [], modelMap = {}, modelsByMaker = {};
    state.master.forEach(function(e){
      if(makerOrder.indexOf(e.maker) === -1){ makerOrder.push(e.maker); modelsByMaker[e.maker] = []; }
      var k = modelKeyOf(e);
      if(!modelMap[k]){
        modelMap[k] = [];
        modelOrder.push(k);
        modelsByMaker[e.maker].push(k);
      }
      modelMap[k].push(e);
    });
    return {order:modelOrder, map:modelMap, makerOrder:makerOrder, modelsByMaker:modelsByMaker};
  }

  /* ============================================================
   * 計算ロジック
   * ========================================================== */
  function resaleRatio(trend, years){
    var arr = RESALE_CURVES[trend] || RESALE_CURVES.standard;
    var idx = Math.min(Math.max(years,1),15) - 1;
    return arr[idx];
  }
  function maintFactor(years){
    if(years<=3) return 1.0;
    if(years<=6) return 1.15;
    if(years<=9) return 1.35;
    return 1.6;
  }
  function computeCard(entry, price){
    var years = state.years, annualKm = state.annualKm;
    var ratio = resaleRatio(entry.resaleTrend, years);
    var resaleValue = Math.round(price * ratio);
    var dep = Math.round((price - resaleValue) / years);
    var fuel;
    if(entry.fuelType === "ev"){
      fuel = Math.round((annualKm / entry.economy) * state.fuelPrices.electricity);
    }else{
      var unit = state.fuelPrices[entry.fuelType] || 0;
      fuel = Math.round((annualKm / entry.economy) * unit);
    }
    var tax = TAX_TABLE[entry.taxClass] || 0;
    var shakenAvg = years>=3 ? entry.shakenCost/2 : 0;
    var maint = Math.round(entry.maintBase * maintFactor(years) + shakenAvg);
    var total = dep + fuel + tax + maint;
    return {resaleValue:resaleValue, dep:dep, fuel:fuel, tax:tax, maint:maint, total:total};
  }

  function fmtYen(n){ return Math.round(n||0).toLocaleString("ja-JP"); }
  function digitsOnly(s){ return String(s).replace(/[^\d]/g,""); }

  /* ============================================================
   * 共通条件バー UI
   * ========================================================== */
  var fuelDotColor = { regular:"#eb6834", premium:"#eda100", diesel:"#1baf7a", electricity:"#2a78d6" };

  function renderConditionRow(){
    var row = document.getElementById("conditionRow");
    row.innerHTML = "";

    // 売却予定年数
    var yearsField = document.createElement("div"); yearsField.className = "cfield";
    var yearsLabel = document.createElement("label"); yearsLabel.textContent = "売却予定年数";
    var yearsSelect = document.createElement("select"); yearsSelect.className = "select-pill";
    for(var y=1;y<=15;y++){
      var opt = document.createElement("option"); opt.value = y; opt.textContent = y + "年後";
      if(y === state.years) opt.selected = true;
      yearsSelect.appendChild(opt);
    }
    yearsSelect.addEventListener("change", function(){
      state.years = parseInt(yearsSelect.value,10); persist(); renderGrid();
    });
    yearsField.appendChild(yearsLabel); yearsField.appendChild(yearsSelect);

    // 年間走行距離
    var kmField = document.createElement("div"); kmField.className = "cfield";
    var kmLabel = document.createElement("label"); kmLabel.textContent = "年間走行距離";
    var kmWrap = document.createElement("div"); kmWrap.className = "field-inline";
    var kmInput = document.createElement("input");
    kmInput.type = "text"; kmInput.inputMode = "numeric";
    kmInput.value = state.annualKm.toLocaleString("ja-JP");
    kmInput.setAttribute("aria-label","年間走行距離（km）");
    kmInput.addEventListener("focus", function(){ kmInput.value = String(state.annualKm); kmInput.select(); });
    kmInput.addEventListener("input", function(){ kmInput.value = digitsOnly(kmInput.value); });
    function commitKm(){
      var v = parseInt(digitsOnly(kmInput.value),10);
      state.annualKm = isNaN(v) ? 0 : v;
      kmInput.value = state.annualKm.toLocaleString("ja-JP");
      persist(); renderGrid();
    }
    kmInput.addEventListener("blur", commitKm);
    kmInput.addEventListener("keydown", function(ev){ if(ev.key === "Enter") kmInput.blur(); });
    var kmUnit = document.createElement("span"); kmUnit.textContent = "km";
    kmWrap.appendChild(kmInput); kmWrap.appendChild(kmUnit);
    kmField.appendChild(kmLabel); kmField.appendChild(kmWrap);

    // 燃料単価グループ
    var fuelGroup = document.createElement("div"); fuelGroup.className = "fuel-group";
    var fuelGroupLabel = document.createElement("span"); fuelGroupLabel.className = "fuel-group-label"; fuelGroupLabel.textContent = "燃料・電気の単価";
    fuelGroup.appendChild(fuelGroupLabel);
    var fuelDefs = [
      {key:"regular", label:"レギュラー", unit:"円/L"},
      {key:"premium", label:"ハイオク", unit:"円/L"},
      {key:"diesel", label:"軽油", unit:"円/L"},
      {key:"electricity", label:"電気", unit:"円/kWh"}
    ];
    fuelDefs.forEach(function(d){
      var chip = document.createElement("div"); chip.className = "fuel-chip";
      var lab = document.createElement("span"); lab.className = "fc-label";
      lab.innerHTML = '<span class="fc-dot" style="background:'+fuelDotColor[d.key]+'"></span>' + d.label;
      var wrap = document.createElement("div"); wrap.className = "field-inline";
      var input = document.createElement("input");
      input.type = "text"; input.inputMode = "numeric";
      input.value = state.fuelPrices[d.key];
      input.setAttribute("aria-label", d.label + "の単価");
      input.addEventListener("focus", function(){ this.select(); });
      input.addEventListener("input", function(){ this.value = digitsOnly(this.value); });
      (function(key, input){
        function commit(){
          var v = parseInt(digitsOnly(input.value),10);
          state.fuelPrices[key] = isNaN(v) ? 0 : v;
          input.value = state.fuelPrices[key];
          persist(); renderGrid();
        }
        input.addEventListener("blur", commit);
        input.addEventListener("keydown", function(ev){ if(ev.key === "Enter") input.blur(); });
      })(d.key, input);
      var unit = document.createElement("span"); unit.textContent = d.unit;
      wrap.appendChild(input); wrap.appendChild(unit);
      chip.appendChild(lab); chip.appendChild(wrap);
      fuelGroup.appendChild(chip);
    });

    var spacer = document.createElement("div"); spacer.className = "spacer";

    var resetBtn = document.createElement("button");
    resetBtn.type = "button"; resetBtn.className = "reset-btn";
    resetBtn.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-3-6.7"></path><polyline points="21 3 21 9 15 9"></polyline></svg>条件をリセット';
    resetBtn.title = "売却予定年数・走行距離・燃料単価を初期値に戻します（選んだ車はそのままです）";
    resetBtn.addEventListener("click", function(){
      state.years = DEFAULT_YEARS; state.annualKm = DEFAULT_KM;
      state.fuelPrices = Object.assign({}, DEFAULT_FUEL_PRICES);
      persist(); renderConditionRow(); renderGrid();
    });

    row.appendChild(yearsField);
    row.appendChild(kmField);
    row.appendChild(fuelGroup);
    row.appendChild(spacer);
    row.appendChild(resetBtn);
  }

  /* ============================================================
   * 比較表（グリッド）
   * ========================================================== */
  var ROW = { HEAD:1, PRICE:2, RESALE:3, DEP:4, FUEL:5, TAX:6, MAINT:7, TOTAL:8, MONTH:9 };
  var ROW_COUNT = 9;

  function cell(opts){
    var d = document.createElement("div");
    d.className = "cell" + (opts.extraClass ? " " + opts.extraClass : "");
    d.style.gridColumn = opts.col;
    d.style.gridRow = opts.row;
    if(opts.html !== undefined) d.innerHTML = opts.html;
    if(opts.node) d.appendChild(opts.node);
    return d;
  }

  function renderGrid(){
    var grid = document.getElementById("compareGrid");
    grid.innerHTML = "";
    var grouped = groupedByModel();
    var n = state.cards.length;
    grid.style.gridTemplateColumns = "220px repeat(" + n + ", 250px) 190px";

    var results = state.cards.map(function(c){
      var e = findEntry(c.gradeId) || state.master[0];
      if(!findEntry(c.gradeId)){ c.gradeId = e.id; }
      var price = (c.price === null || c.price === undefined) ? e.price : c.price;
      return { card:c, entry:e, price:price, r: computeCard(e, price) };
    });
    var minTotal = n > 1 ? Math.min.apply(null, results.map(function(x){ return x.r.total; })) : null;

    // ---- label column ----
    grid.appendChild(cell({col:1, row:ROW.HEAD, extraClass:"label"}));
    grid.appendChild(cell({col:1, row:ROW.PRICE, extraClass:"label", html:"乗り出し価格"}));
    grid.appendChild(cell({col:1, row:ROW.RESALE, extraClass:"label", html: state.years + "年後の予想売却価格"}));
    grid.appendChild(cell({col:1, row:ROW.DEP, extraClass:"label", html:"資産価値の減少（年換算）"}));
    grid.appendChild(cell({col:1, row:ROW.FUEL, extraClass:"label", html:"年間の燃料・電気代"}));
    grid.appendChild(cell({col:1, row:ROW.TAX, extraClass:"label", html:"年間自動車税"}));
    grid.appendChild(cell({col:1, row:ROW.MAINT, extraClass:"label", html:"年間メンテナンス費（目安）"}));
    grid.appendChild(cell({col:1, row:ROW.TOTAL, extraClass:"label total-label", html:"年間費用合計"}));
    grid.appendChild(cell({col:1, row:ROW.MONTH, extraClass:"label month", html:"月あたり換算"}));

    // ---- per-car columns ----
    results.forEach(function(res, idx){
      var col = idx + 2;
      var e = res.entry, c = res.card, r = res.r;

      // header
      var headWrap = document.createElement("div"); headWrap.className = "col-head";

      var imgBox = document.createElement("div"); imgBox.className = "car-image";
      if(e.imageUrl){
        var img = document.createElement("img");
        img.src = e.imageUrl; img.alt = e.maker + " " + e.model;
        img.addEventListener("error", function(){
          img.remove();
          var fallback = document.createElement("div");
          fallback.className = "car-silhouette";
          fallback.innerHTML = carIconSVG(e.bodyType);
          imgBox.appendChild(fallback);
        });
        imgBox.appendChild(img);
      }else{
        var sil = document.createElement("div"); sil.className = "car-silhouette";
        sil.innerHTML = carIconSVG(e.bodyType);
        imgBox.appendChild(sil);
      }

      var top = document.createElement("div"); top.className = "col-head-top";
      var badge = document.createElement("span"); badge.className = "car-badge"; badge.textContent = String(idx+1);
      var removeBtn = document.createElement("button");
      removeBtn.type = "button"; removeBtn.className = "icon-btn"; removeBtn.setAttribute("aria-label","この車を比較から削除");
      removeBtn.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>';
      removeBtn.disabled = n <= 1;
      removeBtn.addEventListener("click", function(){
        if(state.cards.length <= 1) return;
        state.cards.splice(idx,1); persist(); renderGrid();
      });
      top.appendChild(badge); top.appendChild(removeBtn);

      var makerSelect = document.createElement("select"); makerSelect.className = "select-pill maker-select";
      makerSelect.setAttribute("aria-label","メーカー");
      grouped.makerOrder.forEach(function(mk){
        var o = document.createElement("option"); o.value = mk; o.textContent = mk;
        if(e.maker === mk) o.selected = true;
        makerSelect.appendChild(o);
      });

      var modelSelect = document.createElement("select"); modelSelect.className = "select-pill";
      modelSelect.setAttribute("aria-label","車種");
      function fillModels(maker, selectedModelKey){
        modelSelect.innerHTML = "";
        (grouped.modelsByMaker[maker] || []).forEach(function(mk){
          var modelName = grouped.map[mk][0].model;
          var o = document.createElement("option"); o.value = mk; o.textContent = modelName;
          if(mk === selectedModelKey) o.selected = true;
          modelSelect.appendChild(o);
        });
      }
      fillModels(e.maker, modelKeyOf(e));

      var gradeSelect = document.createElement("select"); gradeSelect.className = "select-pill grade-select";
      gradeSelect.setAttribute("aria-label","グレード");
      function fillGrades(modelKey, selectId){
        gradeSelect.innerHTML = "";
        (grouped.map[modelKey] || []).forEach(function(g){
          var o = document.createElement("option"); o.value = g.id; o.textContent = g.grade;
          if(g.id === selectId) o.selected = true;
          gradeSelect.appendChild(o);
        });
      }
      fillGrades(modelKeyOf(e), e.id);

      makerSelect.addEventListener("change", function(){
        var maker = makerSelect.value;
        var models = grouped.modelsByMaker[maker] || [];
        var firstModelKey = models.length ? models[0] : null;
        fillModels(maker, firstModelKey);
        modelSelect.dispatchEvent(new Event("change"));
      });
      modelSelect.addEventListener("change", function(){
        var opts = grouped.map[modelSelect.value] || [];
        fillGrades(modelSelect.value, opts.length ? opts[0].id : null);
        gradeSelect.dispatchEvent(new Event("change"));
      });
      gradeSelect.addEventListener("change", function(){
        c.gradeId = gradeSelect.value; c.price = null;
        persist(); renderGrid();
      });

      headWrap.appendChild(imgBox);
      headWrap.appendChild(top);
      headWrap.appendChild(makerSelect);
      headWrap.appendChild(modelSelect);
      headWrap.appendChild(gradeSelect);
      grid.appendChild(cell({col:col, row:ROW.HEAD, node:headWrap}));

      // price (editable)
      var priceCell = cell({col:col, row:ROW.PRICE, extraClass:"value"});
      var priceWrap = document.createElement("div"); priceWrap.className = "price-input-wrap";
      var priceInput = document.createElement("input");
      priceInput.className = "price-input"; priceInput.type = "text"; priceInput.inputMode = "numeric";
      priceInput.value = r ? res.price.toLocaleString("ja-JP") : "";
      priceInput.setAttribute("aria-label","乗り出し価格（円）");
      priceInput.addEventListener("focus", function(){ priceInput.value = String(res.price); priceInput.select(); });
      priceInput.addEventListener("input", function(){ priceInput.value = digitsOnly(priceInput.value); });
      priceInput.addEventListener("blur", function(){
        var v = parseInt(digitsOnly(priceInput.value),10);
        c.price = isNaN(v) ? 0 : v;
        persist(); renderGrid();
      });
      priceInput.addEventListener("keydown", function(ev){ if(ev.key === "Enter") priceInput.blur(); });
      var priceUnit = document.createElement("span"); priceUnit.className = "unit"; priceUnit.textContent = "円";
      priceWrap.appendChild(priceInput); priceWrap.appendChild(priceUnit);
      priceCell.appendChild(priceWrap);
      if(c.price !== null && c.price !== e.price){
        var resetLink = document.createElement("button");
        resetLink.type = "button"; resetLink.title = "定価に戻す";
        resetLink.style.cssText = "border:0;background:transparent;color:var(--accent);font-size:0.68rem;cursor:pointer;padding:2px 0 0;margin-left:6px;";
        resetLink.textContent = "定価に戻す";
        resetLink.addEventListener("click", function(){ c.price = null; persist(); renderGrid(); });
        priceCell.appendChild(resetLink);
      }
      grid.appendChild(priceCell);

      // resale
      grid.appendChild(cell({col:col, row:ROW.RESALE, extraClass:"value", html:'<span class="num">'+fmtYen(r.resaleValue)+'</span><span class="unit">円</span>'}));

      // depreciation
      grid.appendChild(cell({col:col, row:ROW.DEP, extraClass:"value", html:'<span class="num">'+fmtYen(r.dep)+'</span><span class="unit">円/年</span>'}));

      // fuel
      var fuelSub = e.fuelType === "ev"
        ? ("電費 " + e.economy + "km/kWh")
        : ("燃費 " + e.economy + "km/L・" + FUEL_TYPES[e.fuelType]);
      grid.appendChild(cell({col:col, row:ROW.FUEL, extraClass:"value", html:'<span class="sub">'+esc(fuelSub)+'</span><span class="num">'+fmtYen(r.fuel)+'</span><span class="unit">円/年</span>'}));

      // tax
      grid.appendChild(cell({col:col, row:ROW.TAX, extraClass:"value", html:'<span class="num">'+fmtYen(r.tax)+'</span><span class="unit">円/年</span>'}));

      // maintenance
      grid.appendChild(cell({col:col, row:ROW.MAINT, extraClass:"value", html:'<span class="num">'+fmtYen(r.maint)+'</span><span class="unit">円/年</span>'}));

      // total
      var isBest = minTotal !== null && r.total === minTotal;
      var pct = 0;
      var maxTotal = Math.max.apply(null, results.map(function(x){ return x.r.total; }).concat([1]));
      pct = Math.max(4, Math.round((r.total / maxTotal) * 100));
      var totalCell = cell({col:col, row:ROW.TOTAL, extraClass:"total-row"});
      var totalWrap = document.createElement("div"); totalWrap.className = "total-wrap";
      totalWrap.innerHTML =
        '<span class="total-tag">TOTAL / YEAR</span>' +
        '<span class="total-figure num">' + fmtYen(r.total) + '<span class="u">円/年</span></span>' +
        '<div class="total-bar-track"><div class="total-bar-fill" style="width:' + pct + '%;"></div></div>' +
        (isBest ? '<span class="best-badge">最も維持費が安い</span>' : '');
      totalCell.appendChild(totalWrap);
      grid.appendChild(totalCell);

      // month
      grid.appendChild(cell({col:col, row:ROW.MONTH, extraClass:"value month", html:'約 <span class="num">'+fmtYen(r.total/12)+'</span>&nbsp;円'}));
    });

    // ---- add-car ghost column (spans all rows) ----
    var addCell = cell({col:(n+2), row:"1 / " + (ROW_COUNT+1), extraClass:"addcol"});
    var addBtn = document.createElement("button");
    addBtn.type = "button"; addBtn.className = "addcol-btn";
    addBtn.innerHTML = '<span class="plus-circle"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg></span><span class="add-label">比較する車を<br>追加</span>';
    addBtn.addEventListener("click", function(){
      var last = state.cards[state.cards.length-1];
      state.cards.push({cardId:uid("card"), gradeId: last ? last.gradeId : state.master[0].id, price:null});
      persist(); renderGrid();
    });
    addCell.appendChild(addBtn);
    grid.appendChild(addCell);
  }

  /* ============================================================
   * 車種マスタ管理 UI
   * ========================================================== */
  function fleetSelectOptions(map, current){
    return Object.keys(map).map(function(k){
      return '<option value="'+k+'"'+(k===current?' selected':'')+'>'+esc(map[k])+'</option>';
    }).join("");
  }

  /* ---- 列の並び替え（Excelのフィルターのような昇順/降順） ---- */
  var FLEET_COLUMNS = [
    {field:"maker", label:"メーカー"},
    {field:"model", label:"モデル"},
    {field:"grade", label:"グレード"},
    {field:"price", label:"乗り出し価格(円)", numeric:true, numH:true},
    {field:"economy", label:"燃費/電費", numeric:true, numH:true},
    {field:"fuelType", label:"燃料種別", labelMap:FUEL_TYPES},
    {field:"taxClass", label:"税区分", labelMap:TAX_LABELS},
    {field:"resaleTrend", label:"リセール傾向", labelMap:RESALE_LABELS},
    {field:"bodyType", label:"車種アイコン", labelMap:BODY_TYPE_LABELS},
    {field:"maintBase", label:"年間メンテ目安(円)", numeric:true, numH:true},
    {field:"shakenCost", label:"車検費用/2年(円)", numeric:true, numH:true},
    {field:"imageUrl", label:"画像URL(任意)"}
  ];
  var fleetSort = { field:null, dir:"asc" }; // dir: "asc" | "desc"

  function fleetSortValue(entry, col){
    if(col.numeric){ var n = parseFloat(entry[col.field]); return isNaN(n) ? 0 : n; }
    if(col.labelMap){ return col.labelMap[entry[col.field]] || entry[col.field] || ""; }
    return entry[col.field] == null ? "" : String(entry[col.field]);
  }

  function buildFleetTheadHTML(){
    var ths = FLEET_COLUMNS.map(function(col){
      var sorted = fleetSort.field === col.field;
      var thClass = col.numH ? ' class="num-h"' : '';
      var wrapClass = "th-wrap" + (sorted ? " sorted-" + fleetSort.dir : "");
      var menuItems =
        '<button type="button" data-field="'+col.field+'" data-dir="asc">昇順で並び替え</button>'+
        '<button type="button" data-field="'+col.field+'" data-dir="desc">降順で並び替え</button>'+
        (sorted ? '<button type="button" data-field="'+col.field+'" data-dir="none">並び替えを解除</button>' : '');
      return '<th'+thClass+'>'+
        '<span class="'+wrapClass+'">'+
          '<span class="th-label">'+esc(col.label)+'</span>'+
          '<button type="button" class="th-sort-btn" data-field="'+col.field+'" title="並び替え" aria-label="'+esc(col.label)+'を並び替え">'+
            '<svg width="9" height="11" viewBox="0 0 9 11" aria-hidden="true"><path class="tri-up" d="M4.5 0L8 4H1Z"></path><path class="tri-down" d="M4.5 11L1 7H8Z"></path></svg>'+
          '</button>'+
          '<div class="th-sort-menu" data-menu="'+col.field+'" hidden>'+menuItems+'</div>'+
        '</span></th>';
    }).join("");
    return "<tr>" + ths + "<th></th></tr>";
  }

  function fleetTableEl(){ return document.getElementById("fleetTable"); }
  function closeAllSortMenus(){
    var table = fleetTableEl();
    if(!table) return;
    Array.prototype.forEach.call(table.querySelectorAll(".th-sort-menu"), function(m){ m.hidden = true; });
  }
  function handleFleetTheadClick(ev){
    var btn = ev.target.closest(".th-sort-btn");
    if(btn){
      var field = btn.dataset.field;
      var menu = fleetTableEl().querySelector('.th-sort-menu[data-menu="'+field+'"]');
      var willOpen = menu && menu.hidden;
      closeAllSortMenus();
      if(menu) menu.hidden = !willOpen;
      return;
    }
    var item = ev.target.closest(".th-sort-menu button");
    if(item){
      var f = item.dataset.field, dir = item.dataset.dir;
      if(dir === "none"){ fleetSort.field = null; fleetSort.dir = "asc"; }
      else { fleetSort.field = f; fleetSort.dir = dir; }
      renderFleetTable();
    }
  }
  document.addEventListener("click", function(ev){
    if(!ev.target.closest(".th-sort-menu") && !ev.target.closest(".th-sort-btn")){
      closeAllSortMenus();
    }
  });

  /* ---- JSONエクスポート / インポート ---- */
  function exportFleetJSON(){
    var data = JSON.stringify(state.master, null, 2);
    var blob = new Blob([data], {type:"application/json"});
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    var ts = new Date();
    function pad(n){ return String(n).padStart(2,"0"); }
    a.href = url;
    a.download = "car-fleet-" + ts.getFullYear() + pad(ts.getMonth()+1) + pad(ts.getDate()) + ".json";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function(){ URL.revokeObjectURL(url); }, 1000);
  }

  function sanitizeImportedEntry(raw, idx){
    raw = (raw && typeof raw === "object") ? raw : {};
    var fallbackId = "import-" + Date.now().toString(36) + "-" + idx;
    var price = parseFloat(raw.price), economy = parseFloat(raw.economy),
        maintBase = parseFloat(raw.maintBase), shakenCost = parseFloat(raw.shakenCost);
    return {
      id: (typeof raw.id === "string" && raw.id) ? raw.id : fallbackId,
      maker: raw.maker ? String(raw.maker) : "メーカー名",
      model: raw.model ? String(raw.model) : "モデル名",
      grade: raw.grade ? String(raw.grade) : "グレード名",
      price: isNaN(price) ? 0 : price,
      fuelType: FUEL_TYPES[raw.fuelType] ? raw.fuelType : "regular",
      economy: isNaN(economy) ? 15 : economy,
      taxClass: TAX_TABLE.hasOwnProperty(raw.taxClass) ? raw.taxClass : "to1500",
      resaleTrend: RESALE_CURVES.hasOwnProperty(raw.resaleTrend) ? raw.resaleTrend : "standard",
      maintBase: isNaN(maintBase) ? 45000 : maintBase,
      shakenCost: isNaN(shakenCost) ? 90000 : shakenCost,
      bodyType: BODY_TYPE_LABELS.hasOwnProperty(raw.bodyType) ? raw.bodyType : "hatch",
      imageUrl: raw.imageUrl ? String(raw.imageUrl) : ""
    };
  }

  function importFleetJSON(text){
    var parsed;
    try{ parsed = JSON.parse(text); }
    catch(err){ window.alert("JSONの形式が正しくありません。ファイルの内容を確認してください。"); return; }

    var list = Array.isArray(parsed) ? parsed : (parsed && Array.isArray(parsed.master) ? parsed.master : null);
    if(!list){ window.alert("車種データの配列が見つかりませんでした。エクスポートしたJSONファイルを指定してください。"); return; }
    if(!list.length){ window.alert("インポートする車種データがありません。"); return; }
    if(!window.confirm(list.length + "件の車種データをインポートします。現在の車種データはすべて置き換えられます。よろしいですか？")) return;

    var seenIds = {};
    var sanitized = list.map(function(raw, idx){
      var e = sanitizeImportedEntry(raw, idx);
      var base = e.id, n = 1;
      while(seenIds[e.id]){ e.id = base + "-" + n; n++; }
      seenIds[e.id] = true;
      return e;
    });

    state.master = sanitized;
    state.cards.forEach(function(c){
      if(!findEntry(c.gradeId)){ c.gradeId = state.master[0].id; c.price = null; }
    });
    fleetSort.field = null; fleetSort.dir = "asc";
    persist();
    renderAll();
    window.alert(sanitized.length + "件の車種データをインポートしました。");
  }

  function renderFleetTable(){
    var table = document.getElementById("fleetTable");
    var thead = table.querySelector("thead");
    var tbody = table.querySelector("tbody");
    thead.innerHTML = buildFleetTheadHTML();
    thead.removeEventListener("click", handleFleetTheadClick);
    thead.addEventListener("click", handleFleetTheadClick);
    tbody.innerHTML = "";

    var rows = state.master;
    if(fleetSort.field){
      var activeCol = null;
      for(var i=0;i<FLEET_COLUMNS.length;i++){ if(FLEET_COLUMNS[i].field === fleetSort.field){ activeCol = FLEET_COLUMNS[i]; break; } }
      if(activeCol){
        rows = state.master.slice().sort(function(a,b){
          var va = fleetSortValue(a, activeCol), vb = fleetSortValue(b, activeCol);
          var cmp = (typeof va === "number" && typeof vb === "number") ? (va - vb) : String(va).localeCompare(String(vb), "ja");
          return fleetSort.dir === "desc" ? -cmp : cmp;
        });
      }
    }

    rows.forEach(function(entry){
      var tr = document.createElement("tr");
      tr.dataset.id = entry.id;
      var econUnit = entry.fuelType === "ev" ? "km/kWh" : "km/L";

      tr.innerHTML =
        '<td><input data-f="maker" value="'+esc(entry.maker)+'"></td>'+
        '<td><input data-f="model" value="'+esc(entry.model)+'"></td>'+
        '<td><input data-f="grade" value="'+esc(entry.grade)+'"></td>'+
        '<td class="num"><input data-f="price" type="number" min="0" step="1000" value="'+entry.price+'"></td>'+
        '<td class="num"><input data-f="economy" type="number" min="0" step="0.1" value="'+entry.economy+'"></td>'+
        '<td><select data-f="fuelType">'+ fleetSelectOptions(FUEL_TYPES, entry.fuelType) +'</select></td>'+
        '<td><select data-f="taxClass">'+ fleetSelectOptions(TAX_LABELS, entry.taxClass) +'</select></td>'+
        '<td><select data-f="resaleTrend">'+ fleetSelectOptions(RESALE_LABELS, entry.resaleTrend) +'</select></td>'+
        '<td><select data-f="bodyType">'+ fleetSelectOptions(BODY_TYPE_LABELS, entry.bodyType) +'</select></td>'+
        '<td class="num"><input data-f="maintBase" type="number" min="0" step="1000" value="'+entry.maintBase+'"></td>'+
        '<td class="num"><input data-f="shakenCost" type="number" min="0" step="1000" value="'+entry.shakenCost+'"></td>'+
        '<td><input data-f="imageUrl" type="text" placeholder="https://..." value="'+esc(entry.imageUrl||"")+'"></td>'+
        '<td><div class="row-actions"><button class="mini-btn danger" data-act="del">削除</button></div></td>';

      tbody.appendChild(tr);

      Array.prototype.forEach.call(tr.querySelectorAll("[data-f]"), function(input){
        var field = input.dataset.f;
        var evt = (input.tagName === "SELECT") ? "change" : "input";
        input.addEventListener(evt, function(){
          var val = input.value;
          if(field==="price" || field==="economy" || field==="maintBase" || field==="shakenCost"){
            val = parseFloat(val); if(isNaN(val)) val = 0;
          }
          entry[field] = val;
          persist();
          renderConditionRow(); renderGrid();
          if(field === "fuelType"){ renderFleetTable(); } // km/L・km/kWh の単位表示を更新
        });
      });

      tr.querySelector('[data-act="del"]').addEventListener("click", function(){
        if(state.master.length <= 1){ return; }
        var inUse = state.cards.some(function(c){ return c.gradeId === entry.id; });
        var msg = inUse
          ? "この車種は比較表で使用中です。削除すると該当する車は別の車種に切り替わります。削除しますか？"
          : "この車種データを削除しますか？この操作は取り消せません。";
        if(!window.confirm(msg)) return;
        state.master = state.master.filter(function(e){ return e.id !== entry.id; });
        state.cards.forEach(function(c){
          if(c.gradeId === entry.id){ c.gradeId = state.master[0].id; c.price = null; }
        });
        persist();
        renderAll();
      });
    });
  }

  document.getElementById("addFleetRow").addEventListener("click", function(){
    var newEntry = {
      id: uid("custom"), maker:"メーカー名", model:"モデル名", grade:"グレード名",
      price: 2000000, fuelType:"regular", economy:18.0, taxClass:"to1500",
      resaleTrend:"standard", maintBase:45000, shakenCost:90000, bodyType:"hatch", imageUrl:""
    };
    state.master.push(newEntry);
    persist();
    renderFleetTable();
    renderGrid(); // 新しい車種をすぐに比較表のプルダウンから選べるようにする
    document.getElementById("fleetEditor").open = true;
    var lastInput = document.querySelector('#fleetTable tbody tr:last-child input[data-f="maker"]');
    if(lastInput){ lastInput.focus(); lastInput.select(); }
  });

  document.getElementById("resetFleet").addEventListener("click", function(){
    if(!window.confirm("車種データを初期状態に戻します。追加・編集した内容は失われます。よろしいですか？")) return;
    state.master = (INITIAL_MASTER || DEFAULT_MASTER).map(function(e){ return Object.assign({}, e); });
    state.cards.forEach(function(c){
      if(!findEntry(c.gradeId)){ c.gradeId = state.master[0].id; c.price = null; }
    });
    fleetSort.field = null; fleetSort.dir = "asc";
    persist();
    renderAll();
  });

  document.getElementById("exportFleetJson").addEventListener("click", function(){
    exportFleetJSON();
  });

  document.getElementById("importFleetJsonBtn").addEventListener("click", function(){
    document.getElementById("importFleetJsonInput").click();
  });

  document.getElementById("importFleetJsonInput").addEventListener("change", function(ev){
    var file = ev.target.files && ev.target.files[0];
    ev.target.value = "";
    if(!file) return;
    var reader = new FileReader();
    reader.onload = function(){ importFleetJSON(String(reader.result)); };
    reader.onerror = function(){ window.alert("ファイルの読み込みに失敗しました。"); };
    reader.readAsText(file);
  });

  /* ============================================================
   * まとめ描画・起動
   * ========================================================== */
  function renderAll(){
    renderConditionRow();
    renderGrid();
    renderFleetTable();
  }

  function boot(){
    fetchFleetData().then(function(fleet){
      INITIAL_MASTER = fleet;
      return loadState(fleet).then(function(s){
        state = s;
        if(!state.cards){
          var ids = DEFAULT_CARD_GRADE_IDS.filter(function(id){ return findEntry(id); });
          if(!ids.length){ ids = state.master.slice(0,3).map(function(e){ return e.id; }); }
          state.cards = ids.map(function(id){ return {cardId: uid("card"), gradeId:id, price:null}; });
        }
        renderAll();
      });
    });
  }

  boot();

})();
