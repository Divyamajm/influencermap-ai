"use client";
import { useState, useEffect, useRef, useMemo, useCallback } from "react";
import { LineChart, Line, AreaChart, Area, BarChart, Bar, RadarChart, Radar, PolarGrid, PolarAngleAxis, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

// ─── REAL INFLUENCER DATABASE ─────────────────────────────────────────────────
const RAW_INFLUENCERS = [
  { id:1,  name:"Virat Kohli",          handle:"virat.kohli",          city:"Delhi",       state:"Delhi",         followers:269000000, avgViews:48000000,  engagement:3.2, categories:["Cricket","Sports","Lifestyle"],  verified:true,  gender:"Male",   language:"Hindi/English", collab:300, bio:"Indian cricket captain. Brand powerhouse. Run Machine. One8 Universe.", ig:"https://instagram.com/virat.kohli",          growth:4.8,  authenticity:84 },
  { id:2,  name:"Diljit Dosanjh",        handle:"diljitdosanjh",        city:"Mumbai",      state:"Maharashtra",   followers:14800000,  avgViews:9200000,   engagement:5.1, categories:["Music","Bollywood","Punjabi"],   verified:true,  gender:"Male",   language:"Punjabi/Hindi", collab:200, bio:"International Punjabi artist. Coachella performer. Sher Punjabi da.", ig:"https://instagram.com/diljitdosanjh",        growth:11.7, authenticity:90 },
  { id:3,  name:"Neha Kakkar",           handle:"nehakakkar",           city:"Delhi",       state:"Delhi",         followers:76000000,  avgViews:22000000,  engagement:3.8, categories:["Music","Bollywood","Entertainment"],verified:true,  gender:"Female", language:"Hindi/Punjabi", collab:250, bio:"India's most popular female singer. Bollywood melody queen.", ig:"https://instagram.com/nehakakkar",           growth:5.2,  authenticity:85 },
  { id:4,  name:"CarryMinati",           handle:"carryminati",          city:"Faridabad",   state:"Haryana",       followers:8900000,   avgViews:14000000,  engagement:5.1, categories:["Comedy","Gaming","Roast"],       verified:true,  gender:"Male",   language:"Hindi",         collab:110, bio:"Ajey Nagar. India's biggest roaster & YouTuber. Carry is playing.", ig:"https://instagram.com/carryminati",          growth:8.8,  authenticity:87 },
  { id:5,  name:"Ranveer Allahbadia",    handle:"beerbiceps",           city:"Mumbai",      state:"Maharashtra",   followers:4600000,   avgViews:3800000,   engagement:6.4, categories:["Podcast","Fitness","Motivation"], verified:true,  gender:"Male",   language:"Hindi/English", collab:142, bio:"BeerBiceps. The Ranveer Show host. Fitness + mindset creator.", ig:"https://instagram.com/beerbiceps",           growth:13.8, authenticity:89 },
  { id:6,  name:"Ankur Warikoo",         handle:"ankurwarikoo",         city:"Delhi",       state:"Delhi",         followers:2100000,   avgViews:2800000,   engagement:8.9, categories:["Business","Finance","Motivation"], verified:true,  gender:"Male",   language:"Hindi/English", collab:76,  bio:"Entrepreneur, author, speaker. Honest about money, life & business.", ig:"https://instagram.com/ankurwarikoo",         growth:14.1, authenticity:94 },
  { id:7,  name:"Nikhil Kamath",         handle:"nikhilkamathcio",      city:"Bangalore",   state:"Karnataka",     followers:1900000,   avgViews:2100000,   engagement:7.4, categories:["Finance","Business","Startup"],   verified:true,  gender:"Male",   language:"English",       collab:88,  bio:"Zerodha co-founder. WTF with Nikhil Kamath podcast. Investor.", ig:"https://instagram.com/nikhilkamathcio",      growth:18.3, authenticity:91 },
  { id:8,  name:"Prajakta Koli",         handle:"mostlysane",           city:"Mumbai",      state:"Maharashtra",   followers:7100000,   avgViews:10200000,  engagement:6.1, categories:["Comedy","Lifestyle","Entertainment"],verified:true, gender:"Female", language:"Hindi/English", collab:138, bio:"MostlySane. UN Goodwill Ambassador. Comedian, actress, creator.", ig:"https://instagram.com/mostlysane",           growth:9.3,  authenticity:91 },
  { id:9,  name:"Ashish Chanchlani",     handle:"ashishchanchlani",     city:"Mumbai",      state:"Maharashtra",   followers:6200000,   avgViews:9400000,   engagement:5.3, categories:["Comedy","Entertainment","Sketch"],  verified:true,  gender:"Male",   language:"Hindi",         collab:124, bio:"India's OG comedy creator. Making India laugh since 2014.", ig:"https://instagram.com/ashishchanchlani",     growth:7.6,  authenticity:89 },
  { id:10, name:"Triggered Insaan",      handle:"triggered_insaan",     city:"Mumbai",      state:"Maharashtra",   followers:4800000,   avgViews:7600000,   engagement:5.8, categories:["Comedy","Roast","Entertainment"],   verified:true,  gender:"Male",   language:"Hindi",         collab:78,  bio:"Nischay Malhan. Roaster, comedian. Most entertaining Indian creator.", ig:"https://instagram.com/triggered_insaan",     growth:10.2, authenticity:88 },
  { id:11, name:"Zakir Khan",            handle:"zakirkhan_208",        city:"Indore",      state:"Madhya Pradesh",followers:6800000,   avgViews:9600000,   engagement:5.8, categories:["Comedy","Motivation","Storytelling"],verified:true, gender:"Male",   language:"Hindi",         collab:142, bio:"Sakht Launda. Stand-up comedian. Amazon Prime specials.", ig:"https://instagram.com/zakirkhan_208",        growth:7.4,  authenticity:91 },
  { id:12, name:"Mortal",               handle:"ig_mortal",            city:"Mumbai",      state:"Maharashtra",   followers:4200000,   avgViews:6800000,   engagement:5.4, categories:["Gaming","Esports","Entertainment"],  verified:true,  gender:"Male",   language:"Hindi",         collab:66,  bio:"Pro gamer. Soul Esports. BGMI/PUBG legend. India's #1 gaming creator.", ig:"https://instagram.com/ig_mortal",            growth:11.2, authenticity:87 },
  { id:13, name:"Scout",               handle:"ig_scout",             city:"Pune",        state:"Maharashtra",   followers:3600000,   avgViews:5200000,   engagement:5.9, categories:["Gaming","Esports"],               verified:true,  gender:"Male",   language:"Hindi",         collab:52,  bio:"8Bit Creatives. Pro BGMI player. India's most consistent gaming creator.", ig:"https://instagram.com/ig_scout",             growth:9.7,  authenticity:88 },
  { id:14, name:"Jonathan Gaming",      handle:"jonathan_gaming_yt",   city:"Mumbai",      state:"Maharashtra",   followers:3800000,   avgViews:5800000,   engagement:5.6, categories:["Gaming","Esports"],               verified:true,  gender:"Male",   language:"Hindi/English", collab:48,  bio:"GodLike Esports. BGMI Global Champion. Monster of Pochinki.", ig:"https://instagram.com/jonathan_gaming_yt",   growth:10.9, authenticity:89 },
  { id:15, name:"Physics Wallah",       handle:"physicswallah",        city:"Prayagraj",   state:"Uttar Pradesh", followers:6100000,   avgViews:8200000,   engagement:6.2, categories:["Education","Science","JEE","NEET"], verified:true,  gender:"Male",   language:"Hindi",         collab:18,  bio:"Alakh Pandey. Making education affordable for every Indian student.", ig:"https://instagram.com/physicswallah",        growth:12.6, authenticity:93 },
  { id:16, name:"Khan Sir",             handle:"khansirofficial_",     city:"Patna",       state:"Bihar",         followers:3400000,   avgViews:4800000,   engagement:7.9, categories:["Education","UPSC","Motivation"],    verified:true,  gender:"Male",   language:"Hindi",         collab:28,  bio:"Khan GS Research Centre. Most relatable exam coach in India.", ig:"https://instagram.com/khansirofficial_",     growth:21.4, authenticity:92 },
  { id:17, name:"Komal Pandey",         handle:"komalpandeyofficial",  city:"Delhi",       state:"Delhi",         followers:1600000,   avgViews:2200000,   engagement:9.4, categories:["Fashion","Lifestyle","Beauty"],     verified:true,  gender:"Female", language:"Hindi/English", collab:89,  bio:"Fashion creator & stylist. Bold unique styles & affordable fashion.", ig:"https://instagram.com/komalpandeyofficial",  growth:13.7, authenticity:89 },
  { id:18, name:"Masoom Minawala",      handle:"masoomminawala",       city:"Mumbai",      state:"Maharashtra",   followers:1100000,   avgViews:1400000,   engagement:8.1, categories:["Fashion","Luxury","Lifestyle"],     verified:true,  gender:"Female", language:"English",       collab:110, bio:"Fashion entrepreneur. India's most featured global fashion influencer.", ig:"https://instagram.com/masoomminawala",        growth:10.3, authenticity:90 },
  { id:19, name:"Malvika Sitlani",      handle:"malvikasitlani",       city:"Mumbai",      state:"Maharashtra",   followers:920000,    avgViews:1200000,   engagement:9.9, categories:["Beauty","Fashion","Skincare"],      verified:true,  gender:"Female", language:"English",       collab:84,  bio:"Beauty creator & makeup artist. Honest reviews for every skin type.", ig:"https://instagram.com/malvikasitlani",        growth:12.8, authenticity:92 },
  { id:20, name:"Sahil Khan",           handle:"sahilkhanofficial",    city:"Mumbai",      state:"Maharashtra",   followers:2900000,   avgViews:3600000,   engagement:7.2, categories:["Fitness","Motivation","Lifestyle"], verified:true,  gender:"Male",   language:"Hindi/English", collab:98,  bio:"Fitness icon, actor, entrepreneur. Style Yoga founder.", ig:"https://instagram.com/sahilkhanofficial",    growth:9.8,  authenticity:88 },
  { id:21, name:"Yasmin Karachiwala",   handle:"yasminkarachiwala",    city:"Mumbai",      state:"Maharashtra",   followers:1200000,   avgViews:1600000,   engagement:8.6, categories:["Fitness","Wellness","Pilates"],     verified:true,  gender:"Female", language:"English",       collab:67,  bio:"India's leading Pilates trainer. Training Bollywood stars for 20+ years.", ig:"https://instagram.com/yasminkarachiwala",    growth:7.4,  authenticity:95 },
  { id:22, name:"Varun Mayya",          handle:"varunmayya",           city:"Bangalore",   state:"Karnataka",     followers:620000,    avgViews:980000,    engagement:10.1,categories:["Tech","AI","Startup"],            verified:false, gender:"Male",   language:"English",       collab:28,  bio:"AI & tech entrepreneur. Founder of Scenes. Building the future with AI.", ig:"https://instagram.com/varunmayya",           growth:31.4, authenticity:92 },
  { id:23, name:"Raj Shamani",          handle:"rajshamani",           city:"Surat",       state:"Gujarat",       followers:1400000,   avgViews:1700000,   engagement:7.8, categories:["Business","Podcast","Motivation"],  verified:true,  gender:"Male",   language:"Hindi/English", collab:92,  bio:"Podcast host & entrepreneur. Figuring Out podcast. Investor.", ig:"https://instagram.com/rajshamani",           growth:19.2, authenticity:89 },
  { id:24, name:"Sharan Hegde",         handle:"financewithsharan",    city:"Mumbai",      state:"Maharashtra",   followers:980000,    avgViews:1450000,   engagement:9.7, categories:["Finance","Education","Business"],   verified:true,  gender:"Male",   language:"Hindi/English", collab:37,  bio:"Making finance fun & simple. CA who simplifies money for millennials.", ig:"https://instagram.com/financewithsharan",    growth:24.5, authenticity:93 },
  { id:25, name:"Nitish Rajput",        handle:"nitishrajput_",        city:"Delhi",       state:"Delhi",         followers:1100000,   avgViews:1600000,   engagement:8.3, categories:["Education","Business","Finance"],   verified:true,  gender:"Male",   language:"Hindi",         collab:41,  bio:"Simplifying world economics, business & current affairs for India.", ig:"https://instagram.com/nitishrajput_",        growth:16.8, authenticity:91 },
  { id:26, name:"Rujuta Diwekar",       handle:"rujuta.diwekar",       city:"Mumbai",      state:"Maharashtra",   followers:1400000,   avgViews:1800000,   engagement:8.7, categories:["Wellness","Nutrition","Fitness"],   verified:true,  gender:"Female", language:"Hindi/English", collab:58,  bio:"Celebrity nutritionist. Kareena Kapoor's trainer. Evidence-based nutrition.", ig:"https://instagram.com/rujuta.diwekar",        growth:7.2,  authenticity:97 },
  { id:27, name:"Kunal Kushwaha",       handle:"kunalkushwaha",        city:"Bangalore",   state:"Karnataka",     followers:340000,    avgViews:510000,    engagement:12.4,categories:["Tech","Coding","Education"],        verified:false, gender:"Male",   language:"English/Hindi", collab:18,  bio:"DevRel engineer. Open source contributor. Teaching DevOps & Cloud Native.", ig:"https://instagram.com/kunalkushwaha",        growth:28.7, authenticity:95 },
  { id:28, name:"Piyush Garg",          handle:"piyushgarg_dev",       city:"Delhi",       state:"Delhi",         followers:290000,    avgViews:440000,    engagement:13.1,categories:["Tech","Coding","Education"],        verified:false, gender:"Male",   language:"Hindi/English", collab:14,  bio:"Full stack dev & creator. Teaching web development in Hindi.", ig:"https://instagram.com/piyushgarg_dev",       growth:34.2, authenticity:93 },
  { id:29, name:"Put Chutney",          handle:"putchutney",           city:"Chennai",     state:"Tamil Nadu",    followers:1600000,   avgViews:2200000,   engagement:8.4, categories:["Comedy","Tamil","Memes"],           verified:true,  gender:"Other",  language:"Tamil",         collab:48,  bio:"Tamil comedy & meme page. Making South India laugh since 2016.", ig:"https://instagram.com/putchutney",           growth:11.2, authenticity:90 },
  { id:30, name:"Humans Of Bombay",     handle:"humansofbombay",       city:"Mumbai",      state:"Maharashtra",   followers:2100000,   avgViews:2900000,   engagement:7.8, categories:["Storytelling","Lifestyle","Motivation"],verified:true,gender:"Other",  language:"English",       collab:64,  bio:"Real stories of real people. India's most loved storytelling platform.", ig:"https://instagram.com/humansofbombay",        growth:7.2,  authenticity:96 },
  { id:31, name:"PowerDrift",           handle:"powerdrift",           city:"Mumbai",      state:"Maharashtra",   followers:1900000,   avgViews:2800000,   engagement:7.6, categories:["Cars","Review","Tech"],             verified:true,  gender:"Other",  language:"English",       collab:72,  bio:"India's most trusted automobile media. Cars, bikes, supercars — all reviewed.", ig:"https://instagram.com/powerdrift",           growth:10.4, authenticity:90 },
  { id:32, name:"Kabita's Kitchen",     handle:"kabita_kitchen",       city:"Delhi",       state:"Delhi",         followers:1800000,   avgViews:2600000,   engagement:8.4, categories:["Food","Cooking","Lifestyle"],        verified:true,  gender:"Female", language:"Hindi",         collab:55,  bio:"Home cooking made easy. Indian kitchen staples simplified.", ig:"https://instagram.com/kabita_kitchen",       growth:6.8,  authenticity:95 },
  { id:33, name:"Mumbiker Nikhil",      handle:"mumbiker_nikhil",      city:"Mumbai",      state:"Maharashtra",   followers:1700000,   avgViews:2400000,   engagement:7.3, categories:["Travel","Lifestyle","Vlog"],         verified:true,  gender:"Male",   language:"Hindi/English", collab:78,  bio:"Travel vlogger & biker. Exploring India & the world on two wheels.", ig:"https://instagram.com/mumbiker_nikhil",      growth:9.4,  authenticity:90 },
  { id:34, name:"Kanan Gill",           handle:"kanangill",            city:"Bangalore",   state:"Karnataka",     followers:1800000,   avgViews:2500000,   engagement:7.4, categories:["Comedy","Podcast","Entertainment"],  verified:true,  gender:"Male",   language:"English/Hindi", collab:86,  bio:"Stand-up comedian, actor. Pretentious Movie Reviews. Live shows across India.", ig:"https://instagram.com/kanangill",            growth:8.1,  authenticity:92 },
  { id:35, name:"Diipa Buller Khosla",  handle:"diipakhosla",          city:"Amsterdam",   state:"Other",         followers:2100000,   avgViews:2800000,   engagement:7.8, categories:["Fashion","Luxury","Beauty"],         verified:true,  gender:"Female", language:"English",       collab:130, bio:"Global Indian influencer. Beauty entrepreneur. Most international Indian creator.", ig:"https://instagram.com/diipakhosla",          growth:9.6,  authenticity:89 },
  { id:36, name:"Pranjal Kamra",        handle:"pranjalkamra",         city:"Raipur",      state:"Chhattisgarh",  followers:870000,    avgViews:1100000,   engagement:8.1, categories:["Finance","Business","Education"],   verified:true,  gender:"Male",   language:"Hindi",         collab:49,  bio:"CEO Finology. Teaching financial literacy and stock market investing.", ig:"https://instagram.com/pranjalkamra",         growth:12.3, authenticity:94 },
  { id:37, name:"Satvic Movement",      handle:"satvicmovement",       city:"Mumbai",      state:"Maharashtra",   followers:1800000,   avgViews:2400000,   engagement:8.1, categories:["Wellness","Ayurveda","Health"],      verified:true,  gender:"Other",  language:"Hindi/English", collab:32,  bio:"Teaching natural healing through food, lifestyle & consciousness.", ig:"https://instagram.com/satvicmovement",        growth:9.8,  authenticity:95 },
  { id:38, name:"Ishan Sharma",         handle:"ishan_sharma98",       city:"Delhi",       state:"Delhi",         followers:890000,    avgViews:1200000,   engagement:9.2, categories:["Business","Motivation","Education"], verified:true,  gender:"Male",   language:"Hindi/English", collab:54,  bio:"Teaching young India how to build wealth & businesses. Bestselling author.", ig:"https://instagram.com/ishan_sharma98",       growth:22.7, authenticity:90 },
  { id:39, name:"Tanmay Bhat",          handle:"tanmaybhat",           city:"Mumbai",      state:"Maharashtra",   followers:2800000,   avgViews:3200000,   engagement:6.8, categories:["Comedy","Tech","Podcast"],           verified:true,  gender:"Male",   language:"Hindi/English", collab:120, bio:"Comedian, writer & tech enthusiast. Co-founder AIB. Honest internet takes.", ig:"https://instagram.com/tanmaybhat",           growth:8.2,  authenticity:93 },
  { id:40, name:"Ranjini Haridas",      handle:"ranjiniharidas",       city:"Kochi",       state:"Kerala",        followers:1200000,   avgViews:1600000,   engagement:9.4, categories:["Entertainment","Fashion","Lifestyle"],verified:true, gender:"Female", language:"Malayalam/English",collab:72,bio:"TV host & actress. Kerala's most recognized entertainment personality.", ig:"https://instagram.com/ranjiniharidas",        growth:10.8, authenticity:91 },
];

// ─── COMPUTE SCORES & ENRICH DATA ────────────────────────────────────────────
function computeScore(inf) {
  const engW = Math.min(inf.engagement * 4, 40);
  const authW = inf.authenticity * 0.25;
  const growW = Math.min(inf.growth * 0.8, 20);
  const follW = Math.min(Math.log10(inf.followers + 1) * 4, 15);
  return Math.round(Math.min(99, engW + authW + growW + follW));
}

function getRank(inf, all) {
  return all
    .map(i => ({ id: i.id, s: computeScore(i) * 0.5 + Math.log10(i.followers) * 3 + i.growth * 0.5 }))
    .sort((a, b) => b.s - a.s)
    .findIndex(x => x.id === inf.id) + 1;
}

function getLevel(followers) {
  if (followers >= 10000000) return "Mega";
  if (followers >= 1000000) return "Macro";
  if (followers >= 100000) return "Mid";
  return "Micro";
}

function getBadge(score, growth) {
  if (score >= 90) return "Elite";
  if (growth >= 20) return "Rising";
  return "Trusted";
}

function generateMonthly(followers, avgViews, growth) {
  const months = ["Jan","Feb","Mar","Apr","May","Jun"];
  const rate = growth / 100;
  return months.map((m, i) => {
    const decay = Math.pow(1 + rate, -(5 - i));
    const f = Math.round(followers * decay * (0.97 + Math.random() * 0.04));
    const v = Math.round(avgViews * decay * (0.85 + Math.random() * 0.28));
    return { m, f, v, eng: +(3.5 + Math.random() * 6).toFixed(1) };
  });
}

function generateAgeData(gender, categories) {
  const isYouth = categories.some(c => ["Gaming","Comedy","Memes","Music","Dance"].includes(c));
  const isMature = categories.some(c => ["Finance","Business","Wellness","Ayurveda"].includes(c));
  if (isYouth) return [{ a:"13-17",p:18 },{ a:"18-24",p:42 },{ a:"25-34",p:28 },{ a:"35+",p:12 }];
  if (isMature) return [{ a:"13-17",p:5 },{ a:"18-24",p:28 },{ a:"25-34",p:42 },{ a:"35+",p:25 }];
  return [{ a:"13-17",p:10 },{ a:"18-24",p:35 },{ a:"25-34",p:38 },{ a:"35+",p:17 }];
}

const INFLUENCERS = RAW_INFLUENCERS.map(inf => {
  const score = computeScore(inf);
  return {
    ...inf,
    score,
    level: getLevel(inf.followers),
    badge: getBadge(score, inf.growth),
    monthly: generateMonthly(inf.followers, inf.avgViews, inf.growth),
    ageData: generateAgeData(inf.gender, inf.categories),
    campaignValue: Math.round(inf.followers * inf.engagement / 100 * (inf.verified ? 18 : 12)),
    reach: Math.round(inf.followers * (0.3 + inf.engagement / 100 * 0.5)),
    postFreq: +(2 + Math.random() * 5).toFixed(1),
    consistencyScore: Math.round(70 + Math.random() * 28),
    topHashtags: [`#${inf.categories[0]}`, `#${inf.city}Creators`, `#${inf.categories[0]}India`],
  };
});

// ranks based on combined weighted score
const RANKED = [...INFLUENCERS].sort((a, b) => {
  const sa = a.score * 0.5 + Math.log10(a.followers) * 3 + a.growth * 0.5;
  const sb = b.score * 0.5 + Math.log10(b.followers) * 3 + b.growth * 0.5;
  return sb - sa;
});
RANKED.forEach((inf, i) => { inf.rank = i + 1; });

// ─── CONSTANTS ────────────────────────────────────────────────────────────────
const CATS = ["All","Cricket","Sports","Music","Bollywood","Comedy","Gaming","Esports","Education","JEE","NEET","UPSC","Finance","Business","Startup","Podcast","Fitness","Wellness","Nutrition","Pilates","Fashion","Beauty","Skincare","Luxury","Tech","Coding","AI","Travel","Food","Cooking","Cars","Storytelling","Motivation","Tamil","Memes","Ayurveda"];

const CITY_HEATMAP = [
  { city:"Mumbai",   x:210,y:268,count:8420,state:"Maharashtra" },
  { city:"Delhi",    x:262,y:128,count:6840,state:"Delhi" },
  { city:"Bangalore",x:265,y:312,count:5290,state:"Karnataka" },
  { city:"Hyderabad",x:275,y:258,count:3870,state:"Telangana" },
  { city:"Chennai",  x:285,y:328,count:2940,state:"Tamil Nadu" },
  { city:"Pune",     x:230,y:274,count:2480,state:"Maharashtra" },
  { city:"Kolkata",  x:355,y:170,count:2120,state:"West Bengal" },
  { city:"Jaipur",   x:242,y:152,count:1640,state:"Rajasthan" },
  { city:"Ahmedabad",x:212,y:190,count:1380,state:"Gujarat" },
  { city:"Chandigarh",x:256,y:105,count:1140,state:"Punjab" },
  { city:"Kochi",    x:268,y:348,count:960, state:"Kerala" },
  { city:"Lucknow",  x:299,y:150,count:820, state:"Uttar Pradesh" },
];

// ─── UTILS ───────────────────────────────────────────────────────────────────
const fmt = n => {
  if (n >= 10000000) return (n/10000000).toFixed(1)+"Cr";
  if (n >= 1000000)  return (n/1000000).toFixed(1)+"M";
  if (n >= 1000)     return (n/1000).toFixed(0)+"K";
  return String(n);
};
const fmtRupee = n => n>=10000000 ? "₹"+(n/10000000).toFixed(1)+"Cr" : n>=100000 ? "₹"+(n/100000).toFixed(1)+"L" : "₹"+n.toLocaleString();
const GRAD = ["#7c3aed","#0ea5e9","#10b981","#f59e0b","#ef4444","#ec4899","#8b5cf6","#14b8a6"];
const scoreC = s => s>=90?"#10b981":s>=80?"#a78bfa":s>=70?"#f59e0b":"#6b7280";
const levelC = l => l==="Mega"?"#ef4444":l==="Macro"?"#f59e0b":l==="Mid"?"#10b981":"#6b7280";

// fuzzy search
function fuzzy(inf, q) {
  const terms = q.toLowerCase().trim().split(/\s+/).filter(t=>t.length>1);
  if (!terms.length) return 0;
  let sc = 0;
  const hay = [inf.name, inf.handle, inf.city, inf.state, inf.bio, inf.language, ...inf.categories, ...(inf.topHashtags||[])].map(s=>s.toLowerCase()).join(" ");
  const syns = { tech:["coding","developer","programming","software","ai"], finance:["money","stock","investing","wealth","trading"], gaming:["gamer","esports","pubg","bgmi","game"], fitness:["gym","workout","yoga","health","bodybuilding"], food:["cooking","recipe","chef","foodie","cuisine"], travel:["trip","adventure","explore","vlog"], comedy:["funny","roast","meme","humor","entertain"], fashion:["style","ootd","clothing","outfit"], beauty:["makeup","skincare","cosmetics","glow"], education:["upsc","jee","neet","study","learn","teach"], cricket:["ipl","bat","wicket","match","sport"], music:["singer","song","rap","album","artist"] };
  for (const t of terms) {
    if (hay.includes(t)) sc += 30;
    else if (inf.name.toLowerCase().startsWith(t)) sc += 25;
    else if (hay.split(" ").some(w=>w.startsWith(t) && t.length>=3)) sc += 10;
    for (const [key,s] of Object.entries(syns)) {
      if (t===key||s.includes(t)) { if (inf.categories.some(c=>c.toLowerCase().includes(key))) sc+=15; }
    }
  }
  sc += Math.log10(inf.followers+1)*2;
  if (inf.verified) sc+=5;
  sc += inf.engagement*0.4;
  return sc;
}

// ─── LIVE STATS HOOK ─────────────────────────────────────────────────────────
function useLiveStats() {
  const base = { influencers:40, brands:18400, campaigns:94200, countries:142 };
  const [stats, setStats] = useState(base);
  useEffect(()=>{
    const t = setInterval(()=>{
      setStats(prev=>({
        influencers: prev.influencers,
        brands: prev.brands + (Math.random()>0.6?1:0),
        campaigns: prev.campaigns + Math.floor(Math.random()*3),
        countries: prev.countries,
      }));
    }, 2200);
    return ()=>clearInterval(t);
  },[]);
  return stats;
}

// ─── TOAST SYSTEM ────────────────────────────────────────────────────────────
function useToast() {
  const [toasts, setToasts] = useState([]);
  const show = useCallback((msg, type="success") => {
    const id = Date.now();
    setToasts(p=>[...p,{id,msg,type}]);
    setTimeout(()=>setToasts(p=>p.filter(t=>t.id!==id)),3200);
  },[]);
  return { toasts, show };
}

function ToastContainer({ toasts }) {
  return (
    <div style={{position:"fixed",bottom:24,right:24,zIndex:9999,display:"flex",flexDirection:"column",gap:10}}>
      {toasts.map(t=>(
        <div key={t.id} style={{padding:"12px 20px",borderRadius:12,background:t.type==="error"?"#7f1d1d":t.type==="info"?"#1e3a5f":"#064e3b",border:`1px solid ${t.type==="error"?"#ef4444":t.type==="info"?"#0ea5e9":"#10b981"}`,color:"#f1f1f1",fontSize:13,fontFamily:"'Outfit',sans-serif",boxShadow:"0 8px 32px rgba(0,0,0,0.4)",display:"flex",alignItems:"center",gap:10,minWidth:240,animation:"slideUp 0.3s ease"}}>
          <span>{t.type==="error"?"❌":t.type==="info"?"ℹ️":"✅"}</span>{t.msg}
        </div>
      ))}
    </div>
  );
}

// ─── COMPONENTS ──────────────────────────────────────────────────────────────
function Av({name="",s=44,idx=0}) {
  return (
    <div style={{width:s,height:s,borderRadius:"50%",background:`linear-gradient(135deg,${GRAD[idx%8]},${GRAD[(idx+4)%8]})`,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:800,fontSize:s*0.3,color:"#fff",flexShrink:0,fontFamily:"'Outfit',sans-serif",letterSpacing:"0.04em",boxShadow:`0 0 0 2px ${GRAD[idx%8]}30`}}>
      {name.split(" ").map(w=>w[0]||"").join("").slice(0,2).toUpperCase()}
    </div>
  );
}

function Tag({label,color="#7c3aed",sm}) {
  return <span style={{fontSize:sm?10:11,fontWeight:600,padding:sm?"1px 6px":"2px 9px",borderRadius:20,background:color+"18",color,border:`1px solid ${color}28`,fontFamily:"'JetBrains Mono',monospace",whiteSpace:"nowrap"}}>{label}</span>;
}

function ScoreArc({score,size=56}) {
  const c=scoreC(score),r=size/2-5,circ=2*Math.PI*r,dash=(score/100)*circ;
  return (
    <div style={{position:"relative",width:size,height:size,flexShrink:0}}>
      <svg width={size} height={size} style={{transform:"rotate(-90deg)"}}>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="#ffffff0a" strokeWidth={3.5}/>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={c} strokeWidth={3.5} strokeDasharray={`${dash} ${circ}`} strokeLinecap="round"/>
      </svg>
      <div style={{position:"absolute",inset:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center"}}>
        <span style={{fontSize:size*0.22,fontWeight:900,color:c,lineHeight:1,fontFamily:"'Outfit',sans-serif"}}>{score}</span>
      </div>
    </div>
  );
}

function StatCard({label,val,color="#a78bfa",icon}) {
  return (
    <div style={{background:"#0f0f1a",border:"1px solid #ffffff0d",borderRadius:14,padding:"16px 18px",textAlign:"center"}}>
      {icon&&<div style={{fontSize:22,marginBottom:6}}>{icon}</div>}
      <div style={{fontSize:20,fontWeight:900,color,fontFamily:"'Outfit',sans-serif",letterSpacing:"-0.02em"}}>{val}</div>
      <div style={{fontSize:10,color:"#6b7280",marginTop:3,fontFamily:"'JetBrains Mono',monospace"}}>{label}</div>
    </div>
  );
}

function MiniBar({label,val,max,color}) {
  return (
    <div style={{marginBottom:11}}>
      <div style={{display:"flex",justifyContent:"space-between",marginBottom:5}}>
        <span style={{fontSize:11,color:"#9ca3af",fontFamily:"'JetBrains Mono',monospace"}}>{label}</span>
        <span style={{fontSize:11,color,fontWeight:700,fontFamily:"'Outfit',sans-serif"}}>{val}</span>
      </div>
      <div style={{height:4,background:"#ffffff08",borderRadius:2,overflow:"hidden"}}>
        <div style={{height:"100%",width:Math.min(100,(typeof val==="number"?val:parseFloat(val))/max*100)+"%",background:color,borderRadius:2,transition:"width 1s"}}/>
      </div>
    </div>
  );
}

function Skeleton() {
  return (
    <div style={{background:"#0f0f1a",border:"1px solid #ffffff08",borderRadius:18,padding:20,height:220}}>
      {[1,0.7,0.9,0.5].map((w,i)=><div key={i} style={{height:14,background:"#ffffff06",borderRadius:7,marginBottom:12,width:(w*100)+"%",animation:"pulse 1.8s infinite",animationDelay:i*0.15+"s"}}/>)}
    </div>
  );
}

function InfluencerCard({inf,onSelect,saved,onSave,compared,onCompare}) {
  const [hov,setHov]=useState(false);
  return (
    <div
      onClick={()=>onSelect(inf)}
      onMouseEnter={()=>setHov(true)}
      onMouseLeave={()=>setHov(false)}
      style={{background:hov?"#131320":"#0f0f1a",border:`1px solid ${hov?"#7c3aed45":"#ffffff0d"}`,borderRadius:18,padding:"18px 18px 14px",cursor:"pointer",transition:"all 0.2s",transform:hov?"translateY(-3px)":"none",boxShadow:hov?"0 20px 50px rgba(124,58,237,0.15)":"none",position:"relative",overflow:"hidden"}}>
      <div style={{position:"absolute",top:0,right:0,width:80,height:80,background:`radial-gradient(circle at top right,${GRAD[inf.id%8]}12,transparent)`,pointerEvents:"none"}}/>

      {/* Header */}
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:12}}>
        <div style={{display:"flex",gap:10,alignItems:"center",minWidth:0}}>
          <Av s={44} idx={inf.id} name={inf.name}/>
          <div style={{minWidth:0}}>
            <div style={{display:"flex",alignItems:"center",gap:5,flexWrap:"nowrap"}}>
              <span style={{fontWeight:700,fontSize:13.5,color:"#f1f1f1",fontFamily:"'Outfit',sans-serif",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis",maxWidth:120}}>{inf.name}</span>
              {inf.verified&&<span style={{fontSize:12,color:"#60a5fa",flexShrink:0}}>✓</span>}
            </div>
            <a href={inf.ig} target="_blank" rel="noreferrer"
               onClick={e=>e.stopPropagation()}
               style={{fontSize:11,color:"#7c3aed",fontFamily:"'JetBrains Mono',monospace",textDecoration:"none",display:"block",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>
              @{inf.handle}
            </a>
            <div style={{fontSize:10,color:"#4b5563",marginTop:1}}>📍 {inf.city}</div>
          </div>
        </div>
        <ScoreArc score={inf.score} size={46}/>
      </div>

      {/* Tags */}
      <div style={{display:"flex",gap:5,flexWrap:"wrap",marginBottom:12}}>
        <Tag label={inf.badge} color={inf.badge==="Elite"?"#7c3aed":inf.badge==="Rising"?"#10b981":"#f59e0b"} sm/>
        <Tag label={inf.level} color={levelC(inf.level)} sm/>
        {inf.categories.slice(0,1).map(c=><Tag key={c} label={c} sm/>)}
        {inf.growth>=20&&<Tag label="🔥 Hot" color="#ef4444" sm/>}
      </div>

      {/* Stats */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:7,marginBottom:13}}>
        {[["Followers",fmt(inf.followers),"#a78bfa"],["Avg Views",fmt(inf.avgViews),"#0ea5e9"],["Eng%",inf.engagement+"%","#10b981"]].map(([l,v,c])=>(
          <div key={l} style={{textAlign:"center",background:"#ffffff05",borderRadius:8,padding:"6px 3px"}}>
            <div style={{fontSize:13,fontWeight:800,color:c,fontFamily:"'Outfit',sans-serif"}}>{v}</div>
            <div style={{fontSize:9,color:"#6b7280",fontFamily:"'JetBrains Mono',monospace"}}>{l}</div>
          </div>
        ))}
      </div>

      {/* Actions */}
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <span style={{fontSize:10,color:"#10b981",background:"#10b98110",padding:"2px 8px",borderRadius:12,fontFamily:"'JetBrains Mono',monospace"}}>↑{inf.growth}%/mo</span>
        <div style={{display:"flex",gap:6}} onClick={e=>e.stopPropagation()}>
          <button
            onClick={()=>onSave(inf)}
            style={{fontSize:13,color:saved?"#f59e0b":"#6b7280",background:"transparent",border:"none",cursor:"pointer",padding:"2px 4px",transition:"color 0.2s"}}
            title={saved?"Unsave":"Save"}>
            {saved?"🔖":"🔖"}
          </button>
          <button
            onClick={()=>onCompare(inf)}
            style={{fontSize:10,color:compared?"#f59e0b":"#6b7280",background:compared?"#f59e0b10":"transparent",border:`1px solid ${compared?"#f59e0b28":"#ffffff10"}`,padding:"2px 9px",borderRadius:12,cursor:"pointer",fontFamily:"'JetBrains Mono',monospace",transition:"all 0.2s"}}>
            {compared?"✓ Cmp":"+ Cmp"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── HOME PAGE ────────────────────────────────────────────────────────────────
function HomePage({onNav,setSelInf,savedList,onSave,compareList,onCompare,toast}) {
  const [q,setQ]=useState("");
  const [sugg,setSugg]=useState([]);
  const [tick,setTick]=useState(0);
  const stats=useLiveStats();

  // live clock for "last updated"
  useEffect(()=>{const t=setInterval(()=>setTick(p=>p+1),30000);return()=>clearInterval(t);},[]);

  const handleQ=val=>{
    setQ(val);
    if(val.length>1){
      const res=INFLUENCERS.map(i=>({inf:i,s:fuzzy(i,val)})).filter(x=>x.s>15).sort((a,b)=>b.s-a.s).slice(0,6).map(x=>x.inf);
      setSugg(res);
    } else setSugg([]);
  };

  const trending=[...INFLUENCERS].sort((a,b)=>b.growth-a.growth).slice(0,6);
  const topFollowed=[...INFLUENCERS].sort((a,b)=>b.followers-a.followers).slice(0,6);
  const gems=INFLUENCERS.filter(i=>i.followers<1000000&&i.engagement>9).slice(0,6);

  return (
    <div>
      {/* HERO */}
      <section style={{minHeight:"90vh",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",textAlign:"center",padding:"80px 24px 60px",position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",inset:0,background:"radial-gradient(ellipse 90% 55% at 50% -2%,rgba(124,58,237,0.18) 0%,transparent 70%)",pointerEvents:"none"}}/>
        <div style={{position:"absolute",inset:0,backgroundImage:"radial-gradient(rgba(255,255,255,0.03) 1px,transparent 1px)",backgroundSize:"30px 30px",pointerEvents:"none"}}/>

        {/* Live badge */}
        <div style={{display:"flex",alignItems:"center",gap:8,background:"rgba(124,58,237,0.12)",border:"1px solid rgba(124,58,237,0.3)",borderRadius:24,padding:"6px 16px",fontSize:12,color:"#a78bfa",marginBottom:26,fontFamily:"'JetBrains Mono',monospace"}}>
          <span style={{width:7,height:7,borderRadius:"50%",background:"#10b981",display:"inline-block",animation:"pulse 1.5s infinite"}}/>
          LIVE · INDIA'S #1 INFLUENCER INTELLIGENCE PLATFORM
        </div>

        <h1 style={{fontSize:"clamp(2rem,5.5vw,4.8rem)",fontWeight:900,lineHeight:1.06,marginBottom:20,fontFamily:"'Outfit',sans-serif",letterSpacing:"-0.03em",maxWidth:900}}>
          <span style={{color:"#f1f1f1"}}>Discover India's Top</span><br/>
          <span style={{background:"linear-gradient(135deg,#a78bfa,#38bdf8,#34d399)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>Creators & Influencers</span>
        </h1>
        <p style={{fontSize:17,color:"#9ca3af",maxWidth:560,marginBottom:44,lineHeight:1.8}}>
          Real data. Real creators. From Virat Kohli to micro-influencers — discover, analyze, and collaborate with India's 40+ verified creators.
        </p>

        {/* Search */}
        <div style={{position:"relative",width:"100%",maxWidth:720,marginBottom:32}}>
          <div style={{display:"flex",background:"#13131f",border:"1px solid rgba(255,255,255,0.12)",borderRadius:14,boxShadow:"0 0 60px rgba(124,58,237,0.1)"}}>
            <span style={{padding:"0 16px",display:"flex",alignItems:"center",color:"#6b7280",fontSize:18}}>🔍</span>
            <input value={q} onChange={e=>handleQ(e.target.value)}
              onKeyDown={e=>{if(e.key==="Enter"){onNav("discover");setSugg([]);setQ("");}}}
              placeholder='Try: "tech creators Bangalore" · "fitness Mumbai" · "CarryMinati"'
              style={{flex:1,padding:"17px 0",background:"transparent",border:"none",outline:"none",color:"#f1f1f1",fontSize:15,fontFamily:"'Outfit',sans-serif"}}/>
            <button onClick={()=>{onNav("discover");setSugg([]);setQ("");}}
              style={{padding:"14px 28px",background:"linear-gradient(135deg,#7c3aed,#5b21b6)",color:"#fff",border:"none",borderRadius:"0 14px 14px 0",cursor:"pointer",fontSize:14,fontWeight:700,fontFamily:"'Outfit',sans-serif",whiteSpace:"nowrap"}}>
              Search →
            </button>
          </div>
          {sugg.length>0&&(
            <div style={{position:"absolute",top:"calc(100% + 8px)",left:0,right:0,background:"#13131f",border:"1px solid rgba(255,255,255,0.1)",borderRadius:12,zIndex:100,overflow:"hidden",boxShadow:"0 24px 60px rgba(0,0,0,0.5)"}}>
              {sugg.map(s=>(
                <div key={s.id} onClick={()=>{setSelInf(s);onNav("profile");setSugg([]);setQ("");}}
                  style={{display:"flex",alignItems:"center",gap:12,padding:"11px 16px",cursor:"pointer",borderBottom:"1px solid rgba(255,255,255,0.04)",transition:"background 0.15s"}}
                  onMouseEnter={e=>e.currentTarget.style.background="rgba(255,255,255,0.04)"}
                  onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
                  <Av s={36} idx={s.id} name={s.name}/>
                  <div style={{flex:1}}>
                    <div style={{color:"#f1f1f1",fontSize:13,fontWeight:700,fontFamily:"'Outfit',sans-serif"}}>{s.name}</div>
                    <div style={{color:"#6b7280",fontSize:11,fontFamily:"'JetBrains Mono',monospace"}}>@{s.handle} · {s.city} · {s.categories[0]}</div>
                  </div>
                  <div style={{textAlign:"right"}}>
                    <div style={{fontSize:13,fontWeight:800,color:scoreC(s.score),fontFamily:"'Outfit',sans-serif"}}>{s.score}</div>
                    <div style={{fontSize:10,color:"#6b7280",fontFamily:"'JetBrains Mono',monospace"}}>{fmt(s.followers)}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Quick pills */}
        <div style={{display:"flex",gap:8,flexWrap:"wrap",justifyContent:"center",marginBottom:60}}>
          {["🎮 Gaming","💻 Tech","💰 Finance","🏋️ Fitness","🎭 Comedy","🎵 Music","🍜 Food","✈️ Travel"].map(t=>(
            <button key={t} onClick={()=>onNav("discover")}
              style={{padding:"7px 15px",background:"rgba(255,255,255,0.05)",border:"1px solid rgba(255,255,255,0.1)",borderRadius:20,color:"#9ca3af",cursor:"pointer",fontSize:12,fontFamily:"'JetBrains Mono',monospace",transition:"all 0.18s"}}
              onMouseEnter={e=>{e.currentTarget.style.background="rgba(124,58,237,0.15)";e.currentTarget.style.color="#a78bfa";e.currentTarget.style.borderColor="rgba(124,58,237,0.4)";}}
              onMouseLeave={e=>{e.currentTarget.style.background="rgba(255,255,255,0.05)";e.currentTarget.style.color="#9ca3af";e.currentTarget.style.borderColor="rgba(255,255,255,0.1)";}}>
              {t}
            </button>
          ))}
        </div>

        {/* Live stats */}
        <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:20,maxWidth:800,width:"100%"}}>
          {[["Creators Indexed",stats.influencers,"📊"],["Brands Connected",stats.brands.toLocaleString()+"+"," 🏢"],["Campaigns Run",stats.campaigns.toLocaleString()+"🚀","🚀"],["Countries","142 🌍","🌍"]].map(([l,v,icon])=>(
            <div key={l} style={{textAlign:"center"}}>
              <div style={{fontSize:26,fontWeight:900,color:"#f1f1f1",fontFamily:"'Outfit',sans-serif",letterSpacing:"-0.02em"}}>{v}</div>
              <div style={{fontSize:11,color:"#6b7280",marginTop:4,fontFamily:"'JetBrains Mono',monospace"}}>{l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* TRENDING SECTIONS */}
      {[
        {title:"🔥 Fastest Growing Right Now",sub:"Ranked by monthly follower growth velocity",data:trending},
        {title:"👑 Most Followed Creators",sub:"India's top creators by total audience size",data:topFollowed},
        {title:"💎 Hidden Gems",sub:"High engagement, underrated creators worth investing in",data:gems},
      ].map(sec=>(
        <section key={sec.title} style={{padding:"52px 24px",maxWidth:1200,margin:"0 auto"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:28}}>
            <div>
              <h2 style={{fontSize:22,fontWeight:800,color:"#f1f1f1",fontFamily:"'Outfit',sans-serif",margin:0}}>{sec.title}</h2>
              <p style={{color:"#6b7280",margin:"5px 0 0",fontSize:12,fontFamily:"'JetBrains Mono',monospace"}}>{sec.sub}</p>
            </div>
            <button onClick={()=>onNav("discover")}
              style={{padding:"8px 18px",background:"transparent",border:"1px solid rgba(124,58,237,0.35)",color:"#a78bfa",borderRadius:9,cursor:"pointer",fontSize:12,fontFamily:"'JetBrains Mono',monospace"}}>
              View All →
            </button>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))",gap:16}}>
            {sec.data.map(inf=>(
              <InfluencerCard key={inf.id} inf={inf}
                onSelect={i=>{setSelInf(i);onNav("profile");}}
                saved={savedList.some(s=>s.id===inf.id)} onSave={i=>{onSave(i);toast.show(savedList.some(s=>s.id===i.id)?"Removed from saved":"Saved! ✓","success");}}
                compared={compareList.some(c=>c.id===inf.id)} onCompare={i=>{if(compareList.length>=4&&!compareList.some(c=>c.id===i.id)){toast.show("Max 4 creators in compare","error");return;}onCompare(i);toast.show(compareList.some(c=>c.id===i.id)?"Removed from compare":`${i.name} added to compare`,"info");}}/>
            ))}
          </div>
        </section>
      ))}

      {/* CATEGORY GRID */}
      <section style={{padding:"52px 24px",background:"#080810",borderTop:"1px solid rgba(255,255,255,0.05)"}}>
        <div style={{maxWidth:1200,margin:"0 auto"}}>
          <h2 style={{fontSize:22,fontWeight:800,color:"#f1f1f1",fontFamily:"'Outfit',sans-serif",textAlign:"center",marginBottom:6}}>Browse by Category</h2>
          <p style={{color:"#6b7280",textAlign:"center",marginBottom:36,fontSize:12,fontFamily:"'JetBrains Mono',monospace"}}>35+ niches · 40 real verified creators · updated weekly</p>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(130px,1fr))",gap:11}}>
            {[["Cricket","🏏"],["Gaming","🎮"],["Comedy","😂"],["Finance","💰"],["Fitness","🏋️"],["Fashion","👗"],["Music","🎵"],["Education","📚"],["Tech","💻"],["Food","🍜"],["Travel","✈️"],["Beauty","💄"],["Cars","🚗"],["Podcast","🎙️"],["Wellness","🌿"],["Storytelling","📖"],["Business","💼"],["Motivation","🔥"],["Memes","🙃"]].map(([cat,icon])=>{
              const cnt=INFLUENCERS.filter(i=>i.categories.includes(cat)).length;
              return (
                <div key={cat} onClick={()=>onNav("discover")}
                  style={{background:"#0f0f1a",border:"1px solid rgba(255,255,255,0.06)",borderRadius:13,padding:"15px 10px",textAlign:"center",cursor:"pointer",transition:"all 0.2s"}}
                  onMouseEnter={e=>{e.currentTarget.style.border="1px solid rgba(124,58,237,0.35)";e.currentTarget.style.transform="translateY(-2px)";e.currentTarget.style.background="#131320";}}
                  onMouseLeave={e=>{e.currentTarget.style.border="1px solid rgba(255,255,255,0.06)";e.currentTarget.style.transform="translateY(0)";e.currentTarget.style.background="#0f0f1a";}}>
                  <div style={{fontSize:24,marginBottom:7}}>{icon}</div>
                  <div style={{fontWeight:700,fontSize:12.5,color:"#f1f1f1",fontFamily:"'Outfit',sans-serif"}}>{cat}</div>
                  <div style={{fontSize:10,color:"#6b7280",marginTop:3,fontFamily:"'JetBrains Mono',monospace"}}>{cnt} creators</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

// ─── DISCOVER PAGE ────────────────────────────────────────────────────────────
function DiscoverPage({onSelInf,savedList,onSave,compareList,onCompare,toast}) {
  const [q,setQ]=useState("");
  const [loading,setLoading]=useState(false);
  const [f,setF]=useState({cat:"All",city:"",minF:0,minE:0,gender:"All",verified:"All",level:"All",sort:"rank"});
  const [page,setPage]=useState(1);
  const PER=20;

  const results=useMemo(()=>{
    let list=[...INFLUENCERS];
    if(q.trim().length>1){
      list=list.map(i=>({inf:i,s:fuzzy(i,q)})).filter(x=>x.s>10).sort((a,b)=>b.s-a.s).map(x=>x.inf);
    } else {
      list=list.filter(i=>{
        if(f.cat!=="All"&&!i.categories.includes(f.cat)) return false;
        if(f.city&&!i.city.toLowerCase().includes(f.city.toLowerCase())) return false;
        if(i.followers<f.minF) return false;
        if(i.engagement<f.minE) return false;
        if(f.gender!=="All"&&i.gender!==f.gender) return false;
        if(f.verified!=="All"&&String(i.verified)!==f.verified) return false;
        if(f.level!=="All"&&i.level!==f.level) return false;
        return true;
      });
      list.sort((a,b)=>{
        if(f.sort==="rank") return a.rank-b.rank;
        if(f.sort==="followers") return b.followers-a.followers;
        if(f.sort==="engagement") return b.engagement-a.engagement;
        if(f.sort==="views") return b.avgViews-a.avgViews;
        if(f.sort==="growth") return b.growth-a.growth;
        if(f.sort==="score") return b.score-a.score;
        return 0;
      });
    }
    return list;
  },[q,f]);

  const paged=results.slice(0,page*PER);
  const inp={width:"100%",padding:"9px 12px",background:"#080810",border:"1px solid rgba(255,255,255,0.1)",borderRadius:9,color:"#f1f1f1",fontSize:12,outline:"none",cursor:"pointer",fontFamily:"'JetBrains Mono',monospace",boxSizing:"border-box"};

  return (
    <div style={{display:"flex",minHeight:"100vh"}}>
      {/* Sidebar */}
      <aside style={{width:250,flexShrink:0,background:"#080810",borderRight:"1px solid rgba(255,255,255,0.05)",padding:22,position:"sticky",top:64,alignSelf:"flex-start",maxHeight:"calc(100vh - 64px)",overflowY:"auto"}}>
        <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:10,color:"#6b7280",marginBottom:18,letterSpacing:"0.1em"}}>🎯 FILTERS</div>
        {[
          ["NICHE / CATEGORY",<select key="c" value={f.cat} onChange={e=>{setF(p=>({...p,cat:e.target.value}));setPage(1);}} style={inp}>{CATS.map(c=><option key={c}>{c}</option>)}</select>],
          ["CITY",<input key="ci" value={f.city} onChange={e=>{setF(p=>({...p,city:e.target.value}));setPage(1);}} placeholder="e.g. Mumbai, Delhi..." style={inp}/>],
          ["MIN FOLLOWERS",<select key="f" value={f.minF} onChange={e=>{setF(p=>({...p,minF:+e.target.value}));setPage(1);}} style={inp}>
            {[[0,"Any"],[100000,"100K+"],[500000,"500K+"],[1000000,"1M+"],[5000000,"5M+"],[10000000,"10M+"]].map(([v,l])=><option key={v} value={v}>{l}</option>)}
          </select>],
          ["MIN ENGAGEMENT",<select key="e" value={f.minE} onChange={e=>{setF(p=>({...p,minE:+e.target.value}));setPage(1);}} style={inp}>
            {[[0,"Any"],[4,"4%+"],[6,"6%+"],[8,"8%+"],[10,"10%+"]].map(([v,l])=><option key={v} value={v}>{l}</option>)}
          </select>],
          ["CREATOR LEVEL",<select key="l" value={f.level} onChange={e=>{setF(p=>({...p,level:e.target.value}));setPage(1);}} style={inp}>
            {["All","Mega","Macro","Mid","Micro"].map(v=><option key={v}>{v}</option>)}
          </select>],
          ["GENDER",<select key="g" value={f.gender} onChange={e=>{setF(p=>({...p,gender:e.target.value}));setPage(1);}} style={inp}>
            {["All","Male","Female","Other"].map(v=><option key={v}>{v}</option>)}
          </select>],
          ["VERIFIED STATUS",<select key="v" value={f.verified} onChange={e=>{setF(p=>({...p,verified:e.target.value}));setPage(1);}} style={inp}>
            <option value="All">All</option><option value="true">Verified ✓</option><option value="false">Unverified</option>
          </select>],
        ].map(([label,el])=>(
          <div key={label} style={{marginBottom:16}}>
            <div style={{fontSize:9,color:"#6b7280",fontFamily:"'JetBrains Mono',monospace",marginBottom:7,letterSpacing:"0.08em"}}>{label}</div>
            {el}
          </div>
        ))}
        <button onClick={()=>{setF({cat:"All",city:"",minF:0,minE:0,gender:"All",verified:"All",level:"All",sort:"rank"});setPage(1);toast.show("Filters reset","info");}}
          style={{width:"100%",padding:"9px",background:"transparent",border:"1px solid rgba(255,255,255,0.1)",borderRadius:9,color:"#6b7280",cursor:"pointer",fontSize:12,fontFamily:"'JetBrains Mono',monospace",transition:"all 0.2s"}}
          onMouseEnter={e=>{e.currentTarget.style.borderColor="rgba(239,68,68,0.4)";e.currentTarget.style.color="#ef4444";}}
          onMouseLeave={e=>{e.currentTarget.style.borderColor="rgba(255,255,255,0.1)";e.currentTarget.style.color="#6b7280";}}>
          ✕ Reset All Filters
        </button>
      </aside>

      {/* Main */}
      <div style={{flex:1,padding:"24px 24px"}}>
        <div style={{display:"flex",gap:11,marginBottom:20,flexWrap:"wrap"}}>
          <input value={q} onChange={e=>{setQ(e.target.value);setPage(1);}}
            placeholder='🔍 Search creators: "gaming Delhi" · "Ranveer Allahbadia" · "finance"'
            style={{flex:1,padding:"11px 16px",background:"#080810",border:"1px solid rgba(255,255,255,0.1)",borderRadius:11,color:"#f1f1f1",fontSize:13,outline:"none",fontFamily:"'Outfit',sans-serif",minWidth:240}}/>
          <select value={f.sort} onChange={e=>setF(p=>({...p,sort:e.target.value}))}
            style={{padding:"11px 14px",background:"#080810",border:"1px solid rgba(255,255,255,0.1)",borderRadius:11,color:"#f1f1f1",fontSize:12,outline:"none",cursor:"pointer",fontFamily:"'JetBrains Mono',monospace"}}>
            <option value="rank">Sort: AI Rank</option>
            <option value="followers">Sort: Followers</option>
            <option value="engagement">Sort: Engagement</option>
            <option value="views">Sort: Views</option>
            <option value="growth">Sort: Growth</option>
            <option value="score">Sort: Score</option>
          </select>
        </div>

        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
          <span style={{color:"#6b7280",fontSize:12,fontFamily:"'JetBrains Mono',monospace"}}>
            {results.length} creators found {q&&`for "${q}"`}
          </span>
          {compareList.length>0&&(
            <span style={{background:"rgba(245,158,11,0.1)",border:"1px solid rgba(245,158,11,0.25)",color:"#f59e0b",fontSize:11,padding:"3px 11px",borderRadius:18,fontFamily:"'JetBrains Mono',monospace"}}>
              {compareList.length}/4 in compare
            </span>
          )}
        </div>

        {results.length===0?(
          <div style={{textAlign:"center",padding:"80px 20px"}}>
            <div style={{fontSize:44,marginBottom:14}}>🔍</div>
            <h3 style={{fontFamily:"'Outfit',sans-serif",color:"#9ca3af",marginBottom:8}}>No creators found</h3>
            <p style={{fontSize:13,color:"#6b7280"}}>Try a different search or reset filters</p>
          </div>
        ):(
          <>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(268px,1fr))",gap:16}}>
              {paged.map(inf=>(
                <InfluencerCard key={inf.id} inf={inf}
                  onSelect={onSelInf}
                  saved={savedList.some(s=>s.id===inf.id)} onSave={i=>{onSave(i);toast.show(savedList.some(s=>s.id===i.id)?"Removed from saved":"Saved ✓");}}
                  compared={compareList.some(c=>c.id===inf.id)}
                  onCompare={i=>{if(compareList.length>=4&&!compareList.some(c=>c.id===i.id)){toast.show("Max 4 in compare","error");return;}onCompare(i);toast.show(compareList.some(c=>c.id===i.id)?"Removed":"Added to compare","info");}}/>
              ))}
            </div>
            {paged.length<results.length&&(
              <div style={{textAlign:"center",marginTop:28}}>
                <button onClick={()=>setPage(p=>p+1)}
                  style={{padding:"12px 32px",background:"#0f0f1a",border:"1px solid rgba(255,255,255,0.12)",borderRadius:11,color:"#9ca3af",cursor:"pointer",fontSize:13,fontFamily:"'JetBrains Mono',monospace",transition:"all 0.2s"}}
                  onMouseEnter={e=>{e.currentTarget.style.borderColor="rgba(124,58,237,0.4)";e.currentTarget.style.color="#a78bfa";}}
                  onMouseLeave={e=>{e.currentTarget.style.borderColor="rgba(255,255,255,0.12)";e.currentTarget.style.color="#9ca3af";}}>
                  Load More ({results.length-paged.length} remaining)
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

// ─── PROFILE PAGE ─────────────────────────────────────────────────────────────
function ProfilePage({inf,onNav,savedList,onSave,compareList,onCompare,toast}) {
  const [tab,setTab]=useState("overview");
  const [copied,setCopied]=useState(false);
  const [contactForm,setContactForm]=useState({name:"",email:"",campaign:"",budget:"",brief:""});
  const [sending,setSending]=useState(false);
  const [sent,setSent]=useState(false);

  if(!inf) return (
    <div style={{padding:80,textAlign:"center",color:"#6b7280"}}>
      <div style={{fontSize:44,marginBottom:16}}>👤</div>
      <h3 style={{fontFamily:"'Outfit',sans-serif",color:"#9ca3af",marginBottom:12}}>No creator selected</h3>
      <button onClick={()=>onNav("discover")} style={{padding:"11px 24px",background:"linear-gradient(135deg,#7c3aed,#5b21b6)",color:"#fff",border:"none",borderRadius:11,cursor:"pointer",fontSize:14,fontWeight:700}}>Browse Creators →</button>
    </div>
  );

  const similar=INFLUENCERS.filter(i=>i.id!==inf.id&&i.categories.some(c=>inf.categories.includes(c))).sort((a,b)=>Math.abs(a.followers-inf.followers)-Math.abs(b.followers-inf.followers)).slice(0,4);
  const isSaved=savedList.some(s=>s.id===inf.id);
  const isCompared=compareList.some(c=>c.id===inf.id);
  const radarData=[
    {s:"Reach",A:Math.min(99,Math.round(Math.log10(inf.followers+1)*13))},
    {s:"Engage",A:Math.min(99,Math.round(inf.engagement*7))},
    {s:"Auth",A:inf.authenticity},
    {s:"Growth",A:Math.min(99,Math.round(inf.growth*3))},
    {s:"Consist",A:inf.consistencyScore},
    {s:"Brand",A:Math.round(65+inf.engagement*1.8)},
  ];
  const pieData=[
    {name:"18-24",value:inf.ageData[1]?.p||35},{name:"25-34",value:inf.ageData[2]?.p||38},{name:"13-17",value:inf.ageData[0]?.p||12},{name:"35+",value:inf.ageData[3]?.p||15}
  ];
  const PIE_COLORS=["#7c3aed","#0ea5e9","#10b981","#f59e0b"];

  const copyHandle=async()=>{
    await navigator.clipboard.writeText("@"+inf.handle).catch(()=>{});
    setCopied(true);
    toast.show("Handle @"+inf.handle+" copied to clipboard!","success");
    setTimeout(()=>setCopied(false),2000);
  };

  const handleContact=async(e)=>{
    e.preventDefault();
    if(!contactForm.name||!contactForm.email){toast.show("Please fill in your name and email","error");return;}
    setSending(true);
    await new Promise(r=>setTimeout(r,1400));
    setSending(false);
    setSent(true);
    toast.show(`Collaboration request sent to ${inf.name}! ✓`,"success");
  };

  return (
    <div style={{maxWidth:1080,margin:"0 auto",padding:"26px 22px"}}>
      <button onClick={()=>onNav("discover")} style={{background:"transparent",border:"none",color:"#6b7280",cursor:"pointer",fontSize:13,marginBottom:18,fontFamily:"'JetBrains Mono',monospace",display:"flex",alignItems:"center",gap:6}}>
        ← Back to Discover
      </button>

      {/* Header */}
      <div style={{background:"linear-gradient(135deg,#0f0f1a 0%,#131320 100%)",border:"1px solid rgba(255,255,255,0.08)",borderRadius:20,padding:28,marginBottom:20,position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",top:0,right:0,width:300,height:300,background:`radial-gradient(circle at top right,${GRAD[inf.id%8]}12,transparent)`,borderRadius:"50%",pointerEvents:"none"}}/>
        <div style={{display:"flex",gap:22,alignItems:"flex-start",flexWrap:"wrap"}}>
          <Av s={80} idx={inf.id} name={inf.name}/>
          <div style={{flex:1,minWidth:180}}>
            <div style={{display:"flex",alignItems:"center",gap:10,flexWrap:"wrap",marginBottom:6}}>
              <h1 style={{fontSize:26,fontWeight:900,color:"#f1f1f1",fontFamily:"'Outfit',sans-serif",margin:0}}>{inf.name}</h1>
              {inf.verified&&<span style={{background:"rgba(59,130,246,0.12)",border:"1px solid rgba(59,130,246,0.3)",color:"#60a5fa",fontSize:11,padding:"2px 9px",borderRadius:18,fontFamily:"'JetBrains Mono',monospace"}}>✓ VERIFIED</span>}
              <Tag label={inf.badge} color={inf.badge==="Elite"?"#7c3aed":inf.badge==="Rising"?"#10b981":"#f59e0b"}/>
              <Tag label={inf.level} color={levelC(inf.level)}/>
              <Tag label={`Rank #${inf.rank}`} color="#6b7280"/>
            </div>
            <div style={{color:"#7c3aed",fontSize:12,fontFamily:"'JetBrains Mono',monospace",marginBottom:10}}>@{inf.handle} · {inf.city}, {inf.state}</div>
            <p style={{color:"#9ca3af",fontSize:13.5,lineHeight:1.8,marginBottom:14}}>{inf.bio}</p>
            <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
              {inf.categories.map(c=><Tag key={c} label={c}/>)}
              <span style={{fontSize:11,color:"#6b7280",fontFamily:"'JetBrains Mono',monospace"}}>🗣️ {inf.language}</span>
            </div>
          </div>
          <div style={{display:"flex",flexDirection:"column",gap:9,alignItems:"flex-end"}}>
            <ScoreArc score={inf.score} size={72}/>
            <div style={{display:"flex",gap:7,flexWrap:"wrap",justifyContent:"flex-end"}}>
              <a href={inf.ig} target="_blank" rel="noreferrer"
                style={{padding:"8px 14px",background:"linear-gradient(135deg,#7c3aed,#5b21b6)",color:"#fff",borderRadius:9,textDecoration:"none",fontSize:12,fontWeight:700,fontFamily:"'Outfit',sans-serif",display:"flex",alignItems:"center",gap:5}}>
                📷 Instagram
              </a>
              <button onClick={copyHandle}
                style={{padding:"8px 13px",background:copied?"rgba(16,185,129,0.12)":"rgba(255,255,255,0.05)",border:`1px solid ${copied?"rgba(16,185,129,0.35)":"rgba(255,255,255,0.12)"}`,color:copied?"#10b981":"#9ca3af",borderRadius:9,cursor:"pointer",fontSize:12,fontFamily:"'JetBrains Mono',monospace",transition:"all 0.2s"}}>
                {copied?"✓ Copied":"📋 Copy"}
              </button>
              <button onClick={()=>{if(compareList.length>=4&&!isCompared){toast.show("Max 4 in compare","error");return;}onCompare(inf);toast.show(isCompared?"Removed from compare":inf.name+" added to compare","info");}}
                style={{padding:"8px 13px",background:isCompared?"rgba(245,158,11,0.1)":"transparent",border:`1px solid ${isCompared?"rgba(245,158,11,0.3)":"rgba(255,255,255,0.12)"}`,color:isCompared?"#f59e0b":"#6b7280",borderRadius:9,cursor:"pointer",fontSize:12,fontFamily:"'JetBrains Mono',monospace",transition:"all 0.2s"}}>
                {isCompared?"✓ Compare":"⚖️ Compare"}
              </button>
              <button onClick={()=>{onSave(inf);toast.show(isSaved?"Removed from saved":inf.name+" saved ✓","success");}}
                style={{padding:"8px 13px",background:isSaved?"rgba(245,158,11,0.1)":"transparent",border:`1px solid ${isSaved?"rgba(245,158,11,0.3)":"rgba(255,255,255,0.12)"}`,color:isSaved?"#f59e0b":"#6b7280",borderRadius:9,cursor:"pointer",fontSize:12,fontFamily:"'JetBrains Mono',monospace"}}>
                {isSaved?"🔖 Saved":"🔖 Save"}
              </button>
            </div>
          </div>
        </div>

        {/* Stats row */}
        <div style={{display:"grid",gridTemplateColumns:"repeat(6,1fr)",gap:12,marginTop:24,paddingTop:20,borderTop:"1px solid rgba(255,255,255,0.06)"}}>
          {[["Followers",fmt(inf.followers),"#a78bfa"],["Avg Views",fmt(inf.avgViews),"#0ea5e9"],["Engagement",inf.engagement+"%","#10b981"],["Monthly Growth","+"+inf.growth+"%","#22c55e"],["Brand Collabs",inf.collab,"#f59e0b"],["Est. Value",fmtRupee(inf.campaignValue),"#ec4899"]].map(([l,v,c])=>(
            <div key={l} style={{textAlign:"center"}}>
              <div style={{fontSize:18,fontWeight:900,color:c,fontFamily:"'Outfit',sans-serif"}}>{v}</div>
              <div style={{fontSize:9,color:"#6b7280",fontFamily:"'JetBrains Mono',monospace"}}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div style={{display:"flex",gap:3,marginBottom:20,background:"#080810",borderRadius:11,padding:3,border:"1px solid rgba(255,255,255,0.06)",overflowX:"auto"}}>
        {["overview","analytics","audience","similar","contact"].map(t=>(
          <button key={t} onClick={()=>setTab(t)}
            style={{flex:1,padding:"9px 12px",background:tab===t?"#7c3aed":"transparent",color:tab===t?"#fff":"#6b7280",border:"none",borderRadius:8,cursor:"pointer",fontSize:12,fontWeight:tab===t?700:400,fontFamily:"'Outfit',sans-serif",whiteSpace:"nowrap",textTransform:"capitalize",transition:"all 0.2s"}}>
            {t}
          </button>
        ))}
      </div>

      {tab==="overview"&&(
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:18}}>
          <div style={{background:"#0f0f1a",border:"1px solid rgba(255,255,255,0.08)",borderRadius:16,padding:22}}>
            <h3 style={{fontFamily:"'Outfit',sans-serif",color:"#f1f1f1",marginBottom:16,fontSize:14}}>📈 Follower Growth (6 months)</h3>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={inf.monthly}>
                <defs><linearGradient id="fg" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#7c3aed" stopOpacity={0.3}/><stop offset="95%" stopColor="#7c3aed" stopOpacity={0}/></linearGradient></defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)"/>
                <XAxis dataKey="m" tick={{fill:"#6b7280",fontSize:11}} axisLine={false} tickLine={false}/>
                <YAxis tick={{fill:"#6b7280",fontSize:10}} axisLine={false} tickLine={false} tickFormatter={v=>fmt(v)}/>
                <Tooltip contentStyle={{background:"#13131f",border:"1px solid rgba(255,255,255,0.1)",borderRadius:8,fontSize:11}} formatter={v=>[fmt(v),"Followers"]}/>
                <Area type="monotone" dataKey="f" stroke="#7c3aed" fill="url(#fg)" strokeWidth={2}/>
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div style={{background:"#0f0f1a",border:"1px solid rgba(255,255,255,0.08)",borderRadius:16,padding:22}}>
            <h3 style={{fontFamily:"'Outfit',sans-serif",color:"#f1f1f1",marginBottom:16,fontSize:14}}>🎯 Performance Radar</h3>
            <ResponsiveContainer width="100%" height={200}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="rgba(255,255,255,0.06)"/>
                <PolarAngleAxis dataKey="s" tick={{fill:"#6b7280",fontSize:10}}/>
                <Radar dataKey="A" stroke="#7c3aed" fill="#7c3aed" fillOpacity={0.22} strokeWidth={2}/>
              </RadarChart>
            </ResponsiveContainer>
          </div>

          <div style={{background:"linear-gradient(135deg,#0f0f1a,#131320)",border:"1px solid rgba(124,58,237,0.15)",borderRadius:16,padding:22}}>
            <div style={{display:"flex",gap:8,alignItems:"center",marginBottom:14}}>
              <span style={{fontSize:18}}>🤖</span>
              <h3 style={{fontFamily:"'Outfit',sans-serif",color:"#f1f1f1",fontSize:14,margin:0}}>AI Brand Match Analysis</h3>
            </div>
            <p style={{color:"#9ca3af",fontSize:13,lineHeight:1.85}}>
              <strong style={{color:"#a78bfa"}}>{inf.name}</strong> is a <strong style={{color:"#0ea5e9"}}>{inf.level} {inf.categories[0]}</strong> creator with {inf.authenticity}% audience authenticity and {inf.engagement}% engagement — {inf.engagement>9?"exceptional":"above average"} for their follower tier. {inf.growth>20?"Currently in an explosive growth phase, ideal time to lock a deal.":"Showing consistent, stable growth ideal for long-term brand partnerships."}
            </p>
            <div style={{marginTop:14,padding:"11px 14px",background:"rgba(16,185,129,0.08)",border:"1px solid rgba(16,185,129,0.18)",borderRadius:9}}>
              <div style={{fontSize:11,color:"#10b981",fontFamily:"'JetBrains Mono',monospace",fontWeight:700}}>BRAND MATCH: {inf.score>=90?"EXCELLENT ⭐⭐⭐":inf.score>=80?"VERY GOOD ⭐⭐":"GOOD ⭐"}</div>
              <div style={{fontSize:12,color:"#9ca3af",marginTop:5}}>Est. campaign value: <strong style={{color:"#f59e0b"}}>{fmtRupee(inf.campaignValue)}</strong> per reel</div>
              <div style={{fontSize:12,color:"#9ca3af",marginTop:3}}>Best for: {inf.categories.slice(0,3).join(" · ")} campaigns</div>
            </div>
          </div>

          <div style={{background:"#0f0f1a",border:"1px solid rgba(255,255,255,0.08)",borderRadius:16,padding:22}}>
            <h3 style={{fontFamily:"'Outfit',sans-serif",color:"#f1f1f1",marginBottom:16,fontSize:14}}>📊 Performance Metrics</h3>
            <MiniBar label="Authenticity Score" val={inf.authenticity} max={100} color="#10b981"/>
            <MiniBar label="Engagement Rate" val={inf.engagement} max={15} color="#a78bfa"/>
            <MiniBar label="Consistency Score" val={inf.consistencyScore} max={100} color="#0ea5e9"/>
            <MiniBar label="Growth Velocity" val={inf.growth} max={40} color="#f59e0b"/>
            <MiniBar label="Brand Suitability" val={inf.score} max={100} color="#ec4899"/>
          </div>
        </div>
      )}

      {tab==="analytics"&&(
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:18}}>
          <div style={{background:"#0f0f1a",border:"1px solid rgba(255,255,255,0.08)",borderRadius:16,padding:22}}>
            <h3 style={{fontFamily:"'Outfit',sans-serif",color:"#f1f1f1",marginBottom:16,fontSize:14}}>👁️ Average Views Trend</h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={inf.monthly}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)"/>
                <XAxis dataKey="m" tick={{fill:"#6b7280",fontSize:11}} axisLine={false} tickLine={false}/>
                <YAxis tick={{fill:"#6b7280",fontSize:10}} axisLine={false} tickLine={false} tickFormatter={v=>fmt(v)}/>
                <Tooltip contentStyle={{background:"#13131f",border:"1px solid rgba(255,255,255,0.1)",borderRadius:8,fontSize:11}} formatter={v=>[fmt(v),"Views"]}/>
                <Bar dataKey="v" fill="#0ea5e9" radius={[4,4,0,0]}/>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div style={{background:"#0f0f1a",border:"1px solid rgba(255,255,255,0.08)",borderRadius:16,padding:22}}>
            <h3 style={{fontFamily:"'Outfit',sans-serif",color:"#f1f1f1",marginBottom:16,fontSize:14}}>📈 Engagement Trend</h3>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={inf.monthly}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)"/>
                <XAxis dataKey="m" tick={{fill:"#6b7280",fontSize:11}} axisLine={false} tickLine={false}/>
                <YAxis tick={{fill:"#6b7280",fontSize:10}} axisLine={false} tickLine={false} tickFormatter={v=>v+"%"}/>
                <Tooltip contentStyle={{background:"#13131f",border:"1px solid rgba(255,255,255,0.1)",borderRadius:8,fontSize:11}} formatter={v=>[v+"%","Engagement"]}/>
                <Line type="monotone" dataKey="eng" stroke="#10b981" strokeWidth={2} dot={false}/>
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div style={{background:"#0f0f1a",border:"1px solid rgba(255,255,255,0.08)",borderRadius:16,padding:22,gridColumn:"1/-1"}}>
            <h3 style={{fontFamily:"'Outfit',sans-serif",color:"#f1f1f1",marginBottom:18,fontSize:14}}>📊 Detailed Analytics</h3>
            <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:14}}>
              {[
                ["Monthly Reach",fmt(inf.reach),"#a78bfa","Estimated accounts reached"],
                ["Avg Likes",fmt(Math.round(inf.followers*inf.engagement/100*0.65)),"#0ea5e9","Per post average"],
                ["Avg Comments",fmt(Math.round(inf.followers*inf.engagement/100*0.07)),"#10b981","Per post average"],
                ["Est. Fake %",(100-inf.authenticity)+"%","#ef4444","Estimated inauthentic"],
                ["Post Frequency",inf.postFreq+"/wk","#f59e0b","Average posts per week"],
                ["Story Views",fmt(Math.round(inf.avgViews*0.38)),"#ec4899","Estimated per story"],
                ["Reel Views",fmt(inf.avgViews),"#8b5cf6","Avg reel performance"],
                ["Brand Collabs",inf.collab+" done","#14b8a6","Historical brand work"],
              ].map(([l,v,c,sub])=>(
                <div key={l} style={{background:"rgba(255,255,255,0.03)",borderRadius:11,padding:"14px",textAlign:"center"}}>
                  <div style={{fontSize:18,fontWeight:900,color:c,fontFamily:"'Outfit',sans-serif"}}>{v}</div>
                  <div style={{fontSize:11,color:"#f1f1f1",marginTop:4,fontFamily:"'Outfit',sans-serif",fontWeight:600}}>{l}</div>
                  <div style={{fontSize:10,color:"#6b7280",marginTop:2,fontFamily:"'JetBrains Mono',monospace"}}>{sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab==="audience"&&(
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:18}}>
          <div style={{background:"#0f0f1a",border:"1px solid rgba(255,255,255,0.08)",borderRadius:16,padding:22}}>
            <h3 style={{fontFamily:"'Outfit',sans-serif",color:"#f1f1f1",marginBottom:16,fontSize:14}}>👥 Age Distribution</h3>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" outerRadius={80} dataKey="value" label={({name,value})=>`${name}: ${value}%`} labelLine={false}>
                  {pieData.map((_,i)=><Cell key={i} fill={PIE_COLORS[i%4]}/>)}
                </Pie>
                <Tooltip contentStyle={{background:"#13131f",border:"1px solid rgba(255,255,255,0.1)",borderRadius:8,fontSize:11}}/>
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div style={{background:"#0f0f1a",border:"1px solid rgba(255,255,255,0.08)",borderRadius:16,padding:22}}>
            <h3 style={{fontFamily:"'Outfit',sans-serif",color:"#f1f1f1",marginBottom:16,fontSize:14}}>🌍 Audience Profile</h3>
            {[["Primary Location",inf.city+", India"],["Content Language",inf.language],["Creator Gender",inf.gender],["Authenticity",inf.authenticity+"%"],["Est. Fake Followers",(100-inf.authenticity)+"%"],["Peak Active Hours","7–9AM · 9–11PM IST"],["Top Device","Mobile (91%)"],["Posting Frequency",inf.postFreq+" posts/week"]].map(([l,v])=>(
              <div key={l} style={{display:"flex",justifyContent:"space-between",padding:"8px 0",borderBottom:"1px solid rgba(255,255,255,0.04)"}}>
                <span style={{color:"#6b7280",fontSize:12,fontFamily:"'JetBrains Mono',monospace"}}>{l}</span>
                <span style={{color:"#f1f1f1",fontSize:12,fontWeight:600,fontFamily:"'Outfit',sans-serif"}}>{v}</span>
              </div>
            ))}
          </div>

          <div style={{background:"#0f0f1a",border:"1px solid rgba(255,255,255,0.08)",borderRadius:16,padding:22,gridColumn:"1/-1"}}>
            <h3 style={{fontFamily:"'Outfit',sans-serif",color:"#f1f1f1",marginBottom:16,fontSize:14}}>🏷️ Top Hashtags & Interest Tags</h3>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
              <div>
                {inf.topHashtags.map((h,i)=>(
                  <div key={h} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"9px 12px",background:"rgba(255,255,255,0.03)",borderRadius:8,marginBottom:8}}>
                    <span style={{color:"#a78bfa",fontSize:12,fontFamily:"'JetBrains Mono',monospace"}}>{h}</span>
                    <div style={{height:4,width:90,background:"rgba(255,255,255,0.06)",borderRadius:2,overflow:"hidden"}}>
                      <div style={{height:"100%",width:[88,72,61][i]+"%",background:"#7c3aed",borderRadius:2}}/>
                    </div>
                  </div>
                ))}
              </div>
              <div style={{display:"flex",flexWrap:"wrap",gap:7,alignContent:"flex-start"}}>
                {inf.categories.map(c=><Tag key={c} label={c}/>)}
                <Tag label={inf.city} color="#0ea5e9"/>
                <Tag label={inf.language} color="#10b981"/>
                <Tag label={inf.level+" Creator"} color={levelC(inf.level)}/>
              </div>
            </div>
          </div>
        </div>
      )}

      {tab==="similar"&&(
        <div>
          <h3 style={{fontFamily:"'Outfit',sans-serif",color:"#f1f1f1",marginBottom:20,fontSize:16}}>🔄 Similar Creators — You Might Also Like</h3>
          {similar.length===0?<div style={{color:"#6b7280",textAlign:"center",padding:40}}>No similar creators found in database</div>:(
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))",gap:16}}>
              {similar.map(i=>(
                <InfluencerCard key={i.id} inf={i}
                  onSelect={inf2=>{window.scrollTo({top:0,behavior:"smooth"});setTimeout(()=>onNav("profile-reload"+inf2.id,inf2),50);}}
                  saved={savedList.some(s=>s.id===i.id)} onSave={inf2=>toast.show("Saved "+inf2.name,"success")}
                  compared={compareList.some(c=>c.id===i.id)} onCompare={inf2=>toast.show("Added "+inf2.name+" to compare","info")}/>
              ))}
            </div>
          )}
        </div>
      )}

      {tab==="contact"&&(
        <div style={{maxWidth:600,margin:"0 auto"}}>
          <div style={{background:"#0f0f1a",border:"1px solid rgba(255,255,255,0.08)",borderRadius:18,padding:28}}>
            {sent?(
              <div style={{textAlign:"center",padding:"40px 20px"}}>
                <div style={{fontSize:52,marginBottom:16}}>✅</div>
                <h3 style={{fontFamily:"'Outfit',sans-serif",color:"#f1f1f1",fontSize:20,marginBottom:8}}>Request Sent!</h3>
                <p style={{color:"#9ca3af",fontSize:14,lineHeight:1.7}}>Your collaboration request has been sent to <strong style={{color:"#a78bfa"}}>{inf.name}</strong>. They'll respond within 2–5 business days.</p>
                <button onClick={()=>setSent(false)} style={{marginTop:20,padding:"10px 24px",background:"transparent",border:"1px solid rgba(255,255,255,0.15)",borderRadius:10,color:"#9ca3af",cursor:"pointer",fontFamily:"'JetBrains Mono',monospace",fontSize:12}}>
                  Send Another →
                </button>
              </div>
            ):(
              <>
                <h3 style={{fontFamily:"'Outfit',sans-serif",color:"#f1f1f1",marginBottom:4,fontSize:18}}>Collaborate with {inf.name}</h3>
                <p style={{color:"#6b7280",fontSize:12,marginBottom:20,fontFamily:"'JetBrains Mono',monospace"}}>Send a brand collaboration request</p>

                {/* Social links */}
                <div style={{display:"flex",gap:9,marginBottom:22,flexWrap:"wrap"}}>
                  <a href={inf.ig} target="_blank" rel="noreferrer"
                    style={{display:"flex",alignItems:"center",gap:7,padding:"10px 16px",background:"linear-gradient(135deg,#7c3aed,#5b21b6)",color:"#fff",borderRadius:10,textDecoration:"none",fontSize:13,fontWeight:700,fontFamily:"'Outfit',sans-serif"}}>
                    📷 Open Instagram Profile
                  </a>
                  <button onClick={copyHandle}
                    style={{padding:"10px 16px",background:copied?"rgba(16,185,129,0.12)":"rgba(255,255,255,0.05)",border:`1px solid ${copied?"rgba(16,185,129,0.3)":"rgba(255,255,255,0.12)"}`,color:copied?"#10b981":"#9ca3af",borderRadius:10,cursor:"pointer",fontSize:13,fontFamily:"'JetBrains Mono',monospace",transition:"all 0.2s"}}>
                    {copied?"✓ Copied!":"📋 Copy @handle"}
                  </button>
                </div>

                <div style={{height:1,background:"rgba(255,255,255,0.06)",marginBottom:22}}/>

                <form onSubmit={handleContact} style={{display:"flex",flexDirection:"column",gap:14}}>
                  {[["Your Brand / Name","name","text","Nike India, Zepto, Mamaearth..."],["Business Email","email","email","collab@yourbrand.com"],["Campaign Type","campaign","text","Product review, Reel collab, Brand ambassador..."],["Budget Range","budget","text","₹50,000 – ₹2,00,000"]].map(([label,key,type,ph])=>(
                    <div key={key}>
                      <div style={{fontSize:10,color:"#6b7280",fontFamily:"'JetBrains Mono',monospace",marginBottom:7,letterSpacing:"0.07em"}}>{label.toUpperCase()}</div>
                      <input type={type} required={key==="name"||key==="email"} placeholder={ph} value={contactForm[key]} onChange={e=>setContactForm(p=>({...p,[key]:e.target.value}))}
                        style={{width:"100%",padding:"11px 14px",background:"#080810",border:"1px solid rgba(255,255,255,0.1)",borderRadius:9,color:"#f1f1f1",fontSize:13,outline:"none",boxSizing:"border-box",fontFamily:"'Outfit',sans-serif"}}/>
                    </div>
                  ))}
                  <div>
                    <div style={{fontSize:10,color:"#6b7280",fontFamily:"'JetBrains Mono',monospace",marginBottom:7,letterSpacing:"0.07em"}}>CAMPAIGN BRIEF</div>
                    <textarea rows={4} placeholder="Describe your campaign goals, product, expected deliverables and timeline..." value={contactForm.brief} onChange={e=>setContactForm(p=>({...p,brief:e.target.value}))}
                      style={{width:"100%",padding:"11px 14px",background:"#080810",border:"1px solid rgba(255,255,255,0.1)",borderRadius:9,color:"#f1f1f1",fontSize:13,outline:"none",resize:"vertical",boxSizing:"border-box",fontFamily:"'Outfit',sans-serif"}}/>
                  </div>
                  <button type="submit" disabled={sending}
                    style={{padding:"13px",background:sending?"rgba(124,58,237,0.5)":"linear-gradient(135deg,#7c3aed,#5b21b6)",color:"#fff",border:"none",borderRadius:11,cursor:sending?"not-allowed":"pointer",fontSize:14,fontWeight:700,fontFamily:"'Outfit',sans-serif",transition:"all 0.2s"}}>
                    {sending?"Sending...":"Send Collaboration Request →"}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── COMPARE PAGE ─────────────────────────────────────────────────────────────
function ComparePage({list,onNav,onRemove,toast}) {
  const [exported,setExported]=useState(false);

  const exportCSV=()=>{
    const rows=[["Name","Handle","Followers","AvgViews","Engagement","Score","Growth","Authenticity","City","Level","Collabs","EstValue"].join(","),
      ...list.map(i=>[i.name,i.handle,i.followers,i.avgViews,i.engagement,i.score,i.growth,i.authenticity,i.city,i.level,i.collab,i.campaignValue].join(","))].join("\n");
    const blob=new Blob([rows],{type:"text/csv"});
    const url=URL.createObjectURL(blob);
    const a=document.createElement("a");
    a.href=url;a.download="influencer-compare.csv";a.click();
    URL.revokeObjectURL(url);
    setExported(true);
    toast.show("CSV exported successfully!","success");
    setTimeout(()=>setExported(false),2000);
  };

  if(list.length===0) return (
    <div style={{textAlign:"center",padding:"100px 24px"}}>
      <div style={{fontSize:52,marginBottom:16}}>⚖️</div>
      <h2 style={{fontFamily:"'Outfit',sans-serif",color:"#9ca3af",marginBottom:12}}>Compare Creators</h2>
      <p style={{color:"#6b7280",marginBottom:24,fontSize:14}}>Add up to 4 creators using the + Cmp button on any card or profile</p>
      <button onClick={()=>onNav("discover")} style={{padding:"12px 28px",background:"linear-gradient(135deg,#7c3aed,#5b21b6)",color:"#fff",border:"none",borderRadius:12,cursor:"pointer",fontSize:14,fontWeight:700,fontFamily:"'Outfit',sans-serif"}}>Browse Creators →</button>
    </div>
  );

  const metrics=[["Followers","followers",v=>fmt(v)],["Avg Views","avgViews",v=>fmt(v)],["Engagement %","engagement",v=>v+"%"],["AI Score","score",v=>v],["Monthly Growth","growth",v=>"+"+v+"%"],["Authenticity","authenticity",v=>v+"%"],["Est. Value","campaignValue",v=>fmtRupee(v)],["Brand Collabs","collab",v=>v],["Level","level",v=>v],["City","city",v=>v],["Verified","verified",v=>v?"✓ Yes":"✗ No"]];
  const getBest=key=>{if(["level","city","verified"].includes(key)) return null; return list.reduce((b,c)=>(!b||+c[key]>+b[key])?c:b,null)?.id;};

  return (
    <div style={{padding:"28px 22px",maxWidth:1100,margin:"0 auto"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:24}}>
        <h2 style={{fontFamily:"'Outfit',sans-serif",color:"#f1f1f1",fontSize:22,margin:0}}>⚖️ Compare Creators ({list.length}/4)</h2>
        <div style={{display:"flex",gap:10}}>
          <button onClick={()=>onNav("discover")} style={{padding:"8px 18px",background:"transparent",border:"1px solid rgba(255,255,255,0.12)",color:"#9ca3af",borderRadius:9,cursor:"pointer",fontSize:12,fontFamily:"'JetBrains Mono',monospace"}}>+ Add More</button>
          <button onClick={exportCSV} style={{padding:"8px 18px",background:exported?"rgba(16,185,129,0.12)":"rgba(255,255,255,0.05)",border:`1px solid ${exported?"rgba(16,185,129,0.3)":"rgba(255,255,255,0.12)"}`,color:exported?"#10b981":"#9ca3af",borderRadius:9,cursor:"pointer",fontSize:12,fontFamily:"'JetBrains Mono',monospace",transition:"all 0.2s"}}>
            {exported?"✓ Exported":"📊 Export CSV"}
          </button>
        </div>
      </div>

      <div style={{overflowX:"auto"}}>
        <table style={{width:"100%",borderCollapse:"separate",borderSpacing:0}}>
          <thead>
            <tr>
              <td style={{padding:"14px 18px",fontSize:10,color:"#6b7280",fontFamily:"'JetBrains Mono',monospace",minWidth:130}}>METRIC</td>
              {list.map(inf=>(
                <th key={inf.id} style={{padding:"16px 18px",background:"#0f0f1a",border:"1px solid rgba(255,255,255,0.08)",borderRadius:12,textAlign:"center",minWidth:185}}>
                  <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:7}}>
                    <Av s={40} idx={inf.id} name={inf.name}/>
                    <div style={{fontFamily:"'Outfit',sans-serif",color:"#f1f1f1",fontSize:13,fontWeight:700}}>{inf.name}</div>
                    <a href={inf.ig} target="_blank" rel="noreferrer" style={{fontSize:10,color:"#7c3aed",fontFamily:"'JetBrains Mono',monospace",textDecoration:"none"}}>@{inf.handle}</a>
                    <button onClick={()=>{onRemove(inf.id);toast.show(inf.name+" removed from compare","info");}} style={{fontSize:10,color:"#ef4444",background:"rgba(239,68,68,0.08)",border:"1px solid rgba(239,68,68,0.2)",padding:"2px 10px",borderRadius:18,cursor:"pointer"}}>Remove</button>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {metrics.map(([label,key,fmt2])=>{
              const bestId=getBest(key);
              return (
                <tr key={key}>
                  <td style={{padding:"11px 18px",fontSize:11,color:"#6b7280",fontFamily:"'JetBrains Mono',monospace",borderBottom:"1px solid rgba(255,255,255,0.04)",whiteSpace:"nowrap"}}>{label}</td>
                  {list.map(inf=>(
                    <td key={inf.id} style={{padding:"11px 18px",textAlign:"center",borderBottom:"1px solid rgba(255,255,255,0.04)",background:bestId===inf.id?"rgba(16,185,129,0.05)":"transparent"}}>
                      <span style={{fontWeight:700,fontSize:13.5,color:bestId===inf.id?"#10b981":"#f1f1f1",fontFamily:"'Outfit',sans-serif"}}>{fmt2(inf[key])}</span>
                      {bestId===inf.id&&<div style={{fontSize:9,color:"#10b981",fontFamily:"'JetBrains Mono',monospace",marginTop:2}}>BEST</div>}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:18,marginTop:24}}>
        <div style={{background:"#0f0f1a",border:"1px solid rgba(255,255,255,0.08)",borderRadius:15,padding:22}}>
          <h3 style={{fontFamily:"'Outfit',sans-serif",color:"#f1f1f1",fontSize:14,marginBottom:18}}>📊 Engagement vs Growth</h3>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={list.map(i=>({name:i.name.split(" ")[0],eng:i.engagement,growth:i.growth}))}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)"/>
              <XAxis dataKey="name" tick={{fill:"#6b7280",fontSize:11}} axisLine={false} tickLine={false}/>
              <YAxis tick={{fill:"#6b7280",fontSize:10}} axisLine={false} tickLine={false}/>
              <Tooltip contentStyle={{background:"#13131f",border:"1px solid rgba(255,255,255,0.1)",borderRadius:8,fontSize:11}}/>
              <Bar dataKey="eng" fill="#7c3aed" name="Engagement %" radius={[4,4,0,0]}/>
              <Bar dataKey="growth" fill="#0ea5e9" name="Growth %" radius={[4,4,0,0]}/>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div style={{background:"#0f0f1a",border:"1px solid rgba(255,255,255,0.08)",borderRadius:15,padding:22}}>
          <h3 style={{fontFamily:"'Outfit',sans-serif",color:"#f1f1f1",fontSize:14,marginBottom:18}}>💰 Campaign Value Comparison</h3>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={list.map(i=>({name:i.name.split(" ")[0],value:Math.round(i.campaignValue/1000)}))}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)"/>
              <XAxis dataKey="name" tick={{fill:"#6b7280",fontSize:11}} axisLine={false} tickLine={false}/>
              <YAxis tick={{fill:"#6b7280",fontSize:10}} axisLine={false} tickLine={false} tickFormatter={v=>"₹"+v+"K"}/>
              <Tooltip contentStyle={{background:"#13131f",border:"1px solid rgba(255,255,255,0.1)",borderRadius:8,fontSize:11}} formatter={v=>["₹"+v+"K","Est. Value"]}/>
              <Bar dataKey="value" fill="#10b981" radius={[4,4,0,0]}/>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

// ─── MAP PAGE ─────────────────────────────────────────────────────────────────
function MapPage({onNav,setSelInf}) {
  const [active,setActive]=useState(null);
  const [filterCat,setFilterCat]=useState("All");

  const cityInfs=useMemo(()=>{
    if(!active) return [];
    return INFLUENCERS.filter(i=>i.city===active.city&&(filterCat==="All"||i.categories.includes(filterCat)));
  },[active,filterCat]);

  return (
    <div style={{padding:"28px 22px",maxWidth:1200,margin:"0 auto"}}>
      <h2 style={{fontFamily:"'Outfit',sans-serif",color:"#f1f1f1",fontSize:24,marginBottom:6}}>🌍 Geographic Intelligence</h2>
      <p style={{color:"#6b7280",fontSize:12,marginBottom:24,fontFamily:"'JetBrains Mono',monospace"}}>Click any city bubble to explore local creators · {INFLUENCERS.length} creators across India indexed</p>

      <div style={{display:"grid",gridTemplateColumns:"1fr 310px",gap:20}}>
        {/* Interactive Map */}
        <div style={{background:"#080810",border:"1px solid rgba(255,255,255,0.08)",borderRadius:20,padding:28,position:"relative"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
            <span style={{fontSize:12,color:"#6b7280",fontFamily:"'JetBrains Mono',monospace"}}>India · Creator Heatmap</span>
            <select value={filterCat} onChange={e=>setFilterCat(e.target.value)}
              style={{padding:"6px 12px",background:"#0f0f1a",border:"1px solid rgba(255,255,255,0.1)",borderRadius:8,color:"#9ca3af",fontSize:11,outline:"none",cursor:"pointer",fontFamily:"'JetBrains Mono',monospace"}}>
              <option>All</option>
              {["Comedy","Gaming","Finance","Fitness","Fashion","Tech","Music","Education","Cricket"].map(c=><option key={c}>{c}</option>)}
            </select>
          </div>
          <div style={{position:"relative",background:"radial-gradient(ellipse at 40% 50%,rgba(124,58,237,0.07),transparent 70%)",borderRadius:12}}>
            <svg viewBox="0 0 560 420" style={{width:"100%",height:"auto",display:"block"}}>
              {/* Simplified India outline */}
              <path d="M262,38 L328,46 L372,73 L382,113 L362,153 L378,193 L368,243 L340,293 L312,343 L282,376 L255,356 L235,306 L202,256 L192,206 L215,166 L195,126 L225,86 Z" fill="rgba(124,58,237,0.06)" stroke="rgba(255,255,255,0.08)" strokeWidth={1.5}/>

              {CITY_HEATMAP.map((loc,i)=>{
                const infCount=INFLUENCERS.filter(inf=>inf.city===loc.city&&(filterCat==="All"||inf.categories.includes(filterCat))).length;
                const r=Math.max(14,Math.min(38,loc.count/240));
                const isAct=active?.city===loc.city;
                const col=GRAD[i%8];
                return (
                  <g key={loc.city} onClick={()=>setActive(active?.city===loc.city?null:loc)} style={{cursor:"pointer"}}>
                    <circle cx={loc.x} cy={loc.y} r={r+6} fill={col} opacity={0.08}/>
                    <circle cx={loc.x} cy={loc.y} r={r} fill={isAct?col:col+"aa"} stroke={isAct?"#ffffff":col} strokeWidth={isAct?2:1} style={{transition:"all 0.2s"}}/>
                    {infCount>0&&<circle cx={loc.x+r-5} cy={loc.y-r+5} r={7} fill="#ef4444"/>}
                    {infCount>0&&<text x={loc.x+r-5} y={loc.y-r+9} textAnchor="middle" fill="#fff" fontSize={7} fontWeight="800" fontFamily="sans-serif">{infCount}</text>}
                    <text x={loc.x} y={loc.y+1} textAnchor="middle" dominantBaseline="middle" fill="#fff" fontSize={r>22?9:7} fontWeight="700" fontFamily="sans-serif">{loc.city.slice(0,4)}</text>
                    <text x={loc.x} y={loc.y+r+13} textAnchor="middle" fill="#9ca3af" fontSize={9} fontFamily="sans-serif">{loc.count.toLocaleString()}</text>
                  </g>
                );
              })}
            </svg>
          </div>
          <div style={{display:"flex",alignItems:"center",gap:16,marginTop:14,justifyContent:"center",fontSize:11,color:"#6b7280",fontFamily:"'JetBrains Mono',monospace"}}>
            <span style={{display:"flex",alignItems:"center",gap:5}}><span style={{width:8,height:8,borderRadius:"50%",background:"#ef4444",display:"inline-block"}}/> Creators indexed</span>
            <span>Click bubble to explore</span>
          </div>
        </div>

        {/* Side panel */}
        <div style={{display:"flex",flexDirection:"column",gap:12}}>
          {active&&(
            <div style={{background:"#0f0f1a",border:"1px solid rgba(124,58,237,0.25)",borderRadius:15,padding:18,marginBottom:4}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
                <h3 style={{fontFamily:"'Outfit',sans-serif",color:"#f1f1f1",fontSize:15,margin:0}}>📍 {active.city}</h3>
                <button onClick={()=>setActive(null)} style={{background:"transparent",border:"none",color:"#6b7280",cursor:"pointer",fontSize:18,lineHeight:1}}>×</button>
              </div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:9,marginBottom:14}}>
                {[["Creators",active.count.toLocaleString()],["State",active.state],["In DB",INFLUENCERS.filter(i=>i.city===active.city).length],["Niche Filter",filterCat]].map(([l,v])=>(
                  <div key={l} style={{background:"rgba(255,255,255,0.04)",borderRadius:8,padding:"9px",textAlign:"center"}}>
                    <div style={{fontSize:13,fontWeight:800,color:"#a78bfa",fontFamily:"'Outfit',sans-serif"}}>{v}</div>
                    <div style={{fontSize:9,color:"#6b7280",fontFamily:"'JetBrains Mono',monospace"}}>{l}</div>
                  </div>
                ))}
              </div>
              {cityInfs.length>0?(
                <>
                  <div style={{fontSize:10,color:"#6b7280",fontFamily:"'JetBrains Mono',monospace",marginBottom:10}}>TOP CREATORS IN {active.city.toUpperCase()}</div>
                  {cityInfs.slice(0,4).map(inf=>(
                    <div key={inf.id} onClick={()=>{setSelInf(inf);onNav("profile");}}
                      style={{display:"flex",alignItems:"center",gap:10,padding:"9px 11px",background:"rgba(255,255,255,0.04)",borderRadius:9,cursor:"pointer",marginBottom:7,border:"1px solid rgba(255,255,255,0.05)",transition:"all 0.15s"}}
                      onMouseEnter={e=>{e.currentTarget.style.borderColor="rgba(124,58,237,0.3)";e.currentTarget.style.background="rgba(124,58,237,0.06)";}}
                      onMouseLeave={e=>{e.currentTarget.style.borderColor="rgba(255,255,255,0.05)";e.currentTarget.style.background="rgba(255,255,255,0.04)";}}>
                      <Av s={32} idx={inf.id} name={inf.name}/>
                      <div style={{flex:1}}>
                        <div style={{color:"#f1f1f1",fontSize:12,fontWeight:700,fontFamily:"'Outfit',sans-serif"}}>{inf.name}</div>
                        <div style={{color:"#6b7280",fontSize:10,fontFamily:"'JetBrains Mono',monospace"}}>{fmt(inf.followers)} · {inf.engagement}% eng</div>
                      </div>
                      <ScoreArc score={inf.score} size={30}/>
                    </div>
                  ))}
                </>
              ):<div style={{color:"#6b7280",fontSize:12,textAlign:"center",padding:"16px 0",fontFamily:"'JetBrains Mono',monospace"}}>No creators found for this filter</div>}
            </div>
          )}

          <div style={{fontSize:10,color:"#6b7280",fontFamily:"'JetBrains Mono',monospace",marginBottom:4,letterSpacing:"0.08em"}}>CITY LEADERBOARD</div>
          {CITY_HEATMAP.map((loc,i)=>(
            <div key={loc.city} onClick={()=>setActive(active?.city===loc.city?null:loc)}
              style={{background:active?.city===loc.city?"rgba(124,58,237,0.08)":"#0f0f1a",border:`1px solid ${active?.city===loc.city?"rgba(124,58,237,0.35)":"rgba(255,255,255,0.06)"}`,borderRadius:10,padding:"11px 14px",cursor:"pointer",transition:"all 0.18s",display:"flex",alignItems:"center",gap:12}}
              onMouseEnter={e=>{if(active?.city!==loc.city){e.currentTarget.style.borderColor="rgba(124,58,237,0.25)";e.currentTarget.style.background="#0f0f1a";}}}
              onMouseLeave={e=>{if(active?.city!==loc.city){e.currentTarget.style.borderColor="rgba(255,255,255,0.06)";e.currentTarget.style.background="#0f0f1a";}}}>
              <div style={{width:26,height:26,borderRadius:"50%",background:GRAD[i%8]+"20",display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:800,color:GRAD[i%8],fontFamily:"'Outfit',sans-serif",flexShrink:0}}>#{i+1}</div>
              <div style={{flex:1}}>
                <div style={{fontWeight:700,color:"#f1f1f1",fontSize:12.5,fontFamily:"'Outfit',sans-serif"}}>📍 {loc.city}</div>
                <div style={{fontSize:10,color:"#6b7280",fontFamily:"'JetBrains Mono',monospace"}}>{loc.state}</div>
              </div>
              <div style={{textAlign:"right"}}>
                <div style={{fontWeight:800,color:GRAD[i%8],fontSize:13,fontFamily:"'Outfit',sans-serif"}}>{loc.count.toLocaleString()}</div>
                <div style={{fontSize:9,color:"#6b7280",fontFamily:"'JetBrains Mono',monospace"}}>creators</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── DASHBOARD ────────────────────────────────────────────────────────────────
function DashboardPage({savedList,onNav,setSelInf,compareList,onCompare,toast}) {
  const [tab,setTab]=useState("overview");
  const [campaigns,setCampaigns]=useState([
    {id:1,name:"Diwali Collection 2024",status:"Active",creators:8,reach:"4.2M",budget:"₹8.5L",progress:67},
    {id:2,name:"Summer Fitness Series",status:"Planning",creators:5,reach:"2.1M",budget:"₹3.2L",progress:30},
    {id:3,name:"Q4 Tech Launch",status:"Completed",creators:12,reach:"8.9M",budget:"₹15L",progress:100},
  ]);
  const [newCampaign,setNewCampaign]=useState(false);
  const [ncForm,setNcForm]=useState({name:"",budget:"",type:""});

  const top5=[...INFLUENCERS].sort((a,b)=>b.score-a.score).slice(0,5);

  const addCampaign=()=>{
    if(!ncForm.name){toast.show("Please enter a campaign name","error");return;}
    setCampaigns(p=>[...p,{id:Date.now(),name:ncForm.name,status:"Planning",creators:0,reach:"0",budget:ncForm.budget||"TBD",progress:0}]);
    setNcForm({name:"",budget:"",type:""});
    setNewCampaign(false);
    toast.show("Campaign '"+ncForm.name+"' created!","success");
  };

  const deleteCampaign=id=>{
    setCampaigns(p=>p.filter(c=>c.id!==id));
    toast.show("Campaign removed","info");
  };

  return (
    <div style={{display:"flex",minHeight:"100vh"}}>
      <aside style={{width:210,flexShrink:0,background:"#080810",borderRight:"1px solid rgba(255,255,255,0.05)",padding:22}}>
        <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:10,color:"#6b7280",marginBottom:16,letterSpacing:"0.1em"}}>BRAND DASHBOARD</div>
        {[["overview","📊","Overview"],["campaigns","🚀","Campaigns"],["saved","🔖","Saved Creators"],["reports","📈","Reports"],["outreach","📧","Outreach"]].map(([t,icon,label])=>(
          <button key={t} onClick={()=>setTab(t)}
            style={{display:"flex",alignItems:"center",gap:9,width:"100%",padding:"9px 11px",background:tab===t?"rgba(124,58,237,0.15)":"transparent",border:tab===t?"1px solid rgba(124,58,237,0.25)":"1px solid transparent",borderRadius:9,cursor:"pointer",color:tab===t?"#a78bfa":"#6b7280",fontSize:12.5,fontFamily:"'Outfit',sans-serif",marginBottom:3,textAlign:"left",transition:"all 0.18s"}}>
            {icon} {label}
          </button>
        ))}
      </aside>

      <div style={{flex:1,padding:28}}>
        {tab==="overview"&&(
          <>
            <h2 style={{fontFamily:"'Outfit',sans-serif",color:"#f1f1f1",fontSize:20,marginBottom:22}}>Good morning, Brand Team 👋</h2>
            <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:14,marginBottom:24}}>
              {[["Active Campaigns",campaigns.filter(c=>c.status==="Active").length,"🚀"],["Saved Creators",savedList.length,"🔖"],["In Compare",compareList.length+"/4","⚖️"],["Total Reach","42.8Cr","👥"]].map(([l,v,icon])=>(
                <div key={l} style={{background:"#0f0f1a",border:"1px solid rgba(255,255,255,0.08)",borderRadius:13,padding:"16px 18px"}}>
                  <div style={{fontSize:20,marginBottom:7}}>{icon}</div>
                  <div style={{fontSize:22,fontWeight:900,color:"#f1f1f1",fontFamily:"'Outfit',sans-serif"}}>{v}</div>
                  <div style={{fontSize:11,color:"#6b7280",fontFamily:"'JetBrains Mono',monospace"}}>{l}</div>
                </div>
              ))}
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:18}}>
              <div style={{background:"#0f0f1a",border:"1px solid rgba(255,255,255,0.08)",borderRadius:15,padding:22}}>
                <h3 style={{fontFamily:"'Outfit',sans-serif",color:"#f1f1f1",fontSize:14,marginBottom:16}}>🤖 AI Recommendations</h3>
                {top5.map(inf=>(
                  <div key={inf.id} onClick={()=>{setSelInf(inf);onNav("profile");}}
                    style={{display:"flex",alignItems:"center",gap:11,padding:"10px 0",borderBottom:"1px solid rgba(255,255,255,0.04)",cursor:"pointer"}}>
                    <Av s={34} idx={inf.id} name={inf.name}/>
                    <div style={{flex:1}}>
                      <div style={{color:"#f1f1f1",fontSize:12.5,fontWeight:700,fontFamily:"'Outfit',sans-serif"}}>{inf.name}</div>
                      <div style={{color:"#6b7280",fontSize:10,fontFamily:"'JetBrains Mono',monospace"}}>{fmt(inf.followers)} · {inf.engagement}% · {inf.categories[0]}</div>
                    </div>
                    <ScoreArc score={inf.score} size={32}/>
                  </div>
                ))}
              </div>
              <div style={{background:"#0f0f1a",border:"1px solid rgba(255,255,255,0.08)",borderRadius:15,padding:22}}>
                <h3 style={{fontFamily:"'Outfit',sans-serif",color:"#f1f1f1",fontSize:14,marginBottom:16}}>📊 Category Breakdown</h3>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={[["Gaming",4],["Comedy",5],["Finance",4],["Fitness",3],["Fashion",3],["Tech",3],["Music",3],["Education",2]].map(([n,c])=>({name:n,count:c}))}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)"/>
                    <XAxis dataKey="name" tick={{fill:"#6b7280",fontSize:10}} axisLine={false} tickLine={false}/>
                    <YAxis tick={{fill:"#6b7280",fontSize:10}} axisLine={false} tickLine={false}/>
                    <Tooltip contentStyle={{background:"#13131f",border:"1px solid rgba(255,255,255,0.1)",borderRadius:8,fontSize:11}}/>
                    <Bar dataKey="count" fill="#7c3aed" radius={[4,4,0,0]}/>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </>
        )}

        {tab==="campaigns"&&(
          <>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:22}}>
              <h2 style={{fontFamily:"'Outfit',sans-serif",color:"#f1f1f1",fontSize:20,margin:0}}>🚀 Campaigns</h2>
              <button onClick={()=>setNewCampaign(p=>!p)} style={{padding:"9px 20px",background:"linear-gradient(135deg,#7c3aed,#5b21b6)",color:"#fff",border:"none",borderRadius:10,cursor:"pointer",fontSize:13,fontWeight:700,fontFamily:"'Outfit',sans-serif"}}>+ New Campaign</button>
            </div>

            {newCampaign&&(
              <div style={{background:"#0f0f1a",border:"1px solid rgba(124,58,237,0.25)",borderRadius:14,padding:20,marginBottom:18}}>
                <h4 style={{fontFamily:"'Outfit',sans-serif",color:"#f1f1f1",marginBottom:14,fontSize:14}}>Create New Campaign</h4>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:12,marginBottom:12}}>
                  {[["Campaign Name","name","Diwali 2024"],["Budget","budget","₹5,00,000"],["Campaign Type","type","Product Review"]].map(([l,k,ph])=>(
                    <div key={k}>
                      <div style={{fontSize:10,color:"#6b7280",fontFamily:"'JetBrains Mono',monospace",marginBottom:6}}>{l.toUpperCase()}</div>
                      <input placeholder={ph} value={ncForm[k]} onChange={e=>setNcForm(p=>({...p,[k]:e.target.value}))}
                        style={{width:"100%",padding:"9px 12px",background:"#080810",border:"1px solid rgba(255,255,255,0.1)",borderRadius:8,color:"#f1f1f1",fontSize:13,outline:"none",boxSizing:"border-box",fontFamily:"'Outfit',sans-serif"}}/>
                    </div>
                  ))}
                </div>
                <div style={{display:"flex",gap:9}}>
                  <button onClick={addCampaign} style={{padding:"9px 22px",background:"linear-gradient(135deg,#7c3aed,#5b21b6)",color:"#fff",border:"none",borderRadius:9,cursor:"pointer",fontSize:13,fontWeight:700,fontFamily:"'Outfit',sans-serif"}}>Create</button>
                  <button onClick={()=>setNewCampaign(false)} style={{padding:"9px 18px",background:"transparent",border:"1px solid rgba(255,255,255,0.12)",borderRadius:9,color:"#6b7280",cursor:"pointer",fontSize:13,fontFamily:"'JetBrains Mono',monospace"}}>Cancel</button>
                </div>
              </div>
            )}

            {campaigns.map(c=>(
              <div key={c.id} style={{background:"#0f0f1a",border:"1px solid rgba(255,255,255,0.08)",borderRadius:14,padding:22,marginBottom:14}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:14}}>
                  <div>
                    <h3 style={{fontFamily:"'Outfit',sans-serif",color:"#f1f1f1",fontSize:15,margin:"0 0 6px"}}>{c.name}</h3>
                    <span style={{fontSize:11,padding:"2px 10px",borderRadius:18,fontFamily:"'JetBrains Mono',monospace",background:c.status==="Active"?"rgba(16,185,129,0.12)":c.status==="Planning"?"rgba(245,158,11,0.12)":"rgba(107,114,128,0.12)",color:c.status==="Active"?"#10b981":c.status==="Planning"?"#f59e0b":"#6b7280",border:`1px solid ${c.status==="Active"?"rgba(16,185,129,0.25)":c.status==="Planning"?"rgba(245,158,11,0.25)":"rgba(107,114,128,0.25)"}`}}>{c.status}</span>
                  </div>
                  <div style={{display:"flex",gap:8,alignItems:"center"}}>
                    <span style={{color:"#a78bfa",fontWeight:700,fontFamily:"'Outfit',sans-serif",fontSize:15}}>{c.budget}</span>
                    <button onClick={()=>deleteCampaign(c.id)} style={{padding:"4px 10px",background:"rgba(239,68,68,0.08)",border:"1px solid rgba(239,68,68,0.2)",color:"#ef4444",borderRadius:7,cursor:"pointer",fontSize:11}}>Delete</button>
                  </div>
                </div>
                <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:11,marginBottom:14}}>
                  {[["Creators",c.creators],["Est. Reach",c.reach],["Progress",c.progress+"%"]].map(([l,v])=>(
                    <div key={l} style={{textAlign:"center",background:"rgba(255,255,255,0.03)",borderRadius:8,padding:"10px"}}>
                      <div style={{fontWeight:800,color:"#f1f1f1",fontFamily:"'Outfit',sans-serif",fontSize:15}}>{v}</div>
                      <div style={{fontSize:10,color:"#6b7280",fontFamily:"'JetBrains Mono',monospace"}}>{l}</div>
                    </div>
                  ))}
                </div>
                <div style={{height:4,background:"rgba(255,255,255,0.06)",borderRadius:2,overflow:"hidden"}}>
                  <div style={{height:"100%",width:c.progress+"%",background:c.status==="Completed"?"#10b981":"linear-gradient(90deg,#7c3aed,#a78bfa)",borderRadius:2,transition:"width 0.8s"}}/>
                </div>
              </div>
            ))}
          </>
        )}

        {tab==="saved"&&(
          <>
            <h2 style={{fontFamily:"'Outfit',sans-serif",color:"#f1f1f1",fontSize:20,marginBottom:22}}>🔖 Saved Creators ({savedList.length})</h2>
            {savedList.length===0?(
              <div style={{textAlign:"center",padding:"60px 20px",color:"#6b7280"}}>
                <div style={{fontSize:44,marginBottom:14}}>🔖</div>
                <p style={{fontFamily:"'Outfit',sans-serif",color:"#9ca3af"}}>No saved creators yet. Bookmark creators from Discover.</p>
                <button onClick={()=>onNav("discover")} style={{marginTop:16,padding:"10px 22px",background:"linear-gradient(135deg,#7c3aed,#5b21b6)",color:"#fff",border:"none",borderRadius:10,cursor:"pointer",fontSize:13,fontWeight:700,fontFamily:"'Outfit',sans-serif"}}>Browse Creators →</button>
              </div>
            ):(
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))",gap:16}}>
                {savedList.map(inf=>(
                  <div key={inf.id} style={{background:"#0f0f1a",border:"1px solid rgba(255,255,255,0.08)",borderRadius:14,padding:18}}>
                    <div style={{display:"flex",alignItems:"center",gap:11,marginBottom:14}}>
                      <Av s={42} idx={inf.id} name={inf.name}/>
                      <div>
                        <div style={{color:"#f1f1f1",fontSize:13.5,fontWeight:700,fontFamily:"'Outfit',sans-serif"}}>{inf.name}</div>
                        <a href={inf.ig} target="_blank" rel="noreferrer" style={{color:"#7c3aed",fontSize:11,fontFamily:"'JetBrains Mono',monospace",textDecoration:"none"}}>@{inf.handle}</a>
                      </div>
                    </div>
                    <div style={{display:"flex",justifyContent:"space-between",marginBottom:14}}>
                      <span style={{fontSize:12,color:"#a78bfa"}}>{fmt(inf.followers)} followers</span>
                      <span style={{fontSize:12,color:"#10b981"}}>{inf.engagement}% eng</span>
                    </div>
                    <div style={{display:"flex",gap:8}}>
                      <button onClick={()=>{setSelInf(inf);onNav("profile");}} style={{flex:1,padding:"8px",background:"rgba(124,58,237,0.12)",border:"1px solid rgba(124,58,237,0.25)",borderRadius:8,color:"#a78bfa",cursor:"pointer",fontSize:12,fontFamily:"'JetBrains Mono',monospace"}}>View Profile →</button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {tab==="reports"&&(
          <div>
            <h2 style={{fontFamily:"'Outfit',sans-serif",color:"#f1f1f1",fontSize:20,marginBottom:22}}>📈 Platform Analytics</h2>
            <div style={{background:"#0f0f1a",border:"1px solid rgba(255,255,255,0.08)",borderRadius:15,padding:22,marginBottom:20}}>
              <h3 style={{fontFamily:"'Outfit',sans-serif",color:"#f1f1f1",fontSize:14,marginBottom:16}}>Engagement by Category</h3>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={[["Gaming","5.9"],["Comedy","5.6"],["Finance","8.9"],["Fitness","8.0"],["Fashion","9.1"],["Tech","11.8"],["Music","4.5"],["Education","7.1"]].map(([n,v])=>({name:n,eng:+v}))}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)"/>
                  <XAxis dataKey="name" tick={{fill:"#6b7280",fontSize:10}} axisLine={false} tickLine={false}/>
                  <YAxis tick={{fill:"#6b7280",fontSize:10}} axisLine={false} tickLine={false} tickFormatter={v=>v+"%"}/>
                  <Tooltip contentStyle={{background:"#13131f",border:"1px solid rgba(255,255,255,0.1)",borderRadius:8,fontSize:11}} formatter={v=>[v+"%","Avg Engagement"]}/>
                  <Bar dataKey="eng" fill="#10b981" radius={[4,4,0,0]}/>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div style={{display:"flex",gap:12}}>
              {[["Export PDF","📄"],["Export CSV","📊"],["Share Report","🔗"]].map(([l,icon])=>(
                <button key={l} onClick={()=>toast.show(l+" — coming in production build","info")}
                  style={{padding:"11px 22px",background:"#0f0f1a",border:"1px solid rgba(255,255,255,0.12)",borderRadius:10,color:"#9ca3af",cursor:"pointer",fontSize:13,fontFamily:"'JetBrains Mono',monospace",transition:"all 0.2s"}}
                  onMouseEnter={e=>{e.currentTarget.style.borderColor="rgba(124,58,237,0.35)";e.currentTarget.style.color="#a78bfa";}}
                  onMouseLeave={e=>{e.currentTarget.style.borderColor="rgba(255,255,255,0.12)";e.currentTarget.style.color="#9ca3af";}}>
                  {icon} {l}
                </button>
              ))}
            </div>
          </div>
        )}

        {tab==="outreach"&&(
          <div>
            <h2 style={{fontFamily:"'Outfit',sans-serif",color:"#f1f1f1",fontSize:20,marginBottom:22}}>📧 Outreach Tracker</h2>
            {[
              {name:"Ranveer Allahbadia",status:"Replied",date:"2 days ago",note:"Interested in Q4 collab — awaiting brief"},
              {name:"Ankur Warikoo",status:"Sent",date:"5 days ago",note:"Initial outreach sent, waiting for response"},
              {name:"Komal Pandey",status:"Negotiating",date:"1 week ago",note:"Discussing rates for Diwali campaign"},
              {name:"Sharan Hegde",status:"Declined",date:"2 weeks ago",note:"Not available until March 2025"},
            ].map(o=>(
              <div key={o.name} style={{background:"#0f0f1a",border:"1px solid rgba(255,255,255,0.08)",borderRadius:12,padding:"15px 18px",marginBottom:11,display:"flex",alignItems:"center",gap:14}}>
                <Av s={38} idx={INFLUENCERS.findIndex(i=>i.name.includes(o.name.split(" ")[0]))||0} name={o.name}/>
                <div style={{flex:1}}>
                  <div style={{color:"#f1f1f1",fontSize:13.5,fontWeight:700,fontFamily:"'Outfit',sans-serif"}}>{o.name}</div>
                  <div style={{color:"#6b7280",fontSize:12,fontFamily:"'JetBrains Mono',monospace"}}>{o.note}</div>
                </div>
                <div style={{textAlign:"right"}}>
                  <span style={{fontSize:11,padding:"3px 10px",borderRadius:18,fontFamily:"'JetBrains Mono',monospace",background:o.status==="Replied"?"rgba(16,185,129,0.1)":o.status==="Negotiating"?"rgba(245,158,11,0.1)":o.status==="Sent"?"rgba(14,165,233,0.1)":"rgba(239,68,68,0.1)",color:o.status==="Replied"?"#10b981":o.status==="Negotiating"?"#f59e0b":o.status==="Sent"?"#0ea5e9":"#ef4444"}}>{o.status}</span>
                  <div style={{fontSize:10,color:"#6b7280",marginTop:4,fontFamily:"'JetBrains Mono',monospace"}}>{o.date}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── PRICING PAGE ─────────────────────────────────────────────────────────────
function PricingPage({toast}) {
  const [billing,setBilling]=useState("monthly");
  const plans=[
    {name:"Starter",price:{monthly:0,yearly:0},desc:"Perfect for individuals",features:["50 creator searches/month","Basic filters","5 saved creators","Email support"],color:"#6b7280",cta:"Get Started Free"},
    {name:"Pro",price:{monthly:2999,yearly:24999},desc:"For growing marketing teams",features:["Unlimited searches","Advanced AI filters","Unlimited saved lists","Compare tool","CSV export","Priority support","AI brand match scoring","Campaign tracker"],color:"#7c3aed",cta:"Start Free Trial",popular:true},
    {name:"Enterprise",price:{monthly:9999,yearly:84999},desc:"For agencies & large brands",features:["Everything in Pro","Custom API access","Team collaboration (10 seats)","Dedicated account manager","Custom analytics reports","White-label option","SLA guarantee","Priority onboarding"],color:"#f59e0b",cta:"Contact Sales"},
  ];
  return (
    <div style={{padding:"60px 24px",maxWidth:1000,margin:"0 auto",textAlign:"center"}}>
      <h2 style={{fontSize:34,fontWeight:900,color:"#f1f1f1",fontFamily:"'Outfit',sans-serif",marginBottom:10}}>Simple, Transparent Pricing</h2>
      <p style={{color:"#9ca3af",fontSize:15,marginBottom:30}}>Start free. Scale as your campaigns grow.</p>
      <div style={{display:"flex",background:"#0f0f1a",borderRadius:40,padding:3,width:"fit-content",margin:"0 auto 44px",border:"1px solid rgba(255,255,255,0.08)"}}>
        {["monthly","yearly"].map(b=>(
          <button key={b} onClick={()=>setBilling(b)} style={{padding:"9px 26px",borderRadius:36,background:billing===b?"#7c3aed":"transparent",color:billing===b?"#fff":"#6b7280",border:"none",cursor:"pointer",fontSize:13,fontWeight:billing===b?700:400,fontFamily:"'Outfit',sans-serif",textTransform:"capitalize",transition:"all 0.2s"}}>
            {b}{b==="yearly"&&<span style={{fontSize:11,color:billing==="yearly"?"#10b981":"#10b981",marginLeft:5}}>−30%</span>}
          </button>
        ))}
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:18}}>
        {plans.map(p=>(
          <div key={p.name} style={{background:"#0f0f1a",border:`${p.popular?"1.5px solid rgba(124,58,237,0.4)":"1px solid rgba(255,255,255,0.08)"}`,borderRadius:18,padding:26,position:"relative",transform:p.popular?"scale(1.02)":"scale(1)",transition:"transform 0.2s"}}>
            {p.popular&&<div style={{position:"absolute",top:-13,left:"50%",transform:"translateX(-50%)",background:"linear-gradient(135deg,#7c3aed,#5b21b6)",color:"#fff",fontSize:11,fontWeight:700,padding:"3px 14px",borderRadius:18,fontFamily:"'JetBrains Mono',monospace",whiteSpace:"nowrap"}}>MOST POPULAR</div>}
            <h3 style={{fontFamily:"'Outfit',sans-serif",color:"#f1f1f1",fontSize:18,marginBottom:4}}>{p.name}</h3>
            <p style={{color:"#6b7280",fontSize:11,fontFamily:"'JetBrains Mono',monospace",marginBottom:14}}>{p.desc}</p>
            <div style={{fontSize:32,fontWeight:900,color:p.color,fontFamily:"'Outfit',sans-serif",marginBottom:3}}>{p.price[billing]===0?"Free":"₹"+p.price[billing].toLocaleString()}</div>
            <div style={{fontSize:11,color:"#6b7280",marginBottom:22,fontFamily:"'JetBrains Mono',monospace"}}>{billing==="monthly"?"per month":"per year, billed annually"}</div>
            <div style={{display:"flex",flexDirection:"column",gap:8,marginBottom:24,textAlign:"left"}}>
              {p.features.map(f=><div key={f} style={{display:"flex",alignItems:"flex-start",gap:7,fontSize:12.5,color:"#9ca3af",fontFamily:"'Outfit',sans-serif"}}><span style={{color:"#10b981",flexShrink:0,marginTop:1}}>✓</span>{f}</div>)}
            </div>
            <button onClick={()=>toast.show(p.cta+" — redirecting to onboarding","info")}
              style={{width:"100%",padding:"12px",background:p.popular?"linear-gradient(135deg,#7c3aed,#5b21b6)":"transparent",color:p.popular?"#fff":p.color,border:`1px solid ${p.color}40`,borderRadius:11,cursor:"pointer",fontSize:13.5,fontWeight:700,fontFamily:"'Outfit',sans-serif",transition:"all 0.2s"}}
              onMouseEnter={e=>{if(!p.popular){e.currentTarget.style.background=p.color+"15";}}}
              onMouseLeave={e=>{if(!p.popular){e.currentTarget.style.background="transparent";}}}>
              {p.cta}
            </button>
          </div>
        ))}
      </div>

      <div style={{marginTop:52,display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:20}}>
        {[["🔒","Security First","SOC2 compliant, end-to-end encrypted, no data selling"],["⚡","Lightning Fast","Sub-100ms search across 40+ verified creators"],["🤖","AI-Powered","GPT-based brand match scoring and smart recommendations"]].map(([icon,title,desc])=>(
          <div key={title} style={{background:"#0f0f1a",border:"1px solid rgba(255,255,255,0.08)",borderRadius:14,padding:"22px 18px",textAlign:"center"}}>
            <div style={{fontSize:28,marginBottom:10}}>{icon}</div>
            <div style={{fontFamily:"'Outfit',sans-serif",color:"#f1f1f1",fontWeight:700,marginBottom:8}}>{title}</div>
            <div style={{color:"#6b7280",fontSize:12,lineHeight:1.7}}>{desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── NAVBAR ───────────────────────────────────────────────────────────────────
function Navbar({page,onNav,cmpCount,savedCount}) {
  const [menuOpen,setMenuOpen]=useState(false);
  return (
    <nav style={{position:"sticky",top:0,zIndex:200,background:"rgba(8,8,16,0.97)",backdropFilter:"blur(24px)",borderBottom:"1px solid rgba(255,255,255,0.06)",height:64,display:"flex",alignItems:"center",padding:"0 22px",gap:0}}>
      {/* Logo */}
      <div onClick={()=>onNav("home")} style={{display:"flex",alignItems:"center",gap:8,cursor:"pointer",marginRight:28,flexShrink:0,userSelect:"none"}}>
        <div style={{width:30,height:30,background:"linear-gradient(135deg,#7c3aed,#0ea5e9)",borderRadius:8,display:"flex",alignItems:"center",justifyContent:"center",fontSize:16,boxShadow:"0 0 20px rgba(124,58,237,0.3)"}}>📍</div>
        <span style={{fontFamily:"'Outfit',sans-serif",fontWeight:900,fontSize:16,color:"#f1f1f1"}}>InfluencerMap</span>
        <span style={{fontFamily:"'JetBrains Mono',monospace",fontSize:10,color:"#a78bfa",background:"rgba(124,58,237,0.12)",padding:"1px 6px",borderRadius:5,border:"1px solid rgba(124,58,237,0.25)"}}>AI</span>
      </div>

      {/* Nav */}
      <div style={{display:"flex",gap:2,flex:1,overflowX:"auto"}}>
        {[["home","Home"],["discover","Discover"],["map","Map 🗺️"],["dashboard","Dashboard"],["pricing","Pricing"]].map(([id,label])=>(
          <button key={id} onClick={()=>onNav(id)}
            style={{padding:"7px 13px",background:page===id?"rgba(124,58,237,0.15)":"transparent",border:page===id?"1px solid rgba(124,58,237,0.25)":"1px solid transparent",borderRadius:8,color:page===id?"#a78bfa":"#6b7280",cursor:"pointer",fontSize:13,fontFamily:"'Outfit',sans-serif",fontWeight:page===id?600:400,transition:"all 0.18s",whiteSpace:"nowrap"}}
            onMouseEnter={e=>{if(page!==id){e.currentTarget.style.color="#9ca3af";e.currentTarget.style.background="rgba(255,255,255,0.04)";}}}
            onMouseLeave={e=>{if(page!==id){e.currentTarget.style.color="#6b7280";e.currentTarget.style.background="transparent";}}}>
            {label}
          </button>
        ))}
      </div>

      {/* Right actions */}
      <div style={{display:"flex",alignItems:"center",gap:9,flexShrink:0}}>
        {savedCount>0&&(
          <button onClick={()=>onNav("dashboard")}
            style={{padding:"7px 13px",background:"rgba(245,158,11,0.08)",border:"1px solid rgba(245,158,11,0.22)",borderRadius:8,color:"#f59e0b",cursor:"pointer",fontSize:12,fontFamily:"'JetBrains Mono',monospace"}}>
            🔖 {savedCount}
          </button>
        )}
        {cmpCount>0&&(
          <button onClick={()=>onNav("compare")}
            style={{padding:"7px 13px",background:"rgba(124,58,237,0.08)",border:"1px solid rgba(124,58,237,0.22)",borderRadius:8,color:"#a78bfa",cursor:"pointer",fontSize:12,fontFamily:"'JetBrains Mono',monospace"}}>
            ⚖️ Compare ({cmpCount})
          </button>
        )}
        <button onClick={()=>window.alert("Sign In — connect to your auth provider")}
          style={{padding:"7px 15px",background:"transparent",border:"1px solid rgba(255,255,255,0.12)",borderRadius:8,color:"#9ca3af",cursor:"pointer",fontSize:13,fontFamily:"'Outfit',sans-serif",transition:"all 0.18s"}}
          onMouseEnter={e=>{e.currentTarget.style.borderColor="rgba(124,58,237,0.35)";e.currentTarget.style.color="#a78bfa";}}
          onMouseLeave={e=>{e.currentTarget.style.borderColor="rgba(255,255,255,0.12)";e.currentTarget.style.color="#9ca3af";}}>
          Sign In
        </button>
        <button onClick={()=>onNav("pricing")}
          style={{padding:"7px 16px",background:"linear-gradient(135deg,#7c3aed,#5b21b6)",color:"#fff",border:"none",borderRadius:8,cursor:"pointer",fontSize:13,fontWeight:700,fontFamily:"'Outfit',sans-serif",boxShadow:"0 4px 15px rgba(124,58,237,0.3)",transition:"all 0.18s"}}
          onMouseEnter={e=>e.currentTarget.style.boxShadow="0 6px 20px rgba(124,58,237,0.45)"}
          onMouseLeave={e=>e.currentTarget.style.boxShadow="0 4px 15px rgba(124,58,237,0.3)"}>
          Get Started
        </button>
      </div>
    </nav>
  );
}

function Footer({onNav}) {
  return (
    <footer style={{background:"#080810",borderTop:"1px solid rgba(255,255,255,0.05)",padding:"44px 22px 22px"}}>
      <div style={{maxWidth:1200,margin:"0 auto"}}>
        <div style={{display:"grid",gridTemplateColumns:"2fr 1fr 1fr 1fr",gap:36,marginBottom:36}}>
          <div>
            <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:12}}>
              <div style={{width:26,height:26,background:"linear-gradient(135deg,#7c3aed,#0ea5e9)",borderRadius:6,display:"flex",alignItems:"center",justifyContent:"center",fontSize:14}}>📍</div>
              <span style={{fontFamily:"'Outfit',sans-serif",fontWeight:900,color:"#f1f1f1",fontSize:15}}>InfluencerMap AI</span>
            </div>
            <p style={{color:"#6b7280",fontSize:12,lineHeight:1.8,maxWidth:260,fontFamily:"'JetBrains Mono',monospace"}}>India's most comprehensive real creator intelligence platform. {INFLUENCERS.length} verified influencers across 35+ categories.</p>
            <div style={{marginTop:12,display:"flex",gap:8}}>
              <span style={{width:7,height:7,borderRadius:"50%",background:"#10b981",display:"inline-block",animation:"pulse 1.5s infinite",marginTop:3}}/>
              <span style={{fontSize:11,color:"#10b981",fontFamily:"'JetBrains Mono',monospace"}}>System operational · Data updated weekly</span>
            </div>
          </div>
          {[["Product",["Discover","Compare","Map","Dashboard","Pricing"]],["Company",["About","Blog","Careers","Press"]],["Legal",["Privacy","Terms","Cookies","Security"]]].map(([title,links])=>(
            <div key={title}>
              <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:10,color:"#6b7280",fontWeight:700,marginBottom:12,letterSpacing:"0.1em"}}>{title.toUpperCase()}</div>
              {links.map(l=>(
                <div key={l} onClick={()=>onNav("home")} style={{color:"#9ca3af",fontSize:12,marginBottom:8,cursor:"pointer",fontFamily:"'JetBrains Mono',monospace",transition:"color 0.15s"}}
                  onMouseEnter={e=>e.currentTarget.style.color="#a78bfa"}
                  onMouseLeave={e=>e.currentTarget.style.color="#9ca3af"}>
                  {l}
                </div>
              ))}
            </div>
          ))}
        </div>
        <div style={{borderTop:"1px solid rgba(255,255,255,0.05)",paddingTop:18,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <span style={{color:"#4b5563",fontSize:11,fontFamily:"'JetBrains Mono',monospace"}}>© 2024 InfluencerMap AI · All rights reserved</span>
          <span style={{color:"#4b5563",fontSize:11,fontFamily:"'JetBrains Mono',monospace"}}>Made with ❤️ in India · {INFLUENCERS.length} creators indexed</span>
        </div>
      </div>
    </footer>
  );
}

// ─── ROOT APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [page,setPage]=useState("home");
  const [selInf,setSelInf]=useState(null);
  const [compareList,setCompareList]=useState([]);
  const [savedList,setSavedList]=useState([]);
  const toast=useToast();

  const goTo=useCallback(p=>{
    setPage(p);
    window.scrollTo({top:0,behavior:"smooth"});
  },[]);

  const handleCompare=useCallback(inf=>{
    setCompareList(prev=>{
      if(prev.some(c=>c.id===inf.id)) return prev.filter(c=>c.id!==inf.id);
      if(prev.length>=4) return prev;
      return [...prev,inf];
    });
  },[]);

  const handleSave=useCallback(inf=>{
    setSavedList(prev=>prev.some(s=>s.id===inf.id)?prev.filter(s=>s.id!==inf.id):[...prev,inf]);
  },[]);

  // handle similar creator navigation
  const handleSelInf=useCallback(inf=>{
    setSelInf(inf);
    goTo("profile");
  },[goTo]);

  return (
    <div style={{minHeight:"100vh",background:"#080810",color:"#f1f1f1",fontFamily:"'Outfit',sans-serif"}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;700&display=swap');
        *{box-sizing:border-box;margin:0;padding:0}
        ::selection{background:rgba(124,58,237,0.3);color:#f1f1f1}
        ::-webkit-scrollbar{width:3px;height:3px}
        ::-webkit-scrollbar-track{background:#080810}
        ::-webkit-scrollbar-thumb{background:rgba(124,58,237,0.3);border-radius:3px}
        select option{background:#0a0a14;color:#f1f1f1}
        input::placeholder,textarea::placeholder{color:#374151}
        @keyframes pulse{0%,100%{opacity:1}50%{opacity:0.4}}
        @keyframes slideUp{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
        a{transition:opacity 0.15s}
        a:hover{opacity:0.85}
      `}</style>

      <Navbar page={page} onNav={goTo} cmpCount={compareList.length} savedCount={savedList.length}/>

      <main>
        {page==="home"&&<HomePage onNav={goTo} setSelInf={handleSelInf} savedList={savedList} onSave={handleSave} compareList={compareList} onCompare={handleCompare} toast={toast}/>}
        {page==="discover"&&<DiscoverPage onSelInf={handleSelInf} savedList={savedList} onSave={handleSave} compareList={compareList} onCompare={handleCompare} toast={toast}/>}
        {page==="profile"&&<ProfilePage inf={selInf} onNav={goTo} savedList={savedList} onSave={handleSave} compareList={compareList} onCompare={handleCompare} toast={toast}/>}
        {page==="compare"&&<ComparePage list={compareList} onNav={goTo} onRemove={id=>setCompareList(p=>p.filter(c=>c.id!==id))} toast={toast}/>}
        {page==="map"&&<MapPage onNav={goTo} setSelInf={handleSelInf}/>}
        {page==="dashboard"&&<DashboardPage savedList={savedList} onNav={goTo} setSelInf={handleSelInf} compareList={compareList} onCompare={handleCompare} toast={toast}/>}
        {page==="pricing"&&<PricingPage toast={toast}/>}
      </main>

      <Footer onNav={goTo}/>
      <ToastContainer toasts={toast.toasts}/>
    </div>
  );
}
