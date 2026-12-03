// FP-ITTERATOR 2.4.0 — paste this entire file into the Farpost browser console.
(async function FPIterator(){
function normalize(s) { return String(s??"").normalize("NFKC").replace(/\s+/g," ").trim().toLowerCase().replace(/ё/g,"е"); }

function parsePrice(raw) {
  const t=normalize(raw);
  const m=t.match(/(?:^|[^\d])(\d+(?:[ \u00a0\u202f]\d{3})*(?:[,.]\d{1,2})?)(?!\d)/);
  let value=m?Number(m[1].replace(/\s/g,"").replace(",",".")):null;
  if (!Number.isFinite(value)||value<=0) value=null;
  const unit=/(?:\/|за\s+)(?:1\s*)?(?:м2|м\^2|кв\.?\s*м|m2)(?![\w])|руб(?:\.|лей)?\s*(?:\/|за)\s*м2/i.test(t)?"m2":/(?:\/|за\s+)(?:1\s*)?(?:упак|пачк|короб)/i.test(t)?"pack":/(?:\/|за\s+)(?:1\s*)?(?:шт|штук)/i.test(t)?"piece":"unknown";
  const kind=/^от\s|\bот\s+\d/u.test(t)?"from":/^\s*до\s/u.test(t)?"to":/\d\s*[-–—]\s*\d/.test(t)?"range":"exact";
  return {value,unit,kind};
}


const BRAND_DICT=[
  [
    "Alpine Floor",
    [
      "alpine floor",
      "альпайн флор",
      "alpinefloor",
      "альпин флор"
    ]
  ],
  [
    "Art East",
    [
      "art east",
      "arteast",
      "арт ист"
    ]
  ],
  [
    "ART Stone",
    [
      "art stone",
      "artstone",
      "арт стоун"
    ]
  ],
  [
    "Tarkett",
    [
      "tarkett",
      "таркетт",
      "таркет"
    ]
  ],
  [
    "Fine Floor",
    [
      "fine floor",
      "finefloor",
      "файн флор"
    ]
  ],
  [
    "Vinilam",
    [
      "vinilam",
      "винилам"
    ]
  ],
  [
    "Quick-Step",
    [
      "quick-step",
      "quick step",
      "quickstep",
      "квик степ"
    ]
  ],
  [
    "Fargo",
    [
      "fargo",
      "фарго"
    ]
  ],
  [
    "Wonderful Vinyl Floor",
    [
      "wonderful vinyl floor",
      "wonderful vinyl",
      "wonderful",
      "вандерфул"
    ]
  ],
  [
    "AquaFloor",
    [
      "aquafloor",
      "aqua floor",
      "аквафлор",
      "аква флор"
    ]
  ],
  [
    "Moduleo",
    [
      "moduleo",
      "модулео"
    ]
  ],
  [
    "Refloor",
    [
      "refloor",
      "рефлор"
    ]
  ],
  [
    "Decoria",
    [
      "decoria",
      "декория"
    ]
  ],
  [
    "Floorwood",
    [
      "floorwood",
      "флорвуд"
    ]
  ],
  [
    "Classen",
    [
      "classen",
      "классен"
    ]
  ],
  [
    "Kronospan",
    [
      "kronospan",
      "кроношпан"
    ]
  ],
  [
    "Egger",
    [
      "egger",
      "эггер"
    ]
  ],
  [
    "Синтерос",
    [
      "синтерос",
      "sinteros"
    ]
  ],
  [
    "Juteks",
    [
      "juteks",
      "ютекс"
    ]
  ],
  [
    "IVC",
    [
      "ivc"
    ]
  ],
  [
    "Ideal",
    [
      "ideal"
    ]
  ],
  [
    "Grabo",
    [
      "grabo",
      "грабо"
    ]
  ],
  [
    "Avers Boden",
    [
      "avers boden",
      "аверс боден",
      "boden"
    ]
  ],
  [
    "Lamiwood",
    [
      "lamiwood",
      "ламивуд"
    ]
  ],
  [
    "Aberhof",
    [
      "aberhof",
      "аберхоф"
    ]
  ],
  [
    "Hoffmann",
    [
      "hoffmann",
      "hoffman",
      "хоффман"
    ]
  ],
  [
    "Stone Floor",
    [
      "stone floor",
      "стоун флор"
    ]
  ],
  [
    "Salag",
    [
      "salag",
      "салаг"
    ]
  ],
  [
    "Primavera",
    [
      "primavera",
      "примавера"
    ]
  ],
  [
    "Timber",
    [
      "timber",
      "тимбер"
    ]
  ],
  [
    "Berry Alloc",
    [
      "berry alloc",
      "berryalloc",
      "берри аллок"
    ]
  ],
  [
    "VinilPol",
    [
      "vinilpol",
      "vinil pol",
      "винилпол"
    ]
  ],
  [
    "Richfloor",
    [
      "richfloor",
      "rich floor",
      "ричфлор"
    ]
  ],
  [
    "MyStep",
    [
      "mystep",
      "my step",
      "май степ"
    ]
  ],
  [
    "Royce",
    [
      "royce",
      "ройс"
    ]
  ],
  [
    "Norland",
    [
      "norland",
      "норланд"
    ]
  ],
  [
    "Mario",
    [
      "mario",
      "марио"
    ]
  ],
  [
    "Куберпол",
    [
      "куберпол",
      "kuberpol",
      "kuber pol"
    ]
  ],
  [
    "Alta Step",
    [
      "alta-step",
      "alta step",
      "altastep",
      "альта степ"
    ]
  ],
  [
    "Kastamonu",
    [
      "kastamonu",
      "кастамону",
      "floorpan",
      "флорпан"
    ]
  ],
  [
    "Home Expert",
    [
      "home expert",
      "homeexpert",
      "хоум эксперт"
    ]
  ],
  [
    "Luxe Mix",
    [
      "luxe mix",
      "luxemix",
      "люкс микс"
    ]
  ]
];
const BRAND_CODES={"ECO16-27":"Alpine Floor","ECO16-19":"Alpine Floor","ECO16-3":"Alpine Floor","ECO16-30":"Alpine Floor","ECO16-21":"Alpine Floor","ECO16-11":"Alpine Floor","ECO16-4":"Alpine Floor","ECO16-2":"Alpine Floor","ECO16-29":"Alpine Floor","ECO16-25":"Alpine Floor","ECO16-34":"Alpine Floor","ECO16-26":"Alpine Floor","ECO16-22":"Alpine Floor","ECO16-15":"Alpine Floor","ECO16-8":"Alpine Floor","ECO16-5":"Alpine Floor","ECO16-12":"Alpine Floor","ECO16-10":"Alpine Floor","ECO16-24":"Alpine Floor","ECO16-23":"Alpine Floor","ECO16-18":"Alpine Floor","ECO16-33":"Alpine Floor","ECO16-32":"Alpine Floor","ECO16-35":"Alpine Floor","ECO16-17":"Alpine Floor","ECO16-1":"Alpine Floor","ECO16-7":"Alpine Floor","ECO16-6":"Alpine Floor","ECO16-9":"Alpine Floor","ECO16-14":"Alpine Floor","ECO16-13":"Alpine Floor","ECO16-16":"Alpine Floor","ECO16-20":"Alpine Floor","ATC45-05":"Art East","ATC45-06":"Art East","ATC45-124":"Art East","ATC45-08":"Art East","ATC45-09":"Art East","ATC45-12":"Art East","ATC45-127":"Art East","ATC45-129":"Art East","ATC45-137":"Art East","ATC45-14":"Art East","ATC45-152":"Art East","ATC45-153":"Art East","ATC45-17":"Art East","ATF213":"Art East","ATP102-2":"Art East","ATP103-2":"Art East","ATP116-2":"Art East","ATP124-2":"Art East","ATP152-2":"Art East","ATP153-2":"Art East","ATP4516-2":"Art East","ATF211":"Art East","ATF250":"Art East","ATF252":"Art East","ATF257":"Art East","ATP4517-2":"Art East","ATC45-122":"Art East","ATC45-23":"Art East","ATC45-10":"Art East","ATC45-13":"Art East","ATF212":"Art East","ATF249":"Art East","ATF251":"Art East","ATF253":"Art East","ATF254":"Art East","ATF255":"Art East","ATF256":"Art East","ATC45-02":"Art East","ECO11-502":"Alpine Floor","ATC45-03":"Art East","ATC45-04":"Art East","ATC45-102":"Art East","ATC45-103":"Art East","ATC45-104":"Art East","ATC45-116":"Art East","ATC45-16":"Art East","ATC45-21":"Art East","ATC45-22":"Art East","ECO11-602":"Alpine Floor","DE2161-19":"Wonderful Vinyl Floor","DE1605-19":"Wonderful Vinyl Floor","DE7809-22":"Wonderful Vinyl Floor","DE1034-22":"Wonderful Vinyl Floor","DE1505-19":"Wonderful Vinyl Floor","DE1108-19":"Wonderful Vinyl Floor","DE1037-22":"Wonderful Vinyl Floor","DE1435-19":"Wonderful Vinyl Floor","DE1715-19":"Wonderful Vinyl Floor","DE4372-19":"Wonderful Vinyl Floor","ECO15-7":"Alpine Floor","ECO11-1902":"Alpine Floor","ATF258":"Art East","ATF248":"Art East","ATC45-01":"Art East","AF3201N":"AquaFloor","AF3202N":"AquaFloor","AF3203N":"AquaFloor","AF3204N":"AquaFloor","AF3205N":"AquaFloor","AF3206N":"AquaFloor","AF3207N":"AquaFloor","AF3208N":"AquaFloor","AF3209N":"AquaFloor","AF3210N":"AquaFloor","AF3211N":"AquaFloor","AF3212N":"AquaFloor","AF3213N":"AquaFloor","AF3214N":"AquaFloor","AF3215N":"AquaFloor","AF3216N":"AquaFloor","AF3217N":"AquaFloor","AF3218N":"AquaFloor","AF3219N":"AquaFloor","AF3220N":"AquaFloor","ECO6-1":"Alpine Floor","ECO6-2":"Alpine Floor","ECO6-3":"Alpine Floor","ECO6-4":"Alpine Floor","ECO6-5":"Alpine Floor","ECO6-6":"Alpine Floor","ECO6-7":"Alpine Floor","ECO6-8":"Alpine Floor","ECO6-9":"Alpine Floor","ECO6-10":"Alpine Floor","ECO6-11":"Alpine Floor","ECO6-12":"Alpine Floor","ATC45-07":"Art East","ATC45-11":"Art East","ATC43":"Art East","ECO15-1":"Alpine Floor","ECO5-21":"Alpine Floor","ECO5-31":"Alpine Floor","ECO5-32":"Alpine Floor","ECO3-4":"Alpine Floor","ECO3-32":"Alpine Floor","ECO15-10":"Alpine Floor","ECO5-36":"Alpine Floor","ECO15-9":"Alpine Floor","ECO5-29":"Alpine Floor","ECO5-35":"Alpine Floor","ECO20-5":"Alpine Floor","ECO20-11":"Alpine Floor","ATF43":"Art East","ECO15-6":"Alpine Floor","ECO5-38":"Alpine Floor","ECO3-30":"Alpine Floor","ECO3-33":"Alpine Floor","ECO15-4":"Alpine Floor","ATP43":"Art East","ECO11-1102":"Alpine Floor","ECO5-34":"Alpine Floor","1034-06":"Alpine Floor","ECO11-1002":"Alpine Floor","ECO11-102":"Alpine Floor","ECO11-1202":"Alpine Floor","ECO11-1302":"Alpine Floor","ECO11-1802":"Alpine Floor","ECO11-202":"Alpine Floor","ECO11-2202":"Alpine Floor","ECO11-2402":"Alpine Floor","ECO11-2502":"Alpine Floor","ECO11-2602":"Alpine Floor","ECO11-2702":"Alpine Floor","ECO11-302":"Alpine Floor","ECO11-402":"Alpine Floor","ECO15-3":"Alpine Floor","ECO15-8":"Alpine Floor","ECO15-2":"Alpine Floor","ECO15-11":"Alpine Floor","ECO15-5":"Alpine Floor","ECO5-14":"Alpine Floor","ECO5-16":"Alpine Floor","ECO5-17":"Alpine Floor","ECO5-19":"Alpine Floor","ECO5-1":"Alpine Floor","ECO5-23":"Alpine Floor","ECO5-27":"Alpine Floor","ECO5-28":"Alpine Floor","ECO5-4":"Alpine Floor","ECO5-25":"Alpine Floor","ECO5-30":"Alpine Floor","ECO5-33":"Alpine Floor","ECO5-37":"Alpine Floor","ECO5-39":"Alpine Floor","ECO20-10":"Alpine Floor","ECO20-9":"Alpine Floor","ECO20-2":"Alpine Floor","ECO20-8":"Alpine Floor","ECO20-4":"Alpine Floor","ECO20-3":"Alpine Floor","ECO20-6":"Alpine Floor","ECO20-1":"Alpine Floor","ECO20-7":"Alpine Floor","ECO3-14":"Alpine Floor","ECO3-31":"Alpine Floor","ECO3-15":"Alpine Floor","ECO3-37":"Alpine Floor","ECO3-38":"Alpine Floor","ECO3-39":"Alpine Floor","ECO3-19":"Alpine Floor","ECO3-1":"Alpine Floor","ECO3-21":"Alpine Floor","ECO3-22":"Alpine Floor","ECO3-23":"Alpine Floor","ECO3-25":"Alpine Floor","ECO3-34":"Alpine Floor","ECO3-29":"Alpine Floor","ECO3-35":"Alpine Floor","ECO3-27":"Alpine Floor","ECO3-36":"Alpine Floor","1003-4":"Norland","1003-3":"Norland","1003-13":"Norland","ECO15-12":"Alpine Floor","ECO15-18":"Alpine Floor","ECO11-1502":"Alpine Floor","ECO3-28":"Alpine Floor","ECO15-13":"Alpine Floor","ECO16-31":"Alpine Floor","ECO15-14":"Alpine Floor","ECO15-15":"Alpine Floor","ECO15-16":"Alpine Floor","ECO15-17":"Alpine Floor","ECO15-19":"Alpine Floor","ECO15-20":"Alpine Floor","ECO15-21":"Alpine Floor","ECO15-22":"Alpine Floor","ECO16-28":"Alpine Floor","ECO11-702":"Alpine Floor","ECO11-802":"Alpine Floor","ECO11-902":"Alpine Floor","ECO5-15":"Alpine Floor","ECO5-22":"Alpine Floor","MSAG08":"MyStep","MSAG07":"MyStep","MSAG04":"MyStep","MSAG01":"MyStep","MSAG05":"MyStep","MSAG02":"MyStep","MSAG03":"MyStep","MSAG06":"MyStep","AF2511PG":"AquaFloor","AF2512PG":"AquaFloor","AF2513PG":"AquaFloor","AF2514PG":"AquaFloor","AF2515PG":"AquaFloor","AF2516PG":"AquaFloor","AF2517PG":"AquaFloor","AF2518PG":"AquaFloor","AF2519PG":"AquaFloor","AF2520PG":"AquaFloor","AF8001XL":"AquaFloor","AF8002XL":"AquaFloor","AF8003XL":"AquaFloor","AF8004XL":"AquaFloor","AF8005XL":"AquaFloor","AF8006XL":"AquaFloor","AF8007XL":"AquaFloor","AF8008XL":"AquaFloor","AF8009XL":"AquaFloor","AF8010XL":"AquaFloor","AF6031":"AquaFloor","AF6032":"AquaFloor","AF6033":"AquaFloor","AF6034":"AquaFloor","AF6041":"AquaFloor","AF6042":"AquaFloor","AF6043":"AquaFloor","AF6051":"AquaFloor","AF6052":"AquaFloor","AF6053":"AquaFloor","AF2501PG":"AquaFloor","AF2502PG":"AquaFloor","AF2503PG":"AquaFloor","AF2504PG":"AquaFloor","AF2505PG":"AquaFloor","AF2506PG":"AquaFloor","AF2507PG":"AquaFloor","AF2508PG":"AquaFloor","AF2509PG":"AquaFloor","AF2510PG":"AquaFloor","AF7001VS":"AquaFloor","AF7002VS":"AquaFloor","AF7003VS":"AquaFloor","AF7004VS":"AquaFloor","AF7005VS":"AquaFloor","AF5504":"AquaFloor","AF5516":"AquaFloor","AF5517":"AquaFloor","AF2551PGCH":"AquaFloor","AF2552PGCH":"AquaFloor","AF2553PGCH":"AquaFloor","AF2554PGCH":"AquaFloor","AF2555PGCH":"AquaFloor","AF2556PGCH":"AquaFloor","AF2557PGCH":"AquaFloor","AF2558PGCH":"AquaFloor","AF2559PGCH":"AquaFloor","AF2560PGCH":"AquaFloor","ABSPC171":"Avers Boden","ABSPC942":"Avers Boden","ABSPC312":"Avers Boden","ABSPC017":"Avers Boden","ABSPC043":"Avers Boden","ABSPC099":"Avers Boden","ABSPC216":"Avers Boden","ABSPC237":"Avers Boden","ABSPC202":"Avers Boden","ABSPC018":"Avers Boden","ABSPC824":"Avers Boden","AF7005":"AquaFloor"};
function fold(t){return String(t??"").normalize("NFKC").toLowerCase().replace(/ё/g,"е").replace(/[^\p{L}\p{N}]+/gu," ").trim();}
function codeTokens(t){return [...String(t).normalize("NFKC").toUpperCase().replace(/[–—]/g,"-").matchAll(/(?:ECO|ЕСО)\s*-?\s*\d{1,2}\s*-\s*\d{1,4}|\b(?:ABSPC|AF|MSAG)\d+[A-Z]*\b|(?:ATC|АТС|ATF|АТФ|ATP|АТР)\s*\d+(?:-\d+)?|\bDE\s*\d{4}-\d{2}|\b(?:1003|1034|1067|1056|1023|1012)-\d{1,2}\b/g)].map(m=>m[0].replace(/\s/g,"").replace(/^ЕСО/,"ECO").replace(/^ECO-/,"ECO").replace(/^АТС/,"ATC").replace(/^АТФ/,"ATF").replace(/^АТР/,"ATP"));}
function identifyBrand(title){
  const t=normalize(title), f=" "+fold(title)+" ";
  const direct=BRAND_DICT.find(([,aliases])=>aliases.some(a=>f.includes(" "+fold(a)+" ")))?.[0];
  if(direct)return {brand:direct,brandSource:"Название"};
  const inferred=[...new Set(codeTokens(title).map(k=>BRAND_CODES[k]).filter(Boolean))];
  if(inferred.length===1)return {brand:inferred[0],brandSource:"Артикул из выборки"};
  if(inferred.length>1)return {brand:"Не определён",brandSource:"Конфликт артикулов"};
  const rules=[
    ["Art East",/(?:^|[^\p{L}\p{N}])(?:atc|атс|atf|атф|atp|атр)(?:\s*\d|(?![\p{L}\p{N}]))|\bart\s+(?:tile|click)\b/iu],
    ["Alpine Floor",/(?:^|[^\p{L}\p{N}])(?:eco|есо)[\s-]*(?:3|5|6|11|15|16|20)-\d{1,4}/iu],
    ["Avers Boden",/\babspc\d{3,}/i],["AquaFloor",/\baf\d{4}[a-z]*\b/i],
    ["Wonderful Vinyl Floor",/\bnatural relief\s+de\s*\d{4}-\d{2}/i],["MyStep",/\bmsag\d{2,}/i],["Tarkett",/\b(?:lounge|blues)\s+dryback\b/i]
  ];
  const matched=rules.filter(([,re])=>re.test(t));
  return matched.length===1?{brand:matched[0][0],brandSource:"Предположение по серии"}:{brand:"Не определён",brandSource:""};
}
function inferPriceUnit(priceText,title){
  const parsed=parsePrice(priceText);
  if(parsed.unit!=="unknown")return {...parsed,source:"Цена"};
  const t=normalize(title);
  const patterns=[
    ["m2",/(?:цен[аы]\s*[:=]?\s*(?:за\s*)?|(?:^|[^\p{L}])за\s+|(?:₽|руб\.?|р\.)\s*\/\s*)(?:1\s*)?(?:м\s*2|м\^2|кв\.?\s*м(?:етр(?:а)?)?|m2)(?![\p{L}\p{N}])/iu],
    ["pack",/(?:цен[аы]\s*[:=]?\s*(?:за\s*)?|(?:^|[^\p{L}])за\s+|(?:₽|руб\.?|р\.)\s*\/\s*)(?:1\s*)?(?:упаковк[уаи]|пачк[уаи]|коробк[уаи]|уп\.?)(?![\p{L}\p{N}])/iu],
    ["piece",/(?:цен[аы]\s*[:=]?\s*(?:за\s*)?|(?:^|[^\p{L}])за\s+|(?:₽|руб\.?|р\.)\s*\/\s*)(?:1\s*)?(?:шт\.?|штук[уа]?)(?![\p{L}\p{N}])/iu]
  ];
  const found=patterns.filter(([,re])=>re.test(t));
  return found.length===1?{...parsed,unit:found[0][0],source:"Название"}:{...parsed,source:"Не указана"};
}
function classify(title) {
  const t=normalize(title);
  const {brand,brandSource}=identifyBrand(title);
  const type=/(^|[^a-z])spc([^a-z]|$)|спс/.test(t)?"SPC":/(^|[^a-z])wpc([^a-z]|$)/.test(t)?"WPC":/(^|[^a-z])mpl([^a-z]|$)|минерально[ -]полимерн/.test(t)?"MPL":/(^|[^a-z])lvt([^a-z]|$)/.test(t)?"LVT":/керамогранит/.test(t)?"Керамогранит":/линолеум/.test(t)?"Линолеум":/подложк/.test(t)?"Подложка":/плинтус/.test(t)?"Плинтус":/пвх|кварц[ -]?винил|винилов/.test(t)?"ПВХ (не уточнён)":/ламинат/.test(t)?"Ламинат":"Не определён";
  const installation=/клеев|\bglue\b|\bdryback\b/.test(t)?"Клеевая":/замков|\bclick\b|(?:^|[^\p{L}])замок(?![\p{L}])/u.test(t)?"Замковая":"";
  const wear=t.match(/(?:^|[^\d])(2[1-3]|3[1-4]|4[1-3])\s*(?:кл(?:асс)?\.?)(?![а-я])/u)||t.match(/класс\s*(2[1-3]|3[1-4]|4[1-3])(?!\d)/u);
  const protect=t.match(/(?:защ(?:итный)?\.?\s*(?:сл(?:ой)?\.?|защита)\s*[:=]?\s*|защ\.?\s*)(0[.,]\d{1,2})(?:\s*(?:мм|mm))?/u)||t.match(/(0[.,]\d{1,2})\s*(?:мм|mm)?\s*защ\.?/u);
  const dim=t.match(/(\d{1,4}(?:[.,]\d+)?)\s*[xх×*]\s*(\d{1,4}(?:[.,]\d+)?)\s*[xх×*]\s*(\d{1,4}(?:[.,]\d+)?)\s*(?:мм|mm)/u);
  const explicitThickness=t.match(/толщин[аы]\s*[:=]?\s*(\d{1,2}(?:[.,]\d{1,2})?)\s*(?:мм|mm)/u);
  const plainThickness=t.match(/(?:^|[\s,(])([1-9]\d?(?:[.,]\d{1,2})?)\s*(?:мм|mm)(?![а-яa-z])/u);
  const dimThickness=dim?dim.slice(1).map(x=>Number(x.replace(",","."))).filter(x=>x>=1&&x<=25).sort((a,b)=>a-b)[0]:null;
  const thickness=explicitThickness?.[1]||(dimThickness!=null?String(dimThickness):plainThickness?.[1]||"");
  const area=[...t.matchAll(/(?:^|[^\d.,])(\d{1,2}(?:[.,]\d{1,5})?)\s*(?:м\s*2|m2|кв\.?\s*м|м\.?\s*кв\.?)(?![\p{L}\p{N}])/gu)].filter(m=>!/(?:за|цена)\s*$/u.test(t.slice(0,m.index+1))).map(m=>m[1]).filter(x=>Number(x.replace(",","."))>0);
  const packCount=t.match(/(?:1\s*(?:уп\.?\s*)?\/\s*|1\s*уп\s*[:=]\s*)(\d+)\s*(?:шт|штук)?/u);
  const bevel=/без\s+фаск/.test(t)?"Без фаски":/с\s+фаск|\b(?:4v|2v)\b|фаск[аи]|\bbevel\b/.test(t)?"С фаской":"";
  const sku=t.match(/(?:арт(?:икул)?\.?|sku)\s*[:№#-]?\s*([a-zа-я0-9][a-zа-я0-9._/-]{2,})/iu);
  return {brand,brandSource,type,installation,wear:wear?.[1]||"",thickness,protectiveLayer:protect?.[1]||"",packArea:area.at(-1)||"",packCount:packCount?.[1]||"",bevel,sku:sku?.[1]&&/\d/.test(sku[1])?sku[1]:""};
}

function reportApp(payload) {
  "use strict";
  const {items,meta,previous}=payload;
  const $=s=>document.querySelector(s), root=$("#app");
  const nf=new Intl.NumberFormat("ru-RU",{maximumFractionDigits:2});
  const fmt=n=>n==null?"—":nf.format(n);
  const norm=s=>String(s??"").normalize("NFKC").toLowerCase().replace(/ё/g,"е").replace(/\s+/g," ").trim();
  const units={m2:"₽/м²",pack:"₽/уп.",piece:"₽/шт.",unknown:"₽ (ед. не указана)"};
  const e=(tag,txt,cls)=>{const a=document.createElement(tag);if(txt!=null)a.textContent=txt;if(cls)a.className=cls;return a;};
  const add=(parent,...nodes)=>{parent.append(...nodes);return parent;};
  const btn=(txt,fn,cls)=>{const b=e("button",txt,cls);b.type="button";b.onclick=fn;return b;};
  const input=(placeholder,type="text")=>{const i=e("input");i.type=type;i.placeholder=placeholder;if(type==="number"){i.min="0";i.step="any";}return i;};
  const select=(pairs)=>{const s=e("select");pairs.forEach(([v,t])=>{const o=e("option",t);o.value=v;s.append(o);});return s;};
  const safeUrl=(s)=>{try {const u=new URL(s);return /^https?:$/.test(u.protocol)?u.href:"";}catch{return "";}};
  const anchor=(x)=>{const a=e("a",x.title);const h=safeUrl(x.href);if(h)a.href=h;a.target="_blank";a.rel="noopener noreferrer";return a;};
  const download=(name,text,type)=>{const url=URL.createObjectURL(new Blob([text],{type}));const a=e("a");a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);};
  const filename="farpost_"+meta.finishedAt.slice(0,10);
  const state={tab:"strategy",page:1,sort:"sellerCount",own:"Большой ПАПА",assume:false,unit:"m2"};
  const header=e("header");
  add(header,e("div","FP-ITTERATOR / 2.4","eyebrow"),e("h1",meta.category),e("p",new Date(meta.finishedAt).toLocaleString("ru-RU")+" · "+meta.reason+" · "+meta.attempts+" прокруток","muted"));
  if(!meta.quiet||meta.errors||meta.resumed||!meta.startedAtTop) add(header,e("p","Внимание: возможен неполный или смешанный сбор. Исчезновение объявления не означает продажу. Ошибок: "+meta.errors+(meta.resumed?" · восстановлен черновик":"")+(!meta.startedAtTop?" · запуск не с начала страницы":""),"notice"));
  else add(header,e("p",meta.completion==="last-page"?"Достигнута последняя страница Farpost. Возможны изменения выдачи во время сбора.":"Достигнут счётчик Farpost. Возможны изменения выдачи во время сбора.","muted"));
  if(meta.expected!=null)add(header,e("p","Уникальных объявлений: "+items.length+" · по счётчику Farpost: "+meta.expected+(meta.lastPage?" · страница "+meta.lastPage+(meta.totalPages?" / "+meta.totalPages:""):""),"muted"));
  if(meta.expected!=null&&items.length!==meta.expected)add(header,e("p","Расхождение со счётчиком Farpost: "+(items.length-meta.expected)+". Счётчик сайта может отличаться от реальной выдачи; карточки не удаляются ради совпадения.","notice"));
  if(meta.storageNote)add(header,e("p",meta.storageNote,"notice"));
  const source=e("a","Исходная выдача Farpost");source.href=safeUrl(meta.url)||"#";source.target="_blank";source.rel="noopener noreferrer";header.append(source);
  root.append(header);
  const controls=e("section",null,"panel controls");
  const q=input("Название / продавец / артикул");
  const sellerNames=[...new Set(items.map(x=>x.seller))].sort((a,b)=>a.localeCompare(b,"ru"));
  const brands=[...new Set(items.map(x=>x.brand))].sort((a,b)=>a.localeCompare(b,"ru"));
  const types=[...new Set(items.map(x=>x.type))].sort();
  const seller=select([["","Все продавцы"],...sellerNames.map(x=>[x,x])]);
  const brand=select([["","Все бренды"],...brands.map(x=>[x,x])]);
  const type=select([["","Все типы"],...types.map(x=>[x,x])]);
  const unit=select([["","Все единицы"],["m2","Цена за м²"],["pack","За упаковку"],["piece","За штуку"],["unknown","Единица неизвестна"]]);
  const min=input("Цена от","number"),max=input("Цена до","number");
  const assume=e("input");assume.type="checkbox";
  const assumeLabel=add(e("label",null,"check"),assume,e("span","Считать цены без единицы ценами за м² (предположение)"));
  const own=input("Название своего магазина");own.value=state.own;
  const priceUnit=select([["auto","Аналитика: авто"],["m2","Аналитика: за м²"],["pack","Аналитика: за упаковку"],["piece","Аналитика: за штуку"],["unknown","Аналитика: цена как на сайте (ед. неизвестна)"]]);
  add(controls,q,seller,brand,type,unit,min,max,priceUnit,own,assumeLabel,btn("Сбросить",()=>{q.value=seller.value=brand.value=type.value=unit.value=min.value=max.value="";assume.checked=false;priceUnit.value="auto";changed();}));
  root.append(controls);
  const exports=e("div",null,"actions");
  function csv(rows) {
    const keys=["id","title","seller","brand","brandSource","type","installation","wear","thickness","protectiveLayer","packArea","packCount","bevel","sku","priceText","priceNumeric","priceUnit","priceUnitSource","priceKind","views","date","delivery","href","img"];
    const cell=v=>{let s=String(v??"");if(/^[\s]*[=+\-@\t\r\n]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"';};
    return "\ufeff"+[keys.join(";"),...rows.map(x=>keys.map(k=>cell(x[k])).join(";"))].join("\r\n");
  }
  add(exports,btn("CSV · текущий фильтр",()=>download(filename+".csv",csv(filtered()),"text/csv;charset=utf-8")),btn("JSON · весь сбор",()=>download(filename+".json",JSON.stringify({meta,items},null,2),"application/json")),btn("Сравнить с JSON…",()=>file.click()));
  const file=e("input");file.type="file";file.accept=".json,application/json";file.hidden=true;
  let prior=previous;
  file.onchange=async()=>{try{const p=JSON.parse(await file.files[0].text());if(!Array.isArray(p.items)||!p.meta||p.items.some(x=>!x||typeof x.id!=="string"))throw Error("Некорректный формат снимка");if(p.meta.scope!==meta.scope&&!confirm("Другой URL или фильтры. Сравнение может быть некорректным. Продолжить?"))return;prior=p;state.tab="history";render();}catch(err){alert("Не удалось открыть: "+err.message);}finally{file.value="";}};
  root.append(exports,file);
  const tabs=e("nav",null,"tabs");
  const tabNames={strategy:"Рекомендации · мой магазин",overview:"Обзор",sellers:"Продавцы",all:"Все объявления",brands:"Бренды",compare:"Сравнение товаров",history:"История",own:"Мой магазин"};
  const tabButtons={};
  for(const [k,v] of Object.entries(tabNames)){const b=btn(v,()=>{state.tab=k;state.page=1;render();});tabButtons[k]=b;tabs.append(b);}
  const content=e("main");root.append(tabs,content);
  const effectiveUnit=x=>assume.checked&&x.priceUnit==="unknown"?"m2":x.priceUnit;
  let analysisUnit="unknown";
  function pickUnit(rows){const counts={m2:0,pack:0,piece:0,unknown:0};for(const x of rows){const k=effectiveUnit(x);if(x.priceKind==="exact"&&Number.isFinite(x.priceNumeric)&&x.priceNumeric>0&&Object.hasOwn(counts,k))counts[k]++;}return Object.keys(counts).sort((a,b)=>counts[b]-counts[a])[0];}
  const ownMatch=x=>!!norm(own.value)&&norm(x.seller).includes(norm(own.value));
  function filtered(ignoreSeller=false){
    const tokens=norm(q.value).split(" ").filter(Boolean);
    return items.filter(x=>{
      const hay=norm([x.title,x.seller,x.brand,x.sku,x.type].join(" "));
      const p=x.priceNumeric;
      return tokens.every(t=>hay.includes(t))&&(ignoreSeller||!seller.value||x.seller===seller.value)&&(!brand.value||x.brand===brand.value)&&(!type.value||x.type===type.value)&&(!unit.value||effectiveUnit(x)===unit.value)&&(!min.value||(p!=null&&p>=Number(min.value)))&&(!max.value||(p!=null&&p<=Number(max.value)));
    });
  }
  function prices(rows){return rows.filter(x=>effectiveUnit(x)===analysisUnit&&x.priceKind==="exact"&&Number.isFinite(x.priceNumeric)&&x.priceNumeric>0).map(x=>x.priceNumeric).sort((a,b)=>a-b);}
  function stats(rows){const p=prices(rows),n=p.length;return {n,min:n?p[0]:null,max:n?p[n-1]:null,median:n?(p[Math.floor((n-1)/2)]+p[Math.floor(n/2)])/2:null,mean:n?p.reduce((a,b)=>a+b,0)/n:null,views:rows.reduce((s,x)=>s+(x.views||0),0),knownViews:rows.filter(x=>x.views!=null).length};}
  function group(rows,key){const m=new Map();for(const x of rows){const k=key(x);if(!m.has(k))m.set(k,[]);m.get(k).push(x);}return [...m].sort((a,b)=>b[1].length-a[1].length);}
  function card(label,value){return add(e("div",null,"metric"),e("small",label),e("strong",value));}
  function metrics(rows){const s=stats(rows);return add(e("div",null,"metrics"),card("Объявления",fmt(rows.length)),card("Продавцы",fmt(new Set(rows.map(x=>x.seller)).size)),card("Медиана · "+units[analysisUnit],fmt(s.median)),card("Средняя · "+units[analysisUnit],fmt(s.mean)),card("Сопоставимых цен",fmt(s.n)),card("Просмотры (известные)",fmt(s.views)));}
  function table(headers){const t=e("table"),tr=e("tr");headers.forEach(h=>tr.append(e("th",h)));t.append(add(e("thead"),tr));const b=e("tbody");t.append(b);return {wrap:add(e("div",null,"tablewrap"),t),body:b};}
  function row(body,values){const tr=e("tr");for(const v of values){const td=e("td");if(v instanceof Node)td.append(v);else td.textContent=String(v??"—");tr.append(td);}body.append(tr);return tr;}
  function listingTable(rows,host,paged=true){
    const sort=select([["default","По порядку сбора"],["price","Цена ↑"],["priceDesc","Цена ↓"],["views","Просмотры ↓"],["title","Название А–Я"]]);
    let page=1;const place=e("div"),pager=e("div",null,"actions");host.append(sort,place,pager);
    const draw=()=>{let arr=rows.slice();const cmp=(a,b)=>a.priceNumeric==null?(b.priceNumeric==null?0:1):b.priceNumeric==null?-1:sort.value==="price"?a.priceNumeric-b.priceNumeric:b.priceNumeric-a.priceNumeric;
      if(sort.value==="price"||sort.value==="priceDesc")arr.sort(cmp);if(sort.value==="views")arr.sort((a,b)=>(b.views??-1)-(a.views??-1));if(sort.value==="title")arr.sort((a,b)=>a.title.localeCompare(b.title,"ru"));
      const size=100,pages=Math.max(1,Math.ceil(arr.length/size));page=Math.min(page,pages);
      const t=table(["Фото","Объявление","Продавец","Бренд / тип","Цена как на сайте","Единица","Просмотры","Дата","Доставка"]);
      for(const x of arr.slice(paged?(page-1)*size:0,paged?page*size:arr.length)){const ph=e("span","—");const url=safeUrl(x.img);if(url){const im=e("img");im.src=url;im.loading="lazy";im.referrerPolicy="no-referrer";im.alt="Фото";im.onerror=()=>im.replaceWith(e("span","—"));ph.replaceChildren(im);}
        const tr=row(t.body,[ph,anchor(x),x.seller,[x.brand,x.brandSource&&x.brandSource!=="Название"?"("+x.brandSource+")":"",x.type,x.installation,x.wear?x.wear+" кл.":"",x.thickness?x.thickness+" мм":"",x.protectiveLayer?"защ. "+x.protectiveLayer+" мм":"",x.packArea?"уп. "+x.packArea+" м²":"",x.packCount?x.packCount+" шт./уп.":"",x.bevel].filter(Boolean).join(" · "),x.priceText||"—",units[effectiveUnit(x)],fmt(x.views),x.date||"—",x.delivery||"—"]);if(ownMatch(x))tr.classList.add("own");
      }
      place.replaceChildren(t.wrap);const back=btn("Назад",()=>{page--;draw();}),next=btn("Далее",()=>{page++;draw();});back.disabled=page<=1;next.disabled=page>=pages;pager.replaceChildren(back,e("span",`${page} / ${pages} · ${fmt(arr.length)} объявлений`),next);
    };sort.onchange=()=>{page=1;draw();};draw();
  }
  function bars(host,labels,values){const peak=Math.max(1,...values);labels.forEach((l,i)=>{const track=e("div",null,"track"),fill=e("div",null,"fill");fill.style.width=(100*values[i]/peak)+"%";track.append(fill);host.append(add(e("div",null,"barrow"),e("span",l),track,e("strong",fmt(values[i]))));});}
  function sellerView(rows,host){for(const [name,arr] of group(rows,x=>x.seller)){const s=stats(arr),details=e("details",null,"panel"),summary=e("summary");if(ownMatch(arr[0]))details.classList.add("own");add(summary,e("strong",name),e("span",`${fmt(arr.length)} объявл. · ${(100*arr.length/Math.max(1,rows.length)).toFixed(1)}% выборки · медиана ${fmt(s.median)} · ${fmt(s.views)} просмотров`,"muted"));const body=e("div");details.append(summary,body);let built=false;details.addEventListener("toggle",()=>{if(details.open&&!built){built=true;const tags=e("div",null,"actions");for(const [b,xx] of group(arr,x=>x.brand).slice(0,8))tags.append(btn(b+" · "+xx.length,()=>{brand.value=b;seller.value=name;changed();}));body.append(tags);listingTable(arr,body);}});host.append(details);}}
  function overview(rows,host){
    host.append(metrics(rows));
    const s=stats(rows),panel=add(e("section",null,"panel"),e("h2","Цены: "+units[analysisUnit]),e("p","Точные цены выбранной группы; цены других единиц не смешиваются. Для неизвестных единиц сравниваются опубликованные суммы, а не цена за м².","muted"),e("p",`Минимум ${fmt(s.min)} · максимум ${fmt(s.max)} · медиана ${fmt(s.median)} · ${fmt(s.n)} цен`));
    const limits=(analysisUnit==="m2"||analysisUnit==="unknown")?[1000,1500,2000,2500,3500,5000]:[1000,3000,5000,10000,20000];
    const counts=Array(limits.length+1).fill(0);prices(rows).forEach(p=>{const i=limits.findIndex(n=>p<n);counts[i<0?limits.length:i]++;});
    bars(panel,limits.map((n,i)=>i?fmt(limits[i-1])+"–"+fmt(n):"До "+fmt(n)).concat("От "+fmt(limits.at(-1))),counts);host.append(panel);
    const leaders=group(rows,x=>x.seller).slice(0,20);const p=add(e("section",null,"panel"),e("h2","Лидеры по количеству объявлений"));bars(p,leaders.map(x=>x[0]),leaders.map(x=>x[1].length));host.append(p);
    const st=table(["Продавец","Объявлений","Доля выборки","Медиана","Просмотров","На объявление с известными просмотрами"]);
    group(rows,x=>x.seller).forEach(([name,arr])=>{const s=stats(arr);row(st.body,[btn(name,()=>{seller.value=name;state.tab="sellers";changed();}),fmt(arr.length),(arr.length/Math.max(1,rows.length)*100).toFixed(1)+"%",fmt(s.median),fmt(s.views),fmt(s.knownViews?s.views/s.knownViews:null)]);});host.append(st.wrap);
  }
  function compareView(rows,host){
    host.append(e("p","Кандидаты на одинаковый товар: совпадают нормализованные полные названия либо явно указанный артикул и распознанный бренд. Сверяйте коллекцию, декор, характеристики и комплектацию вручную. Сравнение только точных цен одинаковой единицы.","notice"));
    if(analysisUnit==="unknown"){host.append(e("p","Для сравнения одинаковых товаров выберите подтверждённую единицу или включите предположение о цене за м², если уверены в нём.","notice"));return;}
    const eligible=rows.filter(x=>Number.isFinite(x.priceNumeric)&&x.priceNumeric>0&&x.priceKind==="exact"&&effectiveUnit(x)===analysisUnit);
    const groups=group(eligible,x=>x.sku&&x.brand!=="Не определён"?"sku:"+norm(x.brand)+" "+norm(x.sku)+" "+norm(x.type):"title:"+norm(x.title)).filter(([,arr])=>new Set(arr.map(x=>x.seller)).size>1);
    const t=table(["Товар / продавцы","Мин.","Макс.","Разница","Предложения"]);
    for(const [,arr] of groups){const sorted=arr.slice().sort((a,b)=>a.priceNumeric-b.priceNumeric),lo=sorted[0],hi=sorted.at(-1);const links=e("div");sorted.forEach(x=>links.append(add(e("div"),anchor({...x,title:x.seller+" · "+fmt(x.priceNumeric)}))));row(t.body,[lo.title,fmt(lo.priceNumeric),fmt(hi.priceNumeric),fmt(hi.priceNumeric-lo.priceNumeric),links]);}
    host.append(e("h2",groups.length+" групп"),t.wrap);
  }
  function historyView(host){
    if(!prior){host.append(e("p","Предыдущего снимка этой выдачи нет. Запустите парсер повторно или загрузите сохранённый JSON.","notice"));return;}
    const before=prior.items,now=items;
    host.append(e("p",`Сравнение всего сбора (без текущих фильтров): ${new Date(prior.meta.finishedAt).toLocaleString("ru-RU")} → ${new Date(meta.finishedAt).toLocaleString("ru-RU")}. Снято с выдачи ≠ продано. Различия могут быть вызваны неполной загрузкой.`,"notice"));
    if(prior.meta.scope!==meta.scope||!prior.meta.quiet||!meta.quiet||prior.meta.resumed||meta.resumed||!prior.meta.startedAtTop||!meta.startedAtTop)host.append(e("p","Снимки имеют разные условия или возможен неполный сбор.","notice"));
    const b=new Map(before.map(x=>[x.id,x])),a=new Map(now.map(x=>[x.id,x]));
    const added=now.filter(x=>!b.has(x.id)),missing=before.filter(x=>!a.has(x.id));
    const changes=now.flatMap(x=>{const p=b.get(x.id);if(!p)return [];const same=x.priceNumeric!=null&&p.priceNumeric!=null&&x.priceUnit===p.priceUnit&&x.priceKind===p.priceKind&&x.priceKind==="exact";const delta=same?x.priceNumeric-p.priceNumeric:null;const dv=x.views!=null&&p.views!=null?x.views-p.views:null;return delta||dv?[{x,p,delta,dv}]:[];});
    host.append(add(e("div",null,"metrics"),card("Новые",fmt(added.length)),card("Не найдены",fmt(missing.length)),card("Снизили цену",fmt(changes.filter(x=>x.delta<0).length)),card("Повысили цену",fmt(changes.filter(x=>x.delta>0).length))));
    const t=table(["Объявление","Продавец","Было","Стало","Изменение цены","Δ просмотров"]);changes.sort((a,b)=>Math.abs(b.delta||0)-Math.abs(a.delta||0));for(const c of changes)row(t.body,[anchor(c.x),c.x.seller,c.p.priceText,c.x.priceText,fmt(c.delta),fmt(c.dv)]);host.append(t.wrap);
    for(const [label,arr] of [["Новые объявления",added],["Не найдены в новом сборе",missing]]){const d=add(e("details",null,"panel"),e("summary",label+" · "+arr.length));let rendered=false;d.ontoggle=()=>{if(d.open&&!rendered){rendered=true;listingTable(arr,d);}};host.append(d);}
  }
  function businessAnalysis(rows, ownMatch, effectiveUnit, analysisUnit) {
  const unknownSeller=x=>!x.seller||x.seller==="Продавец не указан"||x.seller==="Частное лицо";
  const mine=rows.filter(ownMatch),others=rows.filter(x=>!ownMatch(x)&&!unknownSeller(x)),unassigned=rows.filter(x=>!ownMatch(x)&&unknownSeller(x));
  const group=(arr,key)=>{const m=new Map();for(const x of arr){const k=key(x);if(!m.has(k))m.set(k,[]);m.get(k).push(x);}return m;};
  const median=arr=>{const a=arr.slice().sort((x,y)=>x-y);return a.length?(a[Math.floor((a.length-1)/2)]+a[Math.floor(a.length/2)])/2:null;};
  const isPrice=x=>effectiveUnit(x)===analysisUnit&&x.priceKind==="exact"&&Number.isFinite(x.priceNumeric)&&x.priceNumeric>0;
  const priceStats=a=>{const p=a.filter(isPrice).map(x=>x.priceNumeric);return {n:p.length,median:median(p)};};
  const coverage=a=>({n:a.filter(x=>Number.isFinite(x.views)&&x.views>=0).length,total:a.length});
  const shares=(key)=>[...group(rows,key)].map(([name,a])=>{
    const m=a.filter(ownMatch),o=a.filter(x=>!ownMatch(x)&&!unknownSeller(x)),u=a.length-m.length-o.length;
    return {name,total:a.length,mine:m.length,others:o.length,unassigned:u,sellers:new Set(o.map(x=>x.seller)).size,ownPrice:priceStats(m),otherPrice:priceStats(o),sample:o.slice(0,3)};
  }).sort((a,b)=>b.total-a.total);
  const sellers=[...group([...mine,...others],x=>x.seller)].map(([name,a])=>({name,n:a.length,own:ownMatch(a[0]),price:priceStats(a),views:coverage(a)})).sort((a,b)=>b.n-a.n||a.name.localeCompare(b.name,"ru"));
  const ranking=mine.length?1+sellers.filter(x=>!x.own&&x.n>mine.length).length:null;
  const brands=shares(x=>x.brand||"Не определён"),types=shares(x=>x.type||"Не определён");
  const gaps=brands.filter(b=>b.name!=="Не определён"&&b.mine===0&&b.others>=10).sort((a,b)=>b.others-a.others);
  const norm=s=>String(s??"").normalize("NFKC").toLowerCase().replace(/ё/g,"е").replace(/\s+/g," ").trim();
  const code=x=>{
    if(x.sku&&/\d/.test(x.sku))return norm(x.sku).replace(/\s+/g,"");
    const t=String(x.title).normalize("NFKC").toUpperCase();
    let m=null;
    if(x.brand==="Alpine Floor")m=t.match(/(?:ECO|ЕСО)\s*-?\s*\d{1,2}\s*-\s*\d{1,4}/u);
    else if(x.brand==="AquaFloor")m=t.match(/\bAF\d{4}[A-Z]*\b/);
    else if(x.brand==="Avers Boden")m=t.match(/\bABSPC\d{3,}\b/);
    else if(x.brand==="Wonderful Vinyl Floor")m=t.match(/\bDE\s*\d{4}-\d{2}\b/);
    else if(x.brand==="Art East"){
      const a=t.match(/(?:ATC|АТС|ATF|АТФ|ATP|АТР)\s*\d+(?:-\d+)?(?:\s+HV\b)?/u);
      const b=t.match(/(\d+(?:-\d+)?)\s*(ATC|АТС|ATF|АТФ|ATP|АТР)(?:\s+HV\b)?/u);
      if(a)m=a;else if(b)return norm(b[2]+b[1]+(/\bHV\b/.test(t)?"HV":"")).replace(/атс/g,"atc").replace(/атф/g,"atf").replace(/атр/g,"atp");
    }
    else if(x.brand==="MyStep")m=t.match(/\bMSAG\d{2,}\b/);
    return m?norm(m[0]).replace(/\s/g,"").replace(/^есо/,"eco").replace(/^eco-/,"eco").replace(/^атс/,"atc").replace(/^атф/,"atf").replace(/^атр/,"atp"):"";
  };
  const key=x=>{
    if(!x.brand||x.brand==="Не определён"||!x.type||x.type==="Не определён")return "";
    const c=code(x);
    // Exact known model or exact normalized full title. Separate distinct types, installation and thickness when specified.
    const dims=[x.brand,x.type,x.installation||"",x.thickness?String(Number(String(x.thickness).replace(",","."))):"",x.wear||""].join("|");
    return c?"code|"+dims+"|"+c+"|"+(/\bHV\b/i.test(x.title)?"HV":""):norm(x.title).length>=30?"title|"+dims+"|"+norm(x.title):"";
  };
  const matches=[];
  for(const [k,a] of group([...mine,...others].filter(isPrice),key)){
    if(!k)continue;
    const m=a.filter(ownMatch).sort((x,y)=>x.priceNumeric-y.priceNumeric),o=a.filter(x=>!ownMatch(x)).sort((x,y)=>x.priceNumeric-y.priceNumeric);
    if(!m.length||!o.length)continue;
    const best=m[0],cheap=o[0],pct=100*(best.priceNumeric-cheap.priceNumeric)/cheap.priceNumeric;
    matches.push({key:k,own:best,other:cheap,pct,delta:best.priceNumeric-cheap.priceNumeric,sellers:new Set(o.map(x=>x.seller)).size,method:k.startsWith("code|")?"Артикул + характеристики":"Полное название + характеристики"});
  }
  matches.sort((a,b)=>Math.abs(b.pct)-Math.abs(a.pct));
  const limits=analysisUnit==="m2"||analysisUnit==="unknown"?[1000,1500,2000,2500,3500,5000]:[1000,3000,5000,10000,20000];
  const segments=limits.concat(Infinity).map((hi,i)=>{const lo=i?limits[i-1]:0;const m=mine.filter(x=>isPrice(x)&&x.priceNumeric>=lo&&x.priceNumeric<hi).length,o=others.filter(x=>isPrice(x)&&x.priceNumeric>=lo&&x.priceNumeric<hi).length;return {lo,hi,mine:m,others:o};});
  const ownPrice=priceStats(mine),otherPrice=priceStats(others);
  const delivery=a=>({free:a.filter(x=>/бесплатно/i.test(x.delivery||"")).length,known:a.filter(x=>!!x.delivery).length,total:a.length});
  return {mine,others,unassigned,sellers,ranking,brands,types,gaps,matches,segments,ownPrice,otherPrice,ownViews:coverage(mine),otherViews:coverage(others),allViews:coverage(rows),ownDelivery:delivery(mine),otherDelivery:delivery(others)};
}
  function strategyView(rows,host){
  const A=businessAnalysis(rows,ownMatch,effectiveUnit,analysisUnit);
  const pct=(n,d)=>d?fmt(100*n/d)+"%":"—";
  const diff=(a,b)=>a!=null&&b>0?100*(a-b)/b:null;
  const signed=x=>x==null?"—":(x>0?"+":"")+fmt(x)+"%";
  const section=(title,desc)=>{const p=add(e("section",null,"panel strategy-section"),e("h2",title));if(desc)p.append(e("p",desc,"muted"));host.append(p);return p;};
  const grid=(parent,...nodes)=>parent.append(add(e("div",null,"strategy-grid"),...nodes));
  const linkBrand=(name)=>btn(name,()=>{seller.value="";brand.value=name;state.tab="all";changed();});
  const isKnown=analysisUnit!=="unknown"&&!(analysisUnit==="m2"&&assume.checked);
  const priceWarning=isKnown?"Сравниваются только точные цены выбранной единицы.":"Единицы не подтверждены или приняты по предположению: это анализ опубликованных сумм, а не указание менять цены.";
  const title=add(e("div",null,"strategy-title"),e("div","КОНКУРЕНТНАЯ АНАЛИТИКА","eyebrow"),e("h2",own.value||"Мой магазин"),e("p","Сравнение с именованными конкурентами. Фильтр продавца в этой вкладке игнорируется, остальные фильтры действуют. Доля = доля объявлений, не продаж.","muted"));host.append(title);
  if(!A.mine.length)host.append(e("p","Магазин не найден в текущей выборке. Проверьте название и фильтры. Рекомендации об отсутствии товаров не означают их отсутствие в каталоге.","notice"));
  const closest=A.sellers.find(x=>!x.own);
  host.append(add(e("div",null,"metrics"),card("Наши объявления",fmt(A.mine.length)),card("Доля в выдаче",pct(A.mine.length,rows.length)),card("Место среди именованных",A.ranking==null?"—":"№ "+A.ranking),card("Именованных конкурентов",fmt(A.sellers.filter(x=>!x.own).length)),card("Медиана наша / конкуренты",fmt(A.ownPrice.median)+" / "+fmt(A.otherPrice.median)),card("Без имени продавца",fmt(A.unassigned.length))));
  const actions=section("Что делать в первую очередь","Рекомендации пересчитываются по текущей выборке. Не являются прогнозом продаж.");
  function rec(label,body,button){const p=add(e("div",null,"recommendation"),e("strong",label),e("p",body));if(button)p.append(button);actions.append(p);}
  if(A.mine.length&&closest)rec(A.ranking===1?"Удерживать лидерство по представленности":"Усилить представленность",`У нас ${fmt(A.mine.length)} объявлений, у крупнейшего именованного конкурента «${closest.name}» — ${fmt(closest.n)}. ${A.ranking===1?"Не наращивайте количество карточек ради количества: контролируйте актуальность, ассортимент и качество карточек.":"Проверить непредставленные коллекции и полноту публикации."}`);
  if(A.mine.length&&A.gaps.length){const top=A.gaps.filter(x=>x.sellers>=2).slice(0,3);if(top.length)rec("Проверить ассортимент и поставщиков",top.map(x=>x.name+": "+fmt(x.others)+" объявл. / "+x.sellers+" конкур.").join("; ")+". Сверить с реальным каталогом, закупочной ценой, наличием и условиями поставки; отсутствие в выдаче не равно отсутствию в магазине.",linkBrand(top[0].name));}
  if(A.mine.length){const weak=A.types.filter(x=>x.name!=="Не определён"&&x.name!=="ПВХ (не уточнён)"&&x.others>=30&&x.mine===0).slice(0,3);if(weak.length)rec("Проверить непредставленные типы покрытия",weak.map(x=>x.name+": "+x.others+" предложений у именованных конкурентов").join("; ")+". Оценить спрос отдельно; не закупать только по количеству объявлений.");}
  const up=A.matches.filter(x=>x.pct>=10),down=A.matches.filter(x=>x.pct<=-10);
  if(A.mine.length&&A.matches.length)rec("Проверить ценовые отклонения",`${fmt(up.length)} групп-кандидатов с нашей ценой минимум на 10% выше и ${fmt(down.length)} — на 10% ниже самого дешёвого найденного конкурента. Проверить декор, фаску, упаковку, единицу, наличие, закупку и маржу. ${priceWarning}`,btn("К таблице отклонений",()=>host.querySelector("#strategy-prices")?.scrollIntoView({behavior:"smooth"})));
  if(A.allViews.n<rows.length*.7||A.ownViews.n<A.mine.length*.7||A.otherViews.n<A.others.length*.7)rec("Не использовать просмотры как рейтинг спроса",`Просмотры доступны для ${pct(A.allViews.n,rows.length)} объявлений; у нас ${pct(A.ownViews.n,A.mine.length)}, у именованных конкурентов ${pct(A.otherViews.n,A.others.length)}. Пропуски не равны нулю; сравнение спроса по этим данным ненадёжно.`);
  const p=section("Доли продавцов","Распределение всех объявлений, неизвестные продавцы выделены отдельно.");
  const colors=["#05959c","#456e95","#7895b1","#a77d47","#8a79a5","#6b9178","#b0b8c2","#d7dde1"];
  function donut(parent,parts){
    const total=parts.reduce((s,x)=>s+x.n,0);if(!total){parent.append(e("p","Нет данных","muted"));return;}
    let cur=0;const stops=parts.map(x=>{const from=cur;cur+=x.n/total*100;return x.color+" "+from+"% "+cur+"%";});
    const chart=e("div",null,"strategy-donut");chart.style.background="conic-gradient("+stops.join(",")+")";chart.append(add(e("div",null,"strategy-hole"),e("strong",fmt(total)),e("small","объявлений")));
    const legend=e("div",null,"strategy-legend");for(const x of parts){const dot=e("i");dot.style.background=x.color;legend.append(add(e("div",null,"strategy-legend-row"),dot,e("span",x.name),e("strong",pct(x.n,total))));}
    parent.append(add(e("div",null,"strategy-donut-wrap"),chart,legend));
  }
  const main=A.sellers.filter(x=>!x.own).slice(0,5),rest=A.others.length-main.reduce((n,x)=>n+x.n,0);
  donut(p,[{name:own.value||"Наш магазин",n:A.mine.length,color:colors[0]},...main.map((x,i)=>({name:x.name,n:x.n,color:colors[i+1]})),{name:"Другие конкуренты",n:rest,color:colors[6]},{name:"Без имени",n:A.unassigned.length,color:colors[7]}].filter(x=>x.n>0));
  const t=table(["Продавец","Объявлений","Доля выдачи","Медиана · "+units[analysisUnit],"Цен в выборке","Покрытие просмотрами"]);
  const top=A.sellers.slice(0,15);for(const x of top)row(t.body,[btn(x.name,()=>{seller.value=x.name;state.tab="sellers";changed();}),fmt(x.n),pct(x.n,rows.length),fmt(x.price.median),fmt(x.price.n),pct(x.views.n,x.views.total)]);p.append(t.wrap);
  function splitBars(parent,list){
    for(const x of list){const track=e("div",null,"strategy-stack"),fill=e("i"),other=e("i"),unk=e("i");fill.style.width=100*x.mine/Math.max(1,x.total)+"%";other.style.width=100*x.others/Math.max(1,x.total)+"%";unk.style.width=100*x.unassigned/Math.max(1,x.total)+"%";track.append(fill,other,unk);parent.append(add(e("div",null,"strategy-split"),add(e("div",null,"strategy-split-label"),e("strong",x.name),e("span",fmt(x.mine)+" / "+fmt(x.total)+" · "+pct(x.mine,x.total))),track));}
    parent.append(e("p","Бирюзовый — наш магазин; синий — именованные конкуренты; серый — без имени.","muted"));
  }
  const c=section("Доля по видам покрытий","Сравнивается представленность в выдаче. Неуточнённые типы и сопутствующие товары не смешиваются с SPC/LVT.");
  splitBars(c,A.types);
  const d=section("Бренды: где мы сильны и где отсутствуем","Объявления по брендам, не уникальные складские позиции. Определение бренда по артикулам может быть приблизительным.");
  splitBars(d,A.brands.filter(x=>x.name!=="Не определён").slice(0,15));
  const gt=table(["Бренд","У нас","У конкурентов","Конкурентов","Доля в выдаче","Медиана наша","Медиана конкурентов","Разница медиан"]);
  for(const x of A.brands.slice(0,50)){const tr=row(gt.body,[linkBrand(x.name),fmt(x.mine),fmt(x.others),fmt(x.sellers),pct(x.mine,x.total),fmt(x.ownPrice.median),fmt(x.otherPrice.median),signed(diff(x.ownPrice.median,x.otherPrice.median))]);if(x.mine===0&&x.others>=30&&x.name!=="Не определён")tr.classList.add("strategy-gap");}
  d.append(gt.wrap,e("p","Разница медиан отражает состав ассортимента, а не наценку на одинаковый товар. "+priceWarning,"notice"));
  const g=section("Кандидаты на расширение присутствия","Бренды, не найденные у нас в этой выборке, минимум 10 объявлений у именованных конкурентов. Приоритет — несколько независимых продавцов.");
  const gapT=table(["Бренд","Предложений","Продавцов","Медиана конкурентов","Примеры"]);
  for(const x of A.gaps.slice(0,25)){const links=e("div");for(const ex of x.sample)links.append(add(e("div"),anchor(ex)));row(gapT.body,[linkBrand(x.name),fmt(x.others),fmt(x.sellers),fmt(x.otherPrice.median),links]);}g.append(gapT.wrap);
  const pr=section("Цены: наш ассортимент против конкурентов",priceWarning);
  const priceT=table(["Тип","Наших цен","Медиана наша","Цен конкурентов","Медиана конкурентов","Разница"]);
  for(const x of A.types)row(priceT.body,[x.name,fmt(x.ownPrice.n),fmt(x.ownPrice.median),fmt(x.otherPrice.n),fmt(x.otherPrice.median),signed(diff(x.ownPrice.median,x.otherPrice.median))]);pr.append(priceT.wrap);
  const peak=Math.max(1,...A.segments.flatMap(x=>[A.ownPrice.n?x.mine/A.ownPrice.n:0,A.otherPrice.n?x.others/A.otherPrice.n:0]));
  for(const x of A.segments){const label=x.hi===Infinity?"От "+fmt(x.lo):fmt(x.lo)+"–"+fmt(x.hi);const bar=(n,den,cl)=>{const track=e("div",null,"track"),v=e("div",null,"fill "+cl);v.style.width=100*(den?n/den:0)/peak+"%";track.append(v);return add(e("div",null,"strategy-pricebar"),track,e("span",pct(n,den)+" · "+fmt(n)));};pr.append(add(e("div",null,"strategy-segment"),e("strong",label),bar(x.mine,A.ownPrice.n,"minebar"),bar(x.others,A.otherPrice.n,"otherbar")));}pr.append(e("p","Верхняя полоса — доля сегмента среди наших цен; нижняя — среди цен конкурентов.","muted"));
  const cp=section("Проверка одинаковых товаров",`Группы-кандидаты: ${A.matches.length}. Сравнение самой низкой нашей цены с самой низкой найденной ценой именованного конкурента. ${priceWarning} Совпадение артикула не гарантирует идентичность декора и комплектации.`);cp.id="strategy-prices";
  cp.append(add(e("div",null,"metrics"),card("Наши дороже ≥10%",fmt(up.length)),card("Наши дешевле ≥10%",fmt(down.length)),card("Отклонение менее 10%",fmt(A.matches.length-up.length-down.length))));
  const mt=table(["Наш товар","Нашa цена","Конкурент","Его цена","Разница","Метод"]);
  const ordered=[...up.slice(0,30),...down.slice(0,30),...A.matches.filter(x=>Math.abs(x.pct)<10).slice(0,20)];
  for(const x of ordered){const tr=row(mt.body,[anchor(x.own),fmt(x.own.priceNumeric),anchor({...x.other,title:x.other.seller+" · "+x.other.title}),fmt(x.other.priceNumeric),signed(x.pct)+" / "+fmt(x.delta)+" ₽",x.method]);if(x.pct>=10)tr.classList.add("strategy-gap");}
  cp.append(mt.wrap,e("p","В таблице до 30 групп каждого направления и до 20 близких цен. CSV выгружает все совпадения.","muted"),btn("CSV · все ценовые отклонения",()=>{const out=A.matches.map(x=>({id:x.own.id,title:x.own.title,seller:x.own.seller,brand:x.own.brand,type:x.own.type,ourPrice:x.own.priceNumeric,competitor:x.other.seller,competitorPrice:x.other.priceNumeric,delta:x.delta,percent:x.pct,method:x.method,unit:analysisUnit,ourUrl:x.own.href,competitorUrl:x.other.href}));const cols=["id","title","seller","brand","type","ourPrice","competitor","competitorPrice","delta","percent","method","unit","ourUrl","competitorUrl"];const cell=v=>{let s=String(v??"");if(/^[\s]*[=+\-@\t\r\n]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"';};download(filename+"_price_candidates.csv","\ufeff"+[cols.join(";"),...out.map(x=>cols.map(k=>cell(x[k])).join(";"))].join("\r\n"),"text/csv;charset=utf-8");}));
  const ql=section("Качество данных и ограничения","Низкое покрытие просмотрами не позволяет надёжно оценивать популярность товаров. Отсутствие отметки доставки не означает платную доставку.");
  const qt=table(["Показатель","Мы","Именованные конкуренты"]);
  row(qt.body,["Просмотры заполнены",fmt(A.ownViews.n)+" / "+fmt(A.ownViews.total)+" ("+pct(A.ownViews.n,A.ownViews.total)+")",fmt(A.otherViews.n)+" / "+fmt(A.otherViews.total)+" ("+pct(A.otherViews.n,A.otherViews.total)+")"]);
  row(qt.body,["Бесплатная доставка (явно)",fmt(A.ownDelivery.free),fmt(A.otherDelivery.free)]);
  row(qt.body,["Доставка указана",pct(A.ownDelivery.known,A.ownDelivery.total),pct(A.otherDelivery.known,A.otherDelivery.total)]);
  row(qt.body,["Точных цен выбранной единицы",fmt(A.ownPrice.n),fmt(A.otherPrice.n)]);
  ql.append(qt.wrap,e("p","Для оценки спроса добавьте повторные снимки и сравнивайте прирост просмотров только по одним и тем же объявлениям. Для управленческих решений сверяйте данные с продажами и закупочными ценами.","notice"));
}
  function render(){
    for(const [k,b] of Object.entries(tabButtons))b.classList.toggle("active",k===state.tab);
    content.replaceChildren();const rows=filtered(state.tab==="strategy");
    analysisUnit=priceUnit.value==="auto"?pickUnit(rows):priceUnit.value;
    const n=prices(rows).length;
    content.append(e("p","Аналитика цен: "+units[analysisUnit]+" · "+fmt(n)+" точных цен."+(analysisUnit==="unknown"?" Единица измерения не подтверждена, цены взяты как указаны в объявлениях.":assume.checked&&analysisUnit==="m2"?" Включено предположение: цены без единицы считаются за м².":""),"notice"));
    content.append(e("p",`Показано ${fmt(rows.length)} из ${fmt(items.length)} объявлений`,"muted"));
    if(state.tab==="strategy")strategyView(rows,content);
    else if(state.tab==="overview")overview(rows,content);
    else if(state.tab==="sellers"){const actions=e("div",null,"actions");const body=e("div");add(actions,btn("Развернуть первые 10",()=>[...body.querySelectorAll("details")].slice(0,10).forEach(d=>d.open=true)),btn("Свернуть все",()=>body.querySelectorAll("details").forEach(d=>d.open=false)));content.append(actions,body);sellerView(rows,body);}
    else if(state.tab==="all")listingTable(rows,content);
    else if(state.tab==="brands"){const t=table(["Бренд","Объявлений","Продавцов","Медиана · "+units[analysisUnit]]);for(const [b,arr] of group(rows,x=>x.brand))row(t.body,[btn(b,()=>{brand.value=b;state.tab="all";changed();}),fmt(arr.length),fmt(new Set(arr.map(x=>x.seller)).size),fmt(stats(arr).median)]);content.append(t.wrap);}
    else if(state.tab==="compare")compareView(rows,content);
    else if(state.tab==="history")historyView(content);
    else if(state.tab==="own"){const mine=rows.filter(ownMatch),others=rows.filter(x=>!ownMatch(x));content.append(e("h2","Мой магазин: "+own.value),metrics(mine),e("h2","Остальные продавцы"),metrics(others));if(!mine.length)content.append(e("p","Уточните название магазина в поле над отчётом.","notice"));listingTable(mine,content);}
  }
  let timer;function changed(){state.page=1;render();}
  for(const el of [seller,brand,type,unit,priceUnit,assume])el.addEventListener("change",changed);
  for(const el of [q,min,max,own])el.addEventListener("input",()=>{clearTimeout(timer);timer=setTimeout(changed,180);});
  render();
}

async function collector() {
  "use strict";
  const VERSION="2.4.0";
  const config={scrollDelay:2000,maxAttempts:200,quietMs:30000,endGraceMs:4000,countGraceMs:4000,checkpointEvery:5};
  const ROW=".bull-list-item-js";
  if(window.__fpIteratorRunning){console.warn("[FP] Парсер уже запущен.");return;}
  window.__fpIteratorRunning=true;
  let panel,observer,db,stop=false,paused=false,attempts=0,errors=0,resumed=false,quiet=false,storageNote="",reason="Не завершено";
  let lastNewAt=Date.now(),lastCount=0,idle=0,endSince=0,countSince=0,expected=null,lastPage=null,totalPages=null,pagerState="",completion="unconfirmed";
  const data=new Map(),dirty=new Set(),sellerNames=new Set();
  const initialUrl=location.href;
  // Farpost may update the URL as the next batch is appended; allow pagination-only changes.
  function navigationScope(href){const u=new URL(href);u.hash="";for(const k of [...u.searchParams.keys()])if(/^(page|p|offset|cursor|start|pageNumber|pageIndex)$/i.test(k))u.searchParams.delete(k);u.searchParams.sort();return u.href;}
  function jsonData(id){try{return JSON.parse(document.getElementById(id)?.textContent||"null");}catch{return null;}}
  function nat(v){return v!=null&&String(v).trim()!==""&&Number.isSafeInteger(Number(v))&&Number(v)>=0?Number(v):null;}
  function pagination(){
    const counter=document.querySelector("#itemsCount_placeholder");
    const event=jsonData("ctr-viewdir-event");
    const total=nat(counter?.getAttribute("data-count-with-not-exact"))??nat(counter?.getAttribute("data-count"))??nat(event?.exactFeedCount)??nat(jsonData("async-viewdir-data")?.searchResult?.exactMatchesFound);
    const tables=[...document.querySelectorAll("#bulletins table.viewdirBulletinTable.pageableContent[data-page]")];
    const pages=[...new Set(tables.map(t=>nat(t.dataset.page)).filter(n=>n!=null&&n>0))].sort((a,b)=>a-b);
    const highest=pages.at(-1)??null;
    const infinite=document.querySelector("#bulletins .pager.infinite");
    const totalPages=nat(infinite?.querySelector(".pageCount")?.textContent?.match(/\d[\d\s\u00a0]*/)?.[0].replace(/\s/g,""))||null;
    const hidden=!!infinite&&(infinite.hidden||getComputedStyle(infinite).display==="none");
    const btn=infinite?.querySelector("a.button[href]");
    let next=null;
    try{if(btn)next=nat(new URL(btn.href,location.href).searchParams.get("page"));}catch{}
    const lastTable=tables.find(t=>nat(t.dataset.page)===highest);
    const lastReady=!!lastTable&&lastTable.classList.contains("dummy-done")&&!!lastTable.querySelector(".bull-list-item-js .bulletinLink");
    const contiguous=highest!=null&&pages.length===highest&&pages[0]===1;
    const pager=document.querySelector(".pager .pagebar");
    const current=nat(pager?.querySelector("strong.page")?.textContent);
    const forward=!!document.querySelector(".pager a.nextpage, .pager a[rel=next]")||!!(pager&&current!=null&&[...pager.querySelectorAll("a[href]")].some(a=>{try{const p=nat(new URL(a.href,location.href).searchParams.get("page"));return p!=null&&p>current;}catch{return false;}}));
    const terminal=infinite?hidden&&totalPages!=null&&highest===totalPages&&lastReady:!!pager&&current!=null&&current>0&&highest===current&&!forward;
    return {total,highest,current,totalPages,contiguous,terminal,infinite:!!infinite,hidden,next,lastReady,forward,offset:nat(event?.offset)};
  }
  const first=pagination();
  const urlPage=nat(new URL(initialUrl).searchParams.get("page"))??1;
  const startedAtTop=window.scrollY<100&&urlPage<=1&&(first.offset??0)===0&&(first.highest??1)<=1;
  const scope=navigationScope(initialUrl);
  const category=document.querySelector("#subject_placeholder h1")?.textContent.trim()||document.title||"Результаты поиска";
  const startedAt=new Date().toISOString();
  const sleep=ms=>new Promise(r=>setTimeout(r,ms));
  const log=(...a)=>console.log("%c[FP "+VERSION+"]","color:#05959c;font-weight:bold",...a);
  const warn=e=>{errors++;if(errors<=10)console.warn("[FP] Ошибка карточки",e);};
  function openDB(){return new Promise((resolve,reject)=>{const r=indexedDB.open("fp-itterator",1);let expired=false;const timer=setTimeout(()=>{expired=true;reject(Error("IndexedDB: тайм-аут открытия"));},4000);r.onupgradeneeded=()=>{if(!r.result.objectStoreNames.contains("snapshots"))r.result.createObjectStore("snapshots");};r.onsuccess=()=>{clearTimeout(timer);if(expired)r.result.close();else resolve(r.result);};r.onerror=()=>{clearTimeout(timer);reject(r.error);};r.onblocked=()=>{clearTimeout(timer);expired=true;reject(Error("IndexedDB заблокирована"));};});}
  function store(mode,key,value){return new Promise((resolve,reject)=>{const tx=db.transaction("snapshots",mode),s=tx.objectStore("snapshots");let req=mode==="readonly"?s.get(key):value===undefined?s.delete(key):s.put(value,key);const timer=setTimeout(()=>{try{tx.abort();}catch{}reject(Error("IndexedDB: тайм-аут операции"));},4000);tx.oncomplete=()=>{clearTimeout(timer);resolve(req.result);};tx.onerror=()=>{clearTimeout(timer);reject(tx.error);};tx.onabort=()=>{clearTimeout(timer);reject(tx.error||Error("Транзакция прервана"));};});}
  const key="last:"+scope,draftKey="draft:"+scope;
  function textOf(row,s){return row.querySelector(s)?.textContent?.trim()||"";}
  function urlOf(v){try{const u=new URL(v,location.href);return /^https?:$/.test(u.protocol)?u.href:"";}catch{return "";}}
  function parse(row){
    try{
      const link=row.querySelector(".bulletinLink");const title=link?.textContent?.trim(),href=link?.href;
      if(!title||!href)return;
      const u=new URL(href,location.href),id=u.pathname.match(/(\d{5,})\.html$/)?.[1]||u.origin+u.pathname;
      const old=data.get(id);
      const priceText=textOf(row,'[data-role="price"]');
      const p=inferPriceUnit(priceText,title);
      const viewsText=textOf(row,".nano-eye-text"),views=viewsText&&/\d/.test(viewsText)?Number(viewsText.replace(/[^\d]/g,"")):null;
      const seller=textOf(row,".ellipsis-text__left-side")||old?.seller||"Продавец не указан";
      let delivery=textOf(row,".bull-local-delivery");if(/бесплатно/i.test(delivery))delivery="Бесплатно";else delivery=delivery.replace(/доставка по городу/i,"").trim();
      const im=row.querySelector("img");const imgCandidates=im?[im.getAttribute("data-src"),im.getAttribute("data-original"),im.currentSrc,im.getAttribute("src")]:[];
      const img=imgCandidates.filter(Boolean).map(urlOf).find(x=>x&&!/placeholder|blank\.gif|spacer\.gif/i.test(x))||old?.img||"";
      const cls=classify(title);
      const obj={id,title,href:u.href,priceText:priceText||old?.priceText||"",priceNumeric:priceText?p.value:old?.priceNumeric??null,priceUnit:priceText?p.unit:old?.priceUnit||"unknown",priceKind:priceText?p.kind:old?.priceKind||"exact",priceUnitSource:priceText?p.source:old?.priceUnitSource||"Не указана",views:views??old?.views??null,date:textOf(row,".date")||old?.date||"",seller,delivery:delivery||old?.delivery||"",img,...cls};
      data.set(id,obj);sellerNames.add(seller);
      if(!old)lastNewAt=Date.now();
    }catch(e){warn(e);}
  }
  function queue(node){if(node?.nodeType!==1)return;const row=node.closest(ROW);if(row)dirty.add(row);if(node.matches(ROW))dirty.add(node);node.querySelectorAll(ROW).forEach(x=>dirty.add(x));}
  function drain(){for(const row of dirty)parse(row);dirty.clear();}
  function sweep(){document.querySelectorAll(ROW).forEach(row=>dirty.add(row));drain();}
  function showPanel(){
    panel=document.createElement("div");panel.style.cssText="position:fixed;right:16px;bottom:16px;z-index:2147483647;width:330px;max-width:calc(100vw - 32px);font:14px/1.5 system-ui;color:#17252a;background:#fff;border:1px solid #d5e0e0;border-radius:14px;box-shadow:0 6px 32px #0003;padding:16px;box-sizing:border-box";
    const title=document.createElement("strong");title.textContent="FP-ITTERATOR "+VERSION;title.style.cssText="font-size:16px;color:#05959c";
    const status=document.createElement("div");status.style.cssText="margin:10px 0;white-space:pre-line";
    const actions=document.createElement("div");actions.style.cssText="display:flex;gap:8px;flex-wrap:wrap";
    function button(label,fn){const b=document.createElement("button");b.type="button";b.textContent=label;b.style.cssText="padding:8px 10px;background:#05959c;color:white;border:0;border-radius:7px;cursor:pointer;font:inherit";b.onclick=fn;actions.append(b);return b;}
    const pause=button("Пауза",()=>{paused=!paused;pause.textContent=paused?"Продолжить":"Пауза";if(!paused){idle=0;lastNewAt=Date.now();endSince=0;countSince=0;}update();});
    button("Завершить и скачать",()=>{stop=true;paused=false;update();});
    panel.append(title,status,actions);document.body.append(panel);
    return ()=>{status.textContent=`${stop?"Завершение…":paused?"Пауза":"Сбор объявлений"}\nОбъявлений: ${data.size.toLocaleString("ru-RU")} / ${expected==null?"?":expected.toLocaleString("ru-RU")} · продавцов: ${sellerNames.size}\nСтраница: ${lastPage??"?"} / ${totalPages??"?"} · прокруток: ${attempts}/${config.maxAttempts}\nПагинация: ${pagerState||"проверка"}\nБез новых: ${Math.floor((Date.now()-lastNewAt)/1000)} / ${config.quietMs/1000} сек.\nОшибок: ${errors} · ${Math.floor((Date.now()-Date.parse(startedAt))/1000)} сек.`;};
  }
  let update=()=>{};
  async function checkpoint(){if(!db)return;try{await store("readwrite",draftKey,{startedAt,items:[...data.values()]});}catch(e){storageNote="Не удалось сохранить черновик: "+e.message;}}
  function saveFile(html){const url=URL.createObjectURL(new Blob([html],{type:"text/html;charset=utf-8"}));const a=document.createElement("a");a.href=url;a.download="farpost_"+new Date().toISOString().replace(/[:.]/g,"-").slice(0,19)+".html";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);}
  function htmlReport(payload){
    const json=JSON.stringify(payload).replace(/</g,"\\u003c").replace(/\u2028/g,"\\u2028").replace(/\u2029/g,"\\u2029");
    const script="("+reportApp.toString()+")("+json+");";
    const css=`.strategy-title{padding:10px 0}.strategy-title h2{font-size:26px;margin:6px 0}.strategy-section{padding:20px;margin:18px 0}.recommendation{border-left:4px solid #05959c;background:#f4f8f8;padding:12px 16px;margin:10px 0;border-radius:6px}.recommendation strong{font-size:16px}.strategy-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px}.strategy-donut-wrap{display:flex;align-items:center;justify-content:center;gap:28px;flex-wrap:wrap;margin:20px 0}.strategy-donut{width:230px;height:230px;border-radius:50%;display:grid;place-items:center;flex:none}.strategy-hole{width:145px;height:145px;border-radius:50%;background:white;display:flex;flex-direction:column;align-items:center;justify-content:center}.strategy-hole strong{font-size:26px}.strategy-hole small{color:#60717a}.strategy-legend{min-width:220px;max-width:560px;flex:1}.strategy-legend-row{display:flex;align-items:center;gap:9px;padding:5px 0}.strategy-legend-row i{width:12px;height:12px;border-radius:3px;flex:none}.strategy-legend-row span{flex:1}.strategy-split{margin:12px 0}.strategy-split-label{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap}.strategy-stack{height:16px;display:flex;overflow:hidden;border-radius:6px;background:#d7dde1;margin:4px 0}.strategy-stack i:nth-child(1){background:#05959c}.strategy-stack i:nth-child(2){background:#7895b1}.strategy-stack i:nth-child(3){background:#d7dde1}.strategy-gap{background:#fff7e7}.strategy-segment{display:grid;grid-template-columns:110px 1fr 1fr;gap:12px;align-items:center;margin:10px 0}.strategy-pricebar{display:flex;align-items:center;gap:8px}.strategy-pricebar .track{flex:1;min-width:10px}.strategy-pricebar span{min-width:85px;font-size:12px}.otherbar{background:#7895b1}.minebar{background:#05959c}@media(max-width:700px){.strategy-segment{grid-template-columns:1fr}.strategy-donut{width:200px;height:200px}.strategy-hole{width:125px;height:125px}.strategy-section{padding:12px}}*{box-sizing:border-box}body{margin:0;background:#f2f5f6;color:#17282d;font:14px/1.5 system-ui,sans-serif}#app{max-width:1500px;margin:auto;padding:24px}header{margin-bottom:20px}h1{font-size:28px;line-height:1.2;margin:8px 0}h2{font-size:18px;margin:12px 0}p{margin:8px 0}.eyebrow{font-weight:750;color:#057b82;letter-spacing:1.5px}.muted{color:#60717a}.notice{background:#fff7e7;padding:12px;border-radius:8px;color:#795511}.panel,.metric{background:white;border:1px solid #dce5e7;border-radius:12px;padding:16px;margin:10px 0}.controls,.actions,.tabs{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:10px 0}input,select,button{font:inherit;border:1px solid #cbd9dc;background:white;color:inherit;padding:8px 11px;border-radius:8px;max-width:100%}input[type=number]{width:120px}button{cursor:pointer}button:hover,button.active{background:#057f86;color:white;border-color:#057f86}button:disabled{opacity:.45;cursor:default}.check{display:flex;align-items:center;gap:6px}.tabs{position:sticky;top:0;background:#f2f5f6;padding:10px 0;z-index:2}.metrics{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px}.metric{margin:0}.metric small{display:block;color:#60717a}.metric strong{display:block;font-size:25px;color:#057f86}.tablewrap{overflow:auto;background:white;border:1px solid #dce5e7;border-radius:10px;margin:12px 0}table{width:100%;border-collapse:collapse;min-width:650px}th,td{text-align:left;padding:10px;border-bottom:1px solid #e8edef;vertical-align:middle}th{background:#edf3f4;white-space:nowrap}td img{width:64px;height:48px;object-fit:cover;border-radius:5px}a{color:#057b82;text-decoration:none}a:hover{text-decoration:underline}summary{cursor:pointer;display:flex;gap:14px;flex-wrap:wrap}details[open] summary{margin-bottom:14px}.own{background:#e8f7f5!important}.barrow{display:grid;grid-template-columns:minmax(90px,210px) 1fr 60px;align-items:center;gap:10px;margin:8px 0}.track{height:12px;background:#e8efef;border-radius:8px;overflow:hidden}.fill{height:100%;background:#05959c;border-radius:8px}@media(max-width:600px){#app{padding:12px}.barrow{grid-template-columns:110px 1fr 45px}.tabs{position:static}}`;
    return '<!doctype html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>FP-ITTERATOR 2.4</title><style>'+css+'</style></head><body><div id="app"></div><script>'+script+'<\/script></body></html>';
  }
  try{
    let previous=null;
    try{db=await openDB();previous=await store("readonly",key);const draft=await store("readonly",draftKey);if(draft?.items?.length&&confirm("Найден незавершённый сбор этой выдачи ("+draft.items.length+" объявлений). Восстановить черновик?")){for(const x of draft.items){data.set(x.id,x);sellerNames.add(x.seller);}resumed=true;}else if(draft)await store("readwrite",draftKey,undefined);}catch(e){storageNote="Локальная история недоступна: "+e.message;db=null;}
    update=showPanel();log("Старт:",category);
    observer=new MutationObserver(records=>{for(const m of records){if(m.target===panel||panel.contains(m.target))continue;if(m.type==="childList"){const parent=m.target.nodeType===1?m.target.closest(ROW):null;if(parent)dirty.add(parent);m.addedNodes.forEach(queue);}else{const target=m.target.nodeType===1?m.target:m.target.parentElement;const row=target?.closest(ROW);if(row)dirty.add(row);}}drain();});
    observer.observe(document.querySelector("#bulletins")||document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:["src","data-src","href","data-original"]});
    function checkEnd(){
      const p=pagination();
      expected=p.total;lastPage=p.highest??p.current;totalPages=p.totalPages;
      pagerState=p.infinite?(p.hidden?"скрыта":"видна"):"обычная / отсутствует";
      const now=Date.now();
      if(p.terminal){
        if(!endSince)endSince=now;
        if(now-endSince>=config.endGraceMs&&now-lastNewAt>=config.endGraceMs){
          sweep();
          if(Date.now()-lastNewAt<config.endGraceMs)return false;
          completion="last-page";
          quiet=startedAtTop&&!resumed&&p.contiguous&&errors===0&&(expected==null||data.size>=expected);
          reason="Последняя страница Farpost № "+lastPage+(quiet?"":"; проверьте полноту сбора");
          return true;
        }
      }else endSince=0;
      // The visible infinite pager is authoritative; the displayed total can be stale.
      if(!p.infinite&&!p.forward&&expected!=null&&expected>0&&data.size===expected&&startedAtTop&&!resumed){
        if(!countSince)countSince=now;
        if(now-countSince>=config.countGraceMs&&now-lastNewAt>=config.countGraceMs){
          completion="count";quiet=errors===0;reason="Достигнут счётчик Farpost (резервная проверка)";return true;
        }
      }else countSince=0;
      if(now-lastNewAt>=config.quietMs){
        quiet=false;completion="timeout";reason="30 секунд без новых уникальных объявлений; полнота не подтверждена";return true;
      }
      return false;
    }
    sweep();lastCount=data.size;lastNewAt=Date.now();checkEnd();update();
    while(!stop&&attempts<config.maxAttempts){
      if(navigationScope(location.href)!==navigationScope(initialUrl)){reason="Изменилась категория или фильтры во время сбора";break;}
      if(paused){await sleep(250);continue;}
      // Сохраняем рабочую механику Farpost: прокрутка до конца текущей выдачи.
      const height=Math.max(document.body.scrollHeight,document.documentElement.scrollHeight);
      window.scrollTo(0,height);
      attempts++;
      const cycleStart=Date.now(),countAtStart=data.size;
      // Не ускоряем запросы относительно исходных 2 секунд; при поздней подгрузке ждём дольше.
      await sleep(config.scrollDelay);
      while(!stop&&!paused&&Date.now()-cycleStart<4500&&data.size===countAtStart){await sleep(300);}
      drain();
      if(attempts%5===0||data.size===lastCount)sweep();
      if(paused){update();continue;}
      if(data.size>lastCount){log("+"+(data.size-lastCount)+" новых, всего "+data.size);lastCount=data.size;idle=0;}else idle++;
      const finished=checkEnd();update();
      if(finished)break;
      if(attempts%config.checkpointEvery===0)await checkpoint();
    }
    sweep();
    if(stop){quiet=false;completion="manual";reason="Остановлено пользователем";}
    else if(!quiet&&reason==="Не завершено")reason="Достигнут лимит прокруток";
    if(!data.size){quiet=false;reason="Карточки не найдены — проверьте страницу и селекторы";}
    observer?.disconnect();
    const items=[...data.values()];
    if(expected!=null&&items.length<expected)quiet=false;
    const meta={version:VERSION,category,url:initialUrl,scope,startedAt,finishedAt:new Date().toISOString(),attempts,errors,resumed,startedAtTop,quiet,reason,storageNote,expected,lastPage,totalPages,completion,pagerState};
    if(db){
      try{
        if(quiet&&items.length&&!resumed&&startedAtTop&&errors===0){await store("readwrite",key,{meta,items});await store("readwrite",draftKey,undefined);}
        else await checkpoint();
      }catch(e){storageNote="Не удалось сохранить историю: "+e.message;}
      meta.storageNote=storageNote;
    }
    window.farpostData=items;window.farpostReport={meta,items};
    const html=htmlReport({meta,items,previous});window.farpostDownload=()=>saveFile(html);window.farpostDownload();log(reason,"Собрано:",items.length,"Ожидалось:",expected,"Повторное скачивание: farpostDownload()");
  }catch(e){console.error("[FP] Ошибка выполнения",e);await checkpoint();window.farpostData=[...data.values()];if(panel)alert("Сбор прерван: "+e.message+". Собранные данные доступны в window.farpostData.");}
  finally{observer?.disconnect();panel?.remove();db?.close();window.__fpIteratorRunning=false;}
}
await collector();
})();
