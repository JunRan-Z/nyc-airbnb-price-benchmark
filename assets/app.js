(function () {
  "use strict";
  var D = window.LISTINGS, C = D.columns, N = C.price.length;
  var $ = function (id) { return document.getElementById(id); };

  var T = {
    en: {
      title: "NYC Airbnb Host Price Benchmark",
      lead: "Is your nightly asking price high or low? Compare it with listings that are actually similar.",
      whatH: "What this site is",
      what: "A price-comparison tool for New York City Airbnb hosts, built on a late-2022 snapshot of public listing data combined with MTA subway station locations. It shows the typical range of asking prices for properties like yours.",
      howH: "How to use it",
      how1: "Choose your borough, neighbourhood, room type and guest capacity. Subway distance is optional.",
      how2: "Type your nightly asking price.",
      how3: "Read the reference range (middle 50% of comparable listings) and where your price falls. With fewer than 30 comparables, widen the filters.",
      toolH: "Check your price", borough: "Borough", hood: "Neighbourhood", room: "Room type", guests: "Guests", band: "Distance to subway", mine: "Your asking price ($)",
      all: "All", sN: "Comparable listings", sRange: "Reference range (25th–75th percentile)", sMed: "Median asking price", sShare: "Priced at or below yours",
      few: "⚠ Fewer than 30 comparable listings: widen your filters (try removing subway distance, then neighbourhood).",
      none: "⚠ No listings match these filters.",
      below: "▼ Your price is below the typical range.", above: "▲ Your price is above the typical range.", inside: "● Your price is inside the typical range.",
      noPrice: "Enter a price to see where it falls.",
      histH: "Price distribution of comparable listings", histS: "$25 bins; the vertical line is your price",
      mapH: "Where the comparables are", mapS: "One dot per listing; grey dots are all other listings", yourPrice: "Your price", listings: "listings", median: "median",
      findH: "What the data shows",
      c1H: "Manhattan and Brooklyn hold most listings", c1S: "Number of listings and median nightly asking price by borough",
      c2H: "Entire homes ask more than private rooms", c2S: "Bar = middle 50% of asking prices; vertical tick = median",
      c3H: "Neighbourhood matters for similar properties", c3S: "Median asking price (listing count). Neighbourhoods with 100+ listings in all three groups",
      c4H: "Citywide, listings near the subway ask more…", c4S: "Median asking price by straight-line distance to the nearest station, all listings mixed together",
      c5H: "…but like for like, there is no consistent premium", c5S: "Each column is one neighbourhood + room type + guest group with 20+ listings in both bands ({n} groups). Value = median at 0–0.5 km compared with 0.5–1 km.",
      up: "Closer asks more", down: "Closer asks less", same: "No difference",
      matchNote: "Closer listings ask more in {up} groups, less in {down}, and the same in {same}. The typical (median) difference is {med}.",
      c6H: "Some segments have much wider price ranges than others", c6S: "Middle 50% of asking prices for segments with 100+ listings; tightest (relative to median) at top",
      dataH: "Data and limits",
      dataNote: "{raw} rows in the source file; removed {dup} duplicates, {zero} zero-price rows and {out} prices below $10 or above $1,000, leaving {n} listings.",
      limits: "These are asking prices from a historical snapshot, not current prices, bookings or revenue. The benchmarks do not apply to listings above $1,000. Subway distance is straight-line, and listing coordinates are approximate.",
      disclaimer: "Independent project. Not affiliated with or endorsed by Airbnb or the MTA.",
      lang: "中文",
      roomNames: ["Entire home/apt", "Private room", "Shared room", "Hotel room"], bandNames: ["0–0.5 km", "0.5–1 km", "1 km+"],
      heat: ["Entire home, 1-2", "Entire home, 3-4", "Private room, 1-2"], distance: "Distance"
    },
    zh: {
      title: "纽约 Airbnb 房东定价参考",
      lead: "你的每晚挂牌价偏高还是偏低？请和真正类似的房源比较。",
      whatH: "这个网站是干什么的",
      what: "给纽约市 Airbnb 房东用的价格对比工具。数据是 2022 年底的公开房源快照，并结合了 MTA 地铁站位置。它显示和你条件相近的房源通常挂什么价。",
      howH: "怎么使用",
      how1: "选择行政区、社区、房型和可住人数。地铁距离可以不选。",
      how2: "输入你的每晚挂牌价。",
      how3: "查看参考价格区间（可比房源中间 50% 的价格）以及你的价格落在哪里。可比房源少于 30 条时，请放宽筛选条件。",
      toolH: "查一下你的价格", borough: "行政区", hood: "社区", room: "房型", guests: "可住人数", band: "离地铁距离", mine: "你的挂牌价（美元）",
      all: "全部", sN: "可比房源数", sRange: "参考价格区间（25%–75% 分位）", sMed: "中位价", sShare: "不高于你价格的比例",
      few: "⚠ 可比房源少于 30 条：请放宽筛选（先取消地铁距离，再扩大社区范围）。",
      none: "⚠ 没有符合条件的房源。",
      below: "▼ 你的价格低于常见区间。", above: "▲ 你的价格高于常见区间。", inside: "● 你的价格在常见区间内。",
      noPrice: "输入价格后查看它的位置。",
      histH: "可比房源的价格分布", histS: "每 25 美元一组；竖线是你的价格",
      mapH: "可比房源在哪里", mapS: "每个点是一套房源；灰点是其他房源", yourPrice: "你的价格", listings: "套", median: "中位价",
      findH: "数据说明了什么",
      c1H: "房源主要集中在 Manhattan 和 Brooklyn", c1S: "各行政区的房源数和每晚挂牌中位价",
      c2H: "整套房源的价格高于单间", c2S: "色条 = 中间 50% 的价格；竖线刻度 = 中位价",
      c3H: "同类房源换个社区，价格差别很大", c3S: "挂牌中位价（房源数）。只列出三类房源都有 100 套以上的社区",
      c4H: "全市来看，离地铁近的房源更贵……", c4S: "按到最近地铁站的直线距离分组的中位价，所有房源混在一起",
      c5H: "……但同类相比，并没有稳定的溢价", c5S: "每根柱子是一个“社区 + 房型 + 人数”组合，两个距离段都有 20 套以上（共 {n} 组）。数值 = 0–0.5 km 中位价相对 0.5–1 km 的差异。",
      up: "近的更贵", down: "近的更便宜", same: "无差异",
      matchNote: "近地铁房源在 {up} 组中更贵，在 {down} 组中更便宜，{same} 组持平。差异的中位数为 {med}。",
      c6H: "有些细分市场的价格范围宽得多", c6S: "房源数 100 以上的细分市场中间 50% 价格区间；相对中位价最集中的排在上面",
      dataH: "数据与局限",
      dataNote: "原始文件 {raw} 行；去掉 {dup} 条重复、{zero} 条零价格和 {out} 条低于 10 或高于 1,000 美元的记录，剩余 {n} 套房源。",
      limits: "这些是历史快照中的挂牌价，不代表当前价格、实际预订或收入。结论不适用于 1,000 美元以上的房源。地铁距离为直线距离，房源坐标为近似值。",
      disclaimer: "独立项目，与 Airbnb 或 MTA 无任何关联，也未获其认可。",
      lang: "English",
      roomNames: ["整套房源", "单间", "合住房间", "酒店房间"], bandNames: ["0–0.5 km", "0.5–1 km", "1 km 以上"],
      heat: ["整套，1-2 人", "整套，3-4 人", "单间，1-2 人"], distance: "距离"
    }
  };

  // ---------------------------------------------------------------- helpers
  function quantile(sorted, q) {
    if (!sorted.length) return NaN;
    var p = (sorted.length - 1) * q, lo = Math.floor(p), hi = Math.ceil(p);
    return sorted[lo] + (sorted[hi] - sorted[lo]) * (p - lo);
  }
  function summary(prices) {
    var s = prices.slice().sort(function (a, b) { return a - b; });
    return { n: s.length, p25: quantile(s, .25), med: quantile(s, .5), p75: quantile(s, .75), sorted: s };
  }
  function group(keyOf, keep) {
    var g = new Map();
    for (var i = 0; i < N; i++) {
      if (keep && !keep(i)) continue;
      var k = keyOf(i), a = g.get(k);
      if (!a) g.set(k, a = []);
      a.push(C.price[i]);
    }
    return g;
  }
  var money = function (v) { return "$" + Math.round(v).toLocaleString("en-US"); };
  var num = function (v) { return v.toLocaleString("en-US"); };
  var signed = function (v) { return (v > 0 ? "+" : "") + (v * 100).toFixed(1) + "%"; };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var fill = function (s, o) { return s.replace(/\{(\w+)\}/g, function (_, k) { return o[k]; }); };
  var tipAttr = function (s) { return ' data-tip="' + esc(s) + '"'; };

  // ---------------------------------------------------------------- state
  var params = new URLSearchParams(location.hash.slice(1));
  var lang = params.get("lang") || ((navigator.language || "").toLowerCase().indexOf("zh") === 0 ? "zh" : "en");
  if (!T[lang]) lang = "en";
  function pick(name, list, fallback) {
    var v = params.get(name);
    if (v === null) return fallback;
    if (v === "all") return -1;
    var i = list.indexOf(v);
    return i < 0 ? fallback : i;
  }
  var state = {
    borough: pick("b", D.boroughs, D.boroughs.indexOf("Brooklyn")),
    hood: pick("n", D.hoods, D.hoods.indexOf("Williamsburg")),
    room: pick("r", D.rooms, 0),
    guests: pick("g", D.guests, 0),
    band: pick("d", D.bands, -1),
    price: params.has("p") ? Number(params.get("p")) : 150
  };
  function saveHash() {
    var q = new URLSearchParams();
    var name = function (list, i) { return i < 0 ? "all" : list[i]; };
    q.set("b", name(D.boroughs, state.borough)); q.set("n", name(D.hoods, state.hood));
    q.set("r", name(D.rooms, state.room)); q.set("g", name(D.guests, state.guests));
    q.set("d", name(D.bands, state.band)); q.set("p", state.price || ""); q.set("lang", lang);
    history.replaceState(null, "", "#" + q.toString());
  }

  // ---------------------------------------------------------------- filters
  function options(sel, items, current) {
    sel.innerHTML = '<option value="-1">' + esc(T[lang].all) + "</option>" + items.map(function (it) {
      return '<option value="' + it[0] + '">' + esc(it[1]) + "</option>";
    }).join("");
    sel.value = String(current);
  }
  var hoodBorough = [];
  for (var i = 0; i < N; i++) hoodBorough[C.hood[i]] = C.borough[i];
  function buildFilters() {
    var t = T[lang], list = function (a) { return a.map(function (v, i) { return [i, v]; }); };
    options($("f-borough"), list(D.boroughs), state.borough);
    options($("f-hood"), list(D.hoods).filter(function (h) { return state.borough < 0 || hoodBorough[h[0]] === state.borough; }), state.hood);
    options($("f-room"), list(t.roomNames), state.room);
    options($("f-guests"), list(D.guests), state.guests);
    options($("f-band"), list(t.bandNames), state.band);
    $("f-price").value = state.price || "";
  }
  ["borough", "hood", "room", "guests", "band"].forEach(function (k) {
    $("f-" + k).addEventListener("change", function (e) {
      state[k] = Number(e.target.value);
      if (k === "borough") state.hood = -1;
      if (k === "hood" && state.hood >= 0) state.borough = hoodBorough[state.hood];
      buildFilters(); renderTool();
    });
  });
  $("f-price").addEventListener("input", function (e) { state.price = Number(e.target.value); renderTool(); });

  function matches(i) {
    return (state.borough < 0 || C.borough[i] === state.borough) && (state.hood < 0 || C.hood[i] === state.hood) &&
      (state.room < 0 || C.room[i] === state.room) && (state.guests < 0 || C.guests[i] === state.guests) &&
      (state.band < 0 || C.band[i] === state.band);
  }

  // ---------------------------------------------------------------- tool
  var selected = [];
  function renderTool() {
    var t = T[lang]; selected = [];
    for (var i = 0; i < N; i++) if (matches(i)) selected.push(i);
    var s = summary(selected.map(function (i) { return C.price[i]; }));
    var mine = state.price > 0 ? state.price : null;
    var share = mine && s.n ? s.sorted.filter(function (p) { return p <= mine; }).length / s.n : null;
    $("s-n").textContent = num(s.n);
    $("s-range").textContent = s.n ? money(s.p25) + " – " + money(s.p75) : "–";
    $("s-med").textContent = s.n ? money(s.med) : "–";
    $("s-share").textContent = share === null ? "–" : Math.round(share * 100) + "%";
    $("verdict").textContent = !s.n ? t.none : s.n < 30 ? t.few : !mine ? t.noPrice : mine < s.p25 ? t.below : mine > s.p75 ? t.above : t.inside;
    histogram(s.sorted, mine);
    drawMap();
    saveHash();
  }

  function niceStep(max) {
    var raw = max / 4, mag = Math.pow(10, Math.floor(Math.log10(raw || 1)));
    return [1, 2, 5, 10].map(function (m) { return m * mag; }).filter(function (v) { return v >= raw; })[0] || 1;
  }
  function histogram(prices, mine) {
    var t = T[lang], CAP = 700, BIN = 25, bins = new Array(CAP / BIN + 1).fill(0);
    prices.forEach(function (p) { bins[Math.min(Math.floor(p / BIN), CAP / BIN)]++; });
    var max = Math.max.apply(null, bins) || 1, step = Math.max(1, niceStep(max)), top = Math.ceil(max / step) * step;
    var grid = "";
    for (var v = step; v <= top; v += step) grid += '<div class="gl" style="bottom:' + (v / top * 100) + '%"><span>' + num(v) + "</span></div>";
    var cols = bins.map(function (c, k) {
      var label = k === CAP / BIN ? money(CAP) + "+" : money(k * BIN) + "–" + money(k * BIN + BIN - 1);
      return '<div class="col"' + tipAttr(label + "\n" + num(c) + " " + t.listings) + '><i style="height:' + (c / top * 100) + "%;min-height:" + (c ? 2 : 0) + 'px"></i></div>';
    }).join("");
    var marker = "";
    if (mine) {
      var x = Math.min(mine / BIN, CAP / BIN + .5) / bins.length * 100;
      marker = '<div class="marker' + (x > 60 ? " flip" : "") + '" style="left:' + x + '%"><span>' + esc(t.yourPrice) + ": " + money(mine) + "</span></div>";
    }
    var ticks = [0, 100, 200, 300, 400, 500, 700].map(function (v) {
      return '<span style="left:' + (v / BIN / bins.length * 100) + '%">' + money(v) + (v === CAP ? "+" : "") + "</span>";
    }).join("");
    $("hist").innerHTML = '<div class="plot">' + grid + '<div class="cols">' + cols + "</div>" + marker + '</div><div class="xaxis">' + ticks + "</div>";
  }

  var projected = [];
  function css(name) { return getComputedStyle(document.documentElement).getPropertyValue(name).trim(); }
  function drawMap() {
    var cv = $("map"), w = cv.clientWidth, h = cv.clientHeight, r = window.devicePixelRatio || 1;
    cv.width = w * r; cv.height = h * r;
    var g = cv.getContext("2d"); g.setTransform(r, 0, 0, r, 0, 0); g.clearRect(0, 0, w, h);
    cv.setAttribute("aria-label", T[lang].mapH);
    var base = selected.length ? selected : null, a = Infinity, b = -Infinity, c = Infinity, d = -Infinity;
    for (var k = 0, n = base ? base.length : N; k < n; k++) {
      var i = base ? base[k] : k;
      a = Math.min(a, C.lon[i]); b = Math.max(b, C.lon[i]); c = Math.min(c, C.lat[i]); d = Math.max(d, C.lat[i]);
    }
    var cos = Math.cos(40.7 * Math.PI / 180), pad = 12;
    var spanX = Math.max((b - a) * cos, 150), spanY = Math.max(d - c, 150);
    var sc = Math.min((w - 2 * pad) / spanX, (h - 2 * pad) / spanY), mx = (a + b) / 2, my = (c + d) / 2;
    var X = function (i) { return w / 2 + (C.lon[i] - mx) * cos * sc; }, Y = function (i) { return h / 2 - (C.lat[i] - my) * sc; };
    g.fillStyle = css("--context");
    for (var j = 0; j < N; j++) { var x = X(j), y = Y(j); if (x > -2 && x < w + 2 && y > -2 && y < h + 2) g.fillRect(x - 1, y - 1, 2, 2); }
    var colors = [css("--band0"), css("--band1"), css("--band2")], rad = selected.length > 3000 ? 1.6 : selected.length > 600 ? 2.4 : 3.5;
    projected = selected.map(function (i) {
      var p = [X(i), Y(i), i];
      g.fillStyle = colors[C.band[i]]; g.beginPath(); g.arc(p[0], p[1], rad, 0, 6.2832); g.fill();
      return p;
    });
  }

  // ---------------------------------------------------------------- findings
  function barRows(el, rows, max) {
    el.innerHTML = '<div class="rows">' + rows.map(function (r) {
      return '<div class="row"' + tipAttr(r.tip) + '><span class="name">' + esc(r.name) + '</span><span class="track"><i class="bar" style="width:' + (r.value / max * 100) + '%"></i></span><span class="val">' + r.label + "</span></div>";
    }).join("") + "</div>";
  }
  function rangeRow(name, s, max, alt) {
    var t = T[lang], tip = name + "\n25%: " + money(s.p25) + "  " + t.median + ": " + money(s.med) + "  75%: " + money(s.p75) + "\n" + num(s.n) + " " + t.listings;
    return '<div class="row"' + tipAttr(tip) + '><span class="name" title="' + esc(name) + '">' + esc(name) + '</span><span class="track"><i class="range' + (alt ? " alt" : "") + '" style="left:' + (s.p25 / max * 100) + "%;width:" + ((s.p75 - s.p25) / max * 100) + '%"></i><i class="tick" style="left:' + (s.med / max * 100) + '%"></i></span><span class="val">' + money(s.med) + ' <span class="extra muted">(' + money(s.p25) + "–" + money(s.p75) + ")</span></span></div>";
  }
  function legend(el, items) {
    el.innerHTML = items.map(function (x) { return '<span><i style="background:var(' + x[0] + ')"></i>' + esc(x[1]) + "</span>"; }).join("");
  }

  function renderFindings() {
    var t = T[lang];
    // boroughs
    var by = Array.from(group(function (i) { return C.borough[i]; })).map(function (e) { return { b: e[0], s: summary(e[1]) }; })
      .sort(function (a, b) { return b.s.n - a.s.n; });
    barRows($("c-borough"), by.map(function (o) {
      return { name: D.boroughs[o.b], value: o.s.n, label: num(o.s.n) + ' <span class="extra muted">· ' + money(o.s.med) + "</span>", tip: D.boroughs[o.b] + "\n" + num(o.s.n) + " " + t.listings + "\n" + t.median + " " + money(o.s.med) };
    }), by[0].s.n);

    // room type within borough
    legend($("room-legend"), [["--blue", t.roomNames[0]], ["--orange", t.roomNames[1]]]);
    var br = group(function (i) { return C.borough[i] + "|" + C.room[i]; });
    $("c-room").innerHTML = '<div class="rows">' + D.boroughs.map(function (b, bi) {
      return '<div class="group">' + esc(b) + "</div>" + [0, 1].map(function (ro) { return rangeRow(t.roomNames[ro], summary(br.get(bi + "|" + ro)), 350, ro === 1); }).join("");
    }).join("") + "</div>";

    // heatmap
    var core = [[0, 0], [0, 1], [1, 0]];
    var cell = group(function (i) { return C.hood[i] + "|" + C.room[i] + "|" + C.guests[i]; });
    var hoods = D.hoods.map(function (name, h) {
      var cells = core.map(function (k) { return cell.get(h + "|" + k[0] + "|" + k[1]) || []; });
      if (cells.some(function (c) { return c.length < 100; })) return null;
      return { name: name, cells: cells.map(summary), all: summary([].concat.apply([], cells)).med };
    }).filter(Boolean).sort(function (a, b) { return b.all - a.all; });
    var meds = [].concat.apply([], hoods.map(function (h) { return h.cells.map(function (c) { return c.med; }); }));
    var lo = Math.min.apply(null, meds), hi = Math.max.apply(null, meds);
    $("c-heat").innerHTML = "<table><thead><tr><th></th>" + t.heat.map(function (x) { return "<th>" + esc(x) + "</th>"; }).join("") + "</tr></thead><tbody>" +
      hoods.map(function (h) {
        return '<tr><th class="name">' + esc(h.name) + "</th>" + h.cells.map(function (c) {
          var f = (c.med - lo) / (hi - lo), from = [204, 227, 253], to = [14, 61, 126];
          var rgb = from.map(function (v, k) { return Math.round(v + (to[k] - v) * f); });
          return '<td style="background:rgb(' + rgb + ");color:" + (f > .42 ? "#fff" : "#0b0b0b") + '">' + money(c.med) + "<small>(" + num(c.n) + ")</small></td>";
        }).join("") + "</tr>";
      }).join("") + "</tbody></table>";

    // citywide distance
    var bands = group(function (i) { return C.band[i]; });
    var bs = [0, 1, 2].map(function (k) { return summary(bands.get(k)); });
    barRows($("c-city"), bs.map(function (s, k) {
      return { name: t.bandNames[k], value: s.med, label: money(s.med) + ' <span class="extra muted">· n=' + num(s.n) + "</span>", tip: t.bandNames[k] + "\n" + t.median + " " + money(s.med) + "\n" + num(s.n) + " " + t.listings };
    }), Math.max.apply(null, bs.map(function (s) { return s.med; })));

    // like for like
    var four = group(function (i) { return C.hood[i] + "|" + C.room[i] + "|" + C.guests[i] + "|" + C.band[i]; });
    var pairs = [];
    four.forEach(function (near, key) {
      var p = key.split("|");
      if (p[3] !== "0" || near.length < 20) return;
      var far = four.get(p[0] + "|" + p[1] + "|" + p[2] + "|1");
      if (!far || far.length < 20) return;
      var a = summary(near).med, b = summary(far).med;
      pairs.push({ name: D.hoods[p[0]] + " · " + t.roomNames[p[1]] + " · " + D.guests[p[2]], diff: a / b - 1, a: a, b: b, na: near.length, nb: far.length });
    });
    pairs.sort(function (x, y) { return y.diff - x.diff; });
    var top = .8, bottom = .5, span = top + bottom, zero = top / span * 100;
    var grid = [.75, .5, .25, 0, -.25, -.5].map(function (v) {
      return '<div class="gl" style="top:' + ((top - v) / span * 100) + "%" + (v === 0 ? ";border-color:var(--axis)" : "") + '"><span>' + (v > 0 ? "+" : "") + v * 100 + "%</span></div>";
    }).join("");
    $("c-match").innerHTML = '<div class="diverge">' + grid + pairs.map(function (p) {
      var cls = p.diff > 0 ? "up" : p.diff < 0 ? "down" : "zero", hgt = Math.abs(p.diff) / span * 100;
      var pos = p.diff >= 0 ? "bottom:" + (100 - zero) + "%" : "top:" + zero + "%";
      var tip = p.name + "\n" + t.bandNames[0] + ": " + money(p.a) + " (n=" + p.na + ")\n" + t.bandNames[1] + ": " + money(p.b) + " (n=" + p.nb + ")\n" + signed(p.diff);
      return '<div class="dcol"' + tipAttr(tip) + '><i class="' + cls + '" style="' + pos + ";height:" + hgt + '%"></i></div>';
    }).join("") + "</div>";
    var up = pairs.filter(function (p) { return p.diff > 0; }).length, down = pairs.filter(function (p) { return p.diff < 0; }).length;
    var mid = summary(pairs.map(function (p) { return p.diff; })).med;
    legend($("div-legend"), [["--blue", t.up], ["--red", t.down], ["--neutral", t.same]]);
    $("c5S").textContent = fill(t.c5S, { n: pairs.length });
    $("match-note").textContent = fill(t.matchNote, { up: up, down: down, same: pairs.length - up - down, med: signed(mid) });

    // spread by segment
    var seg = Array.from(group(function (i) { return C.borough[i] + "|" + C.room[i] + "|" + C.guests[i]; })).filter(function (e) { return e[1].length >= 100; })
      .map(function (e) {
        var p = e[0].split("|"), s = summary(e[1]);
        return { name: D.boroughs[p[0]] + " · " + t.roomNames[p[1]] + " · " + D.guests[p[2]], s: s, rel: (s.p75 - s.p25) / s.med };
      }).sort(function (a, b) { return a.rel - b.rel; });
    var smax = Math.max.apply(null, seg.map(function (x) { return x.s.p75; })) * 1.03;
    $("c-spread").innerHTML = '<div class="rows">' + seg.map(function (x) { return rangeRow(x.name, x.s, smax, false); }).join("") + "</div>";

    $("data-note").textContent = fill(t.dataNote, { raw: num(D.rawRows), dup: D.removed.duplicates, zero: D.removed.zeroPrice, out: D.removed.outside, n: num(N) });
  }

  // ---------------------------------------------------------------- tooltip
  var tip = $("tip");
  function showTip(text, x, y) {
    tip.textContent = text; tip.hidden = false;
    tip.style.left = Math.min(x + 14, window.innerWidth - tip.offsetWidth - 8) + "px";
    tip.style.top = Math.min(y + 14, window.innerHeight - tip.offsetHeight - 8) + "px";
  }
  document.addEventListener("pointermove", function (e) {
    var el = e.target.closest && e.target.closest("[data-tip]");
    if (el) return showTip(el.getAttribute("data-tip"), e.clientX, e.clientY);
    if (e.target.id === "map") {
      var box = e.target.getBoundingClientRect(), x = e.clientX - box.left, y = e.clientY - box.top, best = null, bd = 64;
      projected.forEach(function (p) { var d = (p[0] - x) * (p[0] - x) + (p[1] - y) * (p[1] - y); if (d < bd) { bd = d; best = p[2]; } });
      if (best !== null) {
        var t = T[lang];
        return showTip(D.hoods[C.hood[best]] + "\n" + t.roomNames[C.room[best]] + " · " + D.guests[C.guests[best]] + "\n" + money(C.price[best]) + "\n" + t.distance + ": " + t.bandNames[C.band[best]], e.clientX, e.clientY);
      }
    }
    tip.hidden = true;
  });
  document.addEventListener("scroll", function () { tip.hidden = true; }, true);

  // ---------------------------------------------------------------- language and start
  function renderAll() {
    var t = T[lang];
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = t.title;
    document.querySelectorAll("[data-i18n]").forEach(function (el) { el.textContent = t[el.getAttribute("data-i18n")]; });
    $("lang").textContent = t.lang;
    legend($("map-legend"), [0, 1, 2].map(function (k) { return ["--band" + k, t.bandNames[k]]; }));
    buildFilters(); renderTool(); renderFindings();
  }
  $("lang").addEventListener("click", function () { lang = lang === "en" ? "zh" : "en"; renderAll(); });
  window.addEventListener("resize", drawMap);
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", drawMap);
  renderAll();
})();
