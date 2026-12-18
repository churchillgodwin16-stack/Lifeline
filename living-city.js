(()=>{
 const $=id=>document.getElementById(id), scene=$("cityScene"),feed=$("homeEvents"),map=$("map");
 if(!scene||!feed||!map)return;
 const cityData=[
  {name:"Haven City",level:1,tag:"THE ORIGIN CITY",kind:"origin",accent:"#82d9bd",districts:["Founders Quarter","Market Mile","Riverside Gardens","Old Town"],desc:"The great starting city: welcoming, energetic and full of new journeys.",leader:"Mira Sol",score:"1,499 LP",threshold:"10,000 LP to Verdant Rise"},
  {name:"Verdant Rise",level:2,tag:"GARDEN CITY",kind:"green",accent:"#a5e2a0",districts:["Canopy Gardens","Lakefront","Civic Market","Hill Residences"],desc:"A greener city of garden avenues, lakeside homes and lively public squares.",leader:"Kelechi North",score:"9,998 LP",threshold:"100,000 LP to Amber Quarter"},
  {name:"Amber Quarter",level:3,tag:"THE GOLDEN DISTRICT",kind:"amber",accent:"#e7bd78",districts:["Gold Arcade","Lantern Row","Amber Park","Foundry Square"],desc:"Warm stone architecture, grand arcades and busy trading streets define this city.",leader:"Nia West",score:"99,980 LP",threshold:"500,000 LP to Azure Heights"},
  {name:"Azure Heights",level:4,tag:"THE WATERFRONT CITY",kind:"blue",accent:"#83cde3",districts:["Marina Walk","Glass Harbour","Skyline Promenade","Blue Gardens"],desc:"A modern waterfront of glass towers, bridges, promenades and bright city nights.",leader:"Tariq Vale",score:"249,940 LP",threshold:"1,000,000 LP to Solstice"},
  {name:"Solstice",level:5,tag:"THE SUNLIT CAPITAL",kind:"sun",accent:"#f2d48f",districts:["Sun Court","Solar Boulevard","Crescent Gardens","Grand Exchange"],desc:"Monumental avenues, golden architecture and a celebrated civic centre.",leader:"Amara Lux",score:"999,800 LP",threshold:"5,000,000 LP to Sky Palace"},
  {name:"Sky Palace",level:6,tag:"THE SKY CITY",kind:"sky",accent:"#c6b6f3",districts:["Cloudline","Crown Heights","Aerial Gardens","Summit Plaza"],desc:"A prestigious high-altitude city with elevated parks, dramatic towers and panoramic views.",leader:"Dara Crown",score:"4,999,900 LP",threshold:"50,000,000 LP to Heaven"},
  {name:"Heaven",level:7,tag:"THE HIGHEST DESTINATION",kind:"heaven",accent:"#ffe7a5",districts:["Celestial Gate","Crown Gardens","Aurora Heights","Eternal Plaza"],desc:"The highest destination in Godhead, reached automatically when a member’s balance qualifies.",leader:"The first Crown awaits",score:"—",threshold:"The highest progression destination"}
 ];
 const palette={origin:["#193f49","#347c72","#c4a66e"],green:["#183d39","#3d8060","#a9d69b"],amber:["#4a3427","#9a6339","#f1c77e"],blue:["#163c51","#347f9b","#a5e3ef"],sun:["#56452d","#a87b42","#f5dc9b"],sky:["#302d57","#68639e","#d5c5ff"],heaven:["#51452f","#a98d55","#fff0b9"]};
 const cityForName=()=>(( $("citylabel")?.textContent||"Haven City").split(" · ")[0]||"Haven City");
 const current=()=>cityData.find(c=>c.name===cityForName())||cityData[0];
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 function buildingHTML(i,kind="home"){
  const heights=[44,68,54,82,37,61,73,48,88,56,40,76],widths=[48,57,42,62,50,54,45,58,52,43,61,48],roof=["flat","crown","slant","terrace","dome","flat"];
  const h=heights[i%heights.length],w=widths[(i*3)%widths.length];
  const c=current(),rank=c.level,havenBoost=c.kind==="origin"?1.09:1,scale=([.72,.78,.84,.91,1,1.12,1.26][rank-1]||1)*1.38*havenBoost*(c.kind==="heaven"?1.35:1.08);
  const varied=[.82,1.08,.94,1.18,.76,1.02,1.12,.88,1.24,.98,.8,1.06][i%12];
  const shape=c.kind==="origin"?["crown","terrace","dome","crown","slant","terrace"][i%6]:roof[(i+rank*2)%roof.length];
  const beacon=[3,8,10].includes(i%12)?" has-beacon":"";
  const windows=Array.from({length:24},(_,n)=>'<i style="--wi:'+n+';--wd:'+((n*7+i*3)%19)/10+'s"></i>').join("");
  return '<i class="real-building mansion-estate'+(c.kind==="origin"?" haven-signature":"")+(c.kind==="heaven"?" heaven-signature":"")+' roof-'+shape+beacon+'" style="--bh:'+Math.round(h*scale*varied)+'%;--bw:'+Math.round(w*(rank>=5?1.14:1.1))+'%;--bi:'+i+';--tower-scale:'+scale+'"><b class="mansion-crown"></b><b class="roofline"></b><b class="facade"></b><b class="side"></b><b class="windows">'+windows+'</b><b class="mansion-balconies"></b><b class="mansion-columns"></b><b class="mansion-entry"></b><b class="roof-beacon"></b></i>';
 }
 function makeHomeScene(){
  const c=current(),colors=palette[c.kind]||palette.origin;
  const cityLayouts={
   origin:[{x:7,y:13,w:25,h:24,n:"SILVER QUAYS",b:4},{x:38,y:8,w:24,h:27,n:"CROWN CENTRE",b:5},{x:69,y:14,w:23,h:23,n:"RIVERSIDE HOMES",b:4},{x:5,y:57,w:27,h:25,n:"OLD HAVEN",b:4},{x:38,y:57,w:24,h:26,n:"GRAND EXCHANGE",b:5},{x:69,y:56,w:25,h:26,n:"GARDEN WALK",b:4}],
   green:[{x:5,y:10,w:29,h:27,n:"CANOPY GARDENS",b:5},{x:39,y:7,w:23,h:29,n:"EMERALD CITADEL",b:4},{x:70,y:15,w:25,h:22,n:"LAKE HOMES",b:4},{x:8,y:57,w:25,h:25,n:"FERN MARKET",b:4},{x:38,y:54,w:28,h:29,n:"GREENHOUSE PLAZA",b:5},{x:70,y:58,w:23,h:23,n:"HILL TERRACES",b:4}],
   amber:[{x:4,y:15,w:28,h:22,n:"BRONZE BAZAAR",b:5},{x:38,y:5,w:26,h:31,n:"SUN GATE",b:5},{x:70,y:13,w:25,h:25,n:"CITADEL ROW",b:4},{x:5,y:58,w:25,h:25,n:"FOUNDRY LANE",b:4},{x:37,y:56,w:29,h:27,n:"GRAND ARCADE",b:5},{x:71,y:57,w:24,h:24,n:"COPPER COURT",b:4}],
   blue:[{x:3,y:18,w:27,h:21,n:"MARINA EDGE",b:5},{x:37,y:5,w:27,h:29,n:"AZURE SPIRE",b:5},{x:70,y:17,w:27,h:22,n:"HARBOUR GLASS",b:5},{x:5,y:60,w:26,h:23,n:"TIDAL WALK",b:4},{x:38,y:55,w:25,h:28,n:"LIGHTHOUSE PLAZA",b:4},{x:70,y:59,w:26,h:24,n:"SKYLINE PIER",b:5}],
   sun:[{x:7,y:8,w:24,h:28,n:"RUBY GARDENS",b:4},{x:37,y:4,w:27,h:32,n:"SOLAR PALACE",b:5},{x:70,y:10,w:23,h:27,n:"CRESCENT HOMES",b:4},{x:4,y:58,w:28,h:26,n:"ROSE MARKET",b:5},{x:38,y:58,w:25,h:25,n:"SUN COURT",b:4},{x:69,y:55,w:27,h:28,n:"CARNELIAN WALK",b:5}],
   sky:[{x:3,y:17,w:27,h:23,n:"CLOUDLINE",b:4},{x:37,y:3,w:27,h:32,n:"CROWN HEIGHTS",b:5},{x:70,y:15,w:27,h:24,n:"AERIAL ESTATES",b:5},{x:7,y:59,w:25,h:23,n:"MIST GARDENS",b:4},{x:39,y:54,w:24,h:28,n:"SUMMIT PLAZA",b:5},{x:70,y:59,w:24,h:24,n:"STAR TERRACES",b:4}],
   heaven:[{x:8,y:12,w:24,h:25,n:"CELESTIAL GATE",b:4},{x:37,y:3,w:28,h:32,n:"DIAMOND CROWN",b:5},{x:69,y:12,w:24,h:25,n:"AURORA SPIRES",b:4},{x:5,y:58,w:26,h:25,n:"CLOUD SANCTUARY",b:4},{x:37,y:55,w:28,h:29,n:"ETERNAL PLAZA",b:5},{x:70,y:58,w:25,h:25,n:"STARLIGHT COURT",b:4}]
  };
  const blocks=cityLayouts[c.kind]||cityLayouts.origin;
  const blocksHTML=blocks.map((b,i)=>'<div class="real-block block-'+i+'" style="left:'+b.x+'%;top:'+b.y+'%;width:'+b.w+'%;height:'+b.h+'%"><div class="block-green"></div><div class="block-buildings">'+Array.from({length:b.b+(c.kind==="heaven"?2:1)},(_,n)=>buildingHTML(i*4+n)).join("")+'</div><span class="block-label">'+b.n+'</span></div>').join("");
  const trees=Array.from({length:24},(_,i)=>'<i class="scene-tree" style="left:'+((i*37+9)%94)+'%;top:'+((i*23+11)%87)+'%;--tree:'+((i%3)+1)+'"></i>').join("");
  const lamps=Array.from({length:18},(_,i)=>'<i class="scene-lamp" style="left:'+((i*29+6)%95)+'%;top:'+((i*17+18)%85)+'%"></i>').join("");
  const cars=Array.from({length:14},(_,i)=>'<i class="scene-car car-'+(i%7)+'" style="top:'+([18,25,33,41,49,57,65,73,81,29,45,61,77,87][i])+'%;--car-speed:'+(13+(i%5)*3)+'s;animation-delay:-'+(i*1.7)+'s"></i>').join("");
  scene.innerHTML='<style id="godhead-city-architecture">#cityScene .real-building{filter:drop-shadow(0 5px 5px #06141aaa);transform-origin:bottom center} #cityScene .real-building .facade{background:linear-gradient(100deg,var(--facade-shadow,#244c50),var(--facade-main,#76a9a0) 48%,var(--facade-highlight,#c4e4d6) 52%,var(--facade-shadow,#244c50))!important;border:1px solid var(--facade-edge,#c5e8dc99);box-shadow:inset 0 0 14px #e9fff22b} #cityScene .real-building .side{background:linear-gradient(90deg,var(--facade-side,#173d45),var(--facade-shadow,#315e63))!important} #cityScene .real-building .windows{background:repeating-linear-gradient(90deg,transparent 0 12%,var(--window-glow,#f7e5ae) 12.5% 14%,transparent 14.5% 24%),repeating-linear-gradient(180deg,transparent 0 8%,#f8e9bdcc 8.5% 10%,transparent 10.5% 18%)!important;filter:drop-shadow(0 0 2px var(--window-glow,#f7e5ae));opacity:.92} #cityScene .real-building .roofline{background:linear-gradient(90deg,var(--facade-shadow,#244c50),var(--facade-highlight,#c4e4d6),var(--facade-shadow,#244c50));box-shadow:0 0 9px var(--roof-glow,#d8f5e8)} #cityScene .roof-beacon{position:absolute;z-index:5;left:50%;top:-11px;width:7px;height:7px;border-radius:50%;transform:translateX(-50%);background:var(--beacon-core,#fff1bd);box-shadow:0 0 0 4px var(--beacon-halo,#f8e3a544),0 0 18px 7px var(--beacon-glow,#f6d98b);opacity:0} #cityScene .has-beacon .roof-beacon{opacity:1;animation:godheadBeacon 2.8s ease-in-out infinite} #cityScene .has-beacon:nth-child(3n) .roof-beacon{animation-delay:-1.1s;transform:translateX(-50%) scale(1.35)} @keyframes godheadBeacon{0%,100%{filter:brightness(.9);box-shadow:0 0 0 3px var(--beacon-halo,#f8e3a544),0 0 15px 5px var(--beacon-glow,#f6d98b)}50%{filter:brightness(1.55);box-shadow:0 0 0 8px var(--beacon-halo,#f8e3a544),0 0 30px 12px var(--beacon-glow,#f6d98b)}} #cityScene .scene-lamp{background:var(--beacon-core,#fff1bd)!important;box-shadow:0 0 0 5px var(--beacon-halo,#f8e3a544),0 0 22px 8px var(--beacon-glow,#f6d98b)!important} #cityScene .city-landmark{border-color:var(--landmark-edge,#d8c58b)!important;box-shadow:0 8px 0 #172c2a,0 0 28px var(--beacon-glow,#f6d98b)!important} #cityScene[data-city-kind="origin"]{--facade-shadow:#234c55;--facade-main:#528a8a;--facade-highlight:#b6d9cc;--facade-side:#163a43;--facade-edge:#a8d7d088;--window-glow:#bce8d4;--roof-glow:#a7e5d2;--beacon-core:#d7fff0;--beacon-halo:#8ce5c955;--beacon-glow:#7be0c5;--landmark-edge:#9bdac2} #cityScene[data-city-kind="green"]{--facade-shadow:#1d493d;--facade-main:#4e8863;--facade-highlight:#c4e6ad;--facade-side:#163b32;--facade-edge:#b4df9a99;--window-glow:#d8efb5;--roof-glow:#a6e5a1;--beacon-core:#e5ffd0;--beacon-halo:#a8e59c55;--beacon-glow:#8cda83;--landmark-edge:#b3df9d} #cityScene[data-city-kind="amber"]{--facade-shadow:#4b3023;--facade-main:#96623d;--facade-highlight:#e7bd82;--facade-side:#38251e;--facade-edge:#e8c28d99;--window-glow:#ffe0a2;--roof-glow:#e8b96f;--beacon-core:#fff0c6;--beacon-halo:#f2bd7055;--beacon-glow:#eeb568;--landmark-edge:#e7bd82} #cityScene[data-city-kind="blue"]{--facade-shadow:#173c54;--facade-main:#397d9c;--facade-highlight:#bcebf2;--facade-side:#102f45;--facade-edge:#a8e5f099;--window-glow:#c8f6ff;--roof-glow:#8dd9ed;--beacon-core:#eaffff;--beacon-halo:#8fe5f255;--beacon-glow:#76d8f2;--landmark-edge:#9ee5f0} #cityScene[data-city-kind="sun"]{--facade-shadow:#574126;--facade-main:#a77b40;--facade-highlight:#ffe0a0;--facade-side:#3d2c1e;--facade-edge:#ffe0a0aa;--window-glow:#fff0bd;--roof-glow:#ffcf70;--beacon-core:#fff8d8;--beacon-halo:#ffcf7066;--beacon-glow:#ffc85b;--landmark-edge:#f5d28a} #cityScene[data-city-kind="sky"]{--facade-shadow:#39345e;--facade-main:#716ba5;--facade-highlight:#d9d0ff;--facade-side:#262747;--facade-edge:#d0c6ff99;--window-glow:#e3dcff;--roof-glow:#c4b6ff;--beacon-core:#fffaff;--beacon-halo:#c4b6ff55;--beacon-glow:#b7a8ff;--landmark-edge:#d0c6ff} #cityScene[data-city-kind="heaven"]{--facade-shadow:#70552a;--facade-main:#d3ad61;--facade-highlight:#fff8d9;--facade-side:#4b3922;--facade-edge:#fff0bd;--window-glow:#fffbe5;--roof-glow:#fff0a8;--beacon-core:#ffffff;--beacon-halo:#fff1a977;--beacon-glow:#ffe28a;--landmark-edge:#fff0b4} #cityScene[data-city-kind="heaven"] .real-building .windows{opacity:1;filter:drop-shadow(0 0 4px #fff2bd)} #cityScene[data-city-kind="heaven"] .has-beacon .roof-beacon{width:11px;height:11px;top:-15px;box-shadow:0 0 0 8px #fff1a966,0 0 34px 15px #ffe18a;animation-duration:2.1s} #cityScene[data-city-kind="heaven"] .city-landmark{background:linear-gradient(145deg,#f3d88f,#a77c3d 52%,#fff0bf)!important;box-shadow:0 9px 0 #64491f,0 0 42px #ffdc7c!important} @media(prefers-reduced-motion:reduce){#cityScene .roof-beacon{animation:none!important}} #cityScene .real-building .windows{position:absolute;inset:8% 13% 10%;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));grid-template-rows:repeat(6,minmax(0,1fr));gap:3px 4px;overflow:hidden;background:none!important;filter:none!important} #cityScene .real-building .windows i{display:block;min-width:0;min-height:0;border:1px solid #ffffff25;background:linear-gradient(135deg,#152c3caa,var(--window-glow,#f7e5ae) 48%,#ffffffaa 54%,#25465a);opacity:.2;box-shadow:inset 0 0 3px #fff8;animation:godheadWindow 5.4s steps(1,end) infinite;animation-delay:calc(var(--wd)*-1)} #cityScene .real-building .windows i:nth-child(3n){animation-duration:7.2s} #cityScene .real-building .windows i:nth-child(5n){animation-duration:4.1s} #cityScene .real-building .windows:after{content:"";position:absolute;inset:-40% -20%;pointer-events:none;background:linear-gradient(115deg,transparent 42%,#ffffff08 47%,#ffffffb8 50%,#ffffff16 53%,transparent 59%);transform:translateX(-130%);animation:godheadGlassSweep 8s ease-in-out infinite;animation-delay:calc(var(--bi)*-.31s)} @keyframes godheadWindow{0%,100%{opacity:.18;filter:brightness(.8)}18%{opacity:.98;filter:brightness(1.7) drop-shadow(0 0 4px var(--window-glow))}36%{opacity:.3}58%{opacity:.9;filter:brightness(1.4) drop-shadow(0 0 3px var(--window-glow))}72%{opacity:.15}} @keyframes godheadGlassSweep{0%,18%{transform:translateX(-130%);opacity:0}28%{opacity:.9}52%,100%{transform:translateX(130%);opacity:0}} #cityScene[data-city-kind="origin"]{--facade-shadow:#303c49;--facade-main:#8798a8;--facade-highlight:#edf5fa;--facade-side:#202d3a;--facade-edge:#d8e3ee;--window-glow:#e3f3ff;--roof-glow:#d9e9f6;--beacon-core:#ffffff;--beacon-halo:#cbd9e966;--beacon-glow:#dcecff;--landmark-edge:#cbd9e9} #cityScene[data-city-kind="green"]{--facade-shadow:#174a38;--facade-main:#39865b;--facade-highlight:#b5f0c0;--facade-side:#103629;--facade-edge:#a2e4b5;--window-glow:#d6ffd9;--roof-glow:#8fe6a3;--beacon-core:#f2fff1;--beacon-halo:#8cecae66;--beacon-glow:#74e99a;--landmark-edge:#9ce6b2} #cityScene[data-city-kind="amber"]{--facade-shadow:#54301f;--facade-main:#a66a37;--facade-highlight:#f0c18b;--facade-side:#3a2118;--facade-edge:#edc08a;--window-glow:#ffe4b6;--roof-glow:#d99a5c;--beacon-core:#fff1d6;--beacon-halo:#d9945b66;--beacon-glow:#e5a365;--landmark-edge:#e7b77e} #cityScene[data-city-kind="blue"]{--facade-shadow:#153c63;--facade-main:#4685c4;--facade-highlight:#e2f5ff;--facade-side:#102947;--facade-edge:#b8e7ff;--window-glow:#e1f8ff;--roof-glow:#a9e4ff;--beacon-core:#ffffff;--beacon-halo:#9bdfff77;--beacon-glow:#8bdcff;--landmark-edge:#a8e4ff} #cityScene[data-city-kind="sun"]{--facade-shadow:#5b1d32;--facade-main:#a43e55;--facade-highlight:#ffd2cf;--facade-side:#3d1528;--facade-edge:#f6b0b0;--window-glow:#ffe2d9;--roof-glow:#f28a9d;--beacon-core:#fff4e8;--beacon-halo:#ef829c77;--beacon-glow:#f27898;--landmark-edge:#f5a5aa} #cityScene[data-city-kind="sky"]{--facade-shadow:#44365e;--facade-main:#8570b8;--facade-highlight:#e9dcff;--facade-side:#2e2448;--facade-edge:#d6c4ff;--window-glow:#f0e5ff;--roof-glow:#c5aaff;--beacon-core:#ffffff;--beacon-halo:#c7aaff77;--beacon-glow:#bba0ff;--landmark-edge:#d2c0ff} #cityScene[data-city-kind="heaven"]{--facade-shadow:#70501d;--facade-main:#d4a83f;--facade-highlight:#fffbe5;--facade-side:#4d3617;--facade-edge:#fff1a6;--window-glow:#ffffff;--roof-glow:#fff2a6;--beacon-core:#ffffff;--beacon-halo:#fff0a999;--beacon-glow:#ffe16b;--landmark-edge:#fff0a3} #cityScene[data-city-kind="heaven"] .real-building .windows i{box-shadow:0 0 7px #fff5c9,inset 0 0 4px #fff} #cityScene[data-city-kind="heaven"] .real-building .windows:after{background:linear-gradient(115deg,transparent 38%,#fff8d466 46%,#ffffff 50%,#fff0b888 54%,transparent 62%);animation-duration:5.5s} @media(prefers-reduced-motion:reduce){#cityScene .real-building .windows i,#cityScene .real-building .windows:after{animation:none!important}} #cityScene[data-city-kind="origin"] .haven-signature .roofline{height:16px!important;filter:drop-shadow(0 0 5px #e7f7ff)} #cityScene[data-city-kind="origin"] .haven-signature.roof-crown .roofline{clip-path:polygon(0 100%,8% 22%,24% 22%,30% 0,42% 22%,58% 22%,66% 0,76% 22%,92% 22%,100% 100%)} #cityScene[data-city-kind="origin"] .haven-signature.roof-terrace .roofline{clip-path:polygon(0 100%,0 40%,24% 40%,24% 0,76% 0,76% 40%,100% 40%,100% 100%)} #cityScene[data-city-kind="origin"] .haven-signature.roof-dome .roofline{height:17px!important;border-radius:65% 65% 8% 8%;box-shadow:0 0 12px #dff5ff} #cityScene[data-city-kind="origin"] .haven-signature .windows i{animation-name:havenWindowGlow;animation-duration:6.2s;box-shadow:inset 0 0 4px #fff8,0 0 5px #c9efff66} #cityScene[data-city-kind="origin"] .haven-signature .windows i:nth-child(4n+1){--window-glow:#d8f5ff;animation-duration:4.6s} #cityScene[data-city-kind="origin"] .haven-signature .windows i:nth-child(4n+2){--window-glow:#b8f4df;animation-duration:7.1s} #cityScene[data-city-kind="origin"] .haven-signature .windows i:nth-child(7n){--window-glow:#ffe8b5;animation-duration:5.3s} @keyframes havenWindowGlow{0%,100%{opacity:.16;filter:brightness(.8)}22%{opacity:1;filter:brightness(1.8) drop-shadow(0 0 5px #c8f2ff)}43%{opacity:.24}67%{opacity:.95;filter:brightness(1.6) drop-shadow(0 0 4px #b8f4df)}82%{opacity:.12}} #cityScene[data-city-kind="origin"] .haven-signature.has-beacon .roof-beacon{animation-duration:3.7s} @media(prefers-reduced-motion:reduce){#cityScene[data-city-kind="origin"] .haven-signature .windows i{animation:none!important;opacity:.75}}#cityScene .mansion-estate{isolation:isolate;filter:drop-shadow(0 7px 7px #020c16bb) drop-shadow(0 0 5px var(--roof-glow,#d8f5e8))!important} #cityScene .mansion-estate .facade{z-index:1;background:linear-gradient(105deg,var(--facade-shadow),var(--facade-main) 28%,var(--facade-highlight) 48%,var(--facade-main) 62%,var(--facade-shadow))!important;box-shadow:inset 3px 0 7px #ffffff55,inset -4px 0 9px #0008,inset 0 0 18px #fff3!important} #cityScene .mansion-estate .side{z-index:2;position:absolute;right:-13%;top:4%;width:14%;height:96%;clip-path:polygon(0 0,100% 9%,100% 100%,0 100%);background:linear-gradient(90deg,var(--facade-side),var(--facade-shadow))!important;border-right:1px solid var(--facade-edge)} #cityScene .mansion-estate .windows{z-index:3;inset:12% 14% 15%!important;background:repeating-linear-gradient(90deg,transparent 0 16%,var(--window-glow) 17% 19%,transparent 20% 33%),repeating-linear-gradient(180deg,transparent 0 13%,#fff8 14% 16%,transparent 17% 31%)!important;filter:drop-shadow(0 0 4px var(--window-glow)) brightness(1.18)!important;opacity:1!important} #cityScene .mansion-crown{position:absolute;z-index:5;left:7%;top:-7%;width:86%;height:12%;border:1px solid var(--facade-edge);border-bottom:3px solid var(--roof-glow);border-radius:3px 3px 0 0;background:linear-gradient(180deg,var(--facade-highlight),var(--facade-main) 45%,var(--facade-shadow));box-shadow:0 0 12px var(--roof-glow),inset 0 2px 4px #fff9} #cityScene .mansion-crown:before{content:"";position:absolute;left:12%;right:12%;top:-5px;height:4px;background:var(--facade-highlight);border-radius:5px;box-shadow:0 0 8px var(--roof-glow)} #cityScene .mansion-balconies{position:absolute;z-index:4;left:7%;right:7%;top:32%;height:4%;border-top:2px solid var(--facade-highlight);border-bottom:1px solid var(--facade-edge);background:linear-gradient(180deg,#ffffff55,#07172266);box-shadow:0 2px 5px #0008,0 0 8px var(--roof-glow)} #cityScene .mansion-balconies:after{content:"";position:absolute;left:0;right:0;top:215%;height:100%;border-top:2px solid var(--facade-highlight);border-bottom:1px solid var(--facade-edge);background:linear-gradient(180deg,#ffffff44,#07172255);box-shadow:0 2px 5px #0008} #cityScene .mansion-columns{position:absolute;z-index:5;left:17%;right:17%;bottom:3%;height:25%;border-left:3px solid var(--facade-highlight);border-right:3px solid var(--facade-highlight);filter:drop-shadow(0 0 3px var(--roof-glow));opacity:.9} #cityScene .mansion-entry{position:absolute;z-index:6;left:37%;bottom:0;width:26%;height:15%;border:2px solid var(--facade-highlight);border-bottom:0;border-radius:50% 50% 0 0;background:linear-gradient(180deg,var(--window-glow),#081a28 75%);box-shadow:0 0 12px var(--beacon-glow)} #cityScene .mansion-estate .roofline{z-index:7;height:5px!important;top:-1px;box-shadow:0 0 12px var(--roof-glow),0 0 22px var(--beacon-glow)!important} #cityScene .mansion-estate .roof-beacon{z-index:8} #cityScene .real-block{filter:drop-shadow(0 0 10px #020a16aa)} #cityScene .city-landmark{filter:drop-shadow(0 0 12px var(--beacon-glow));background:linear-gradient(145deg,var(--facade-highlight),var(--facade-main) 52%,var(--facade-shadow))!important;border:1px solid var(--landmark-edge)!important} #cityScene .scene-lamp{filter:drop-shadow(0 0 7px var(--beacon-glow));opacity:1!important} #cityScene .city-road{filter:drop-shadow(0 0 4px #d6e9ff55)} #cityScene .city-road-lane{opacity:.85;filter:drop-shadow(0 0 3px #fff9)} #cityScene .scene-tree{filter:drop-shadow(0 0 4px #5cddaa66)} #cityScene[data-city-kind="heaven"] .mansion-crown{box-shadow:0 0 18px #fff0a8,0 0 28px #ffe28a} #cityScene[data-city-kind="heaven"] .mansion-entry{box-shadow:0 0 18px #ffe28a,0 0 30px #fff8d9} @media(prefers-reduced-motion:reduce){#cityScene .mansion-estate *{animation:none!important}}#cityScene .mansion-estate{filter:drop-shadow(0 8px 9px #020812dd) drop-shadow(0 0 9px var(--roof-glow))!important} #cityScene .mansion-estate .facade{background:linear-gradient(105deg,var(--facade-shadow) 0%,var(--facade-main) 22%,var(--facade-highlight) 46%,#ffffffa8 50%,var(--facade-main) 58%,var(--facade-shadow) 100%)!important;border:1px solid var(--facade-edge)!important;box-shadow:inset 0 0 18px #ffffff55,inset 0 -8px 12px #06101c66,0 0 8px var(--roof-glow)!important} #cityScene .mansion-estate .side{background:linear-gradient(90deg,var(--facade-side),var(--facade-main),var(--facade-shadow))!important;border-right:1px solid var(--facade-edge)} #cityScene .mansion-crown{background:linear-gradient(180deg,var(--facade-highlight),var(--facade-main) 42%,var(--facade-shadow))!important;border-color:var(--facade-edge)!important;box-shadow:0 0 16px var(--roof-glow),inset 0 2px 6px #fff!important} #cityScene .mansion-balconies{border-color:var(--facade-highlight)!important;box-shadow:0 2px 7px #000b,0 0 12px var(--roof-glow)!important} #cityScene .mansion-columns{border-color:var(--facade-highlight)!important;filter:drop-shadow(0 0 5px var(--roof-glow))!important} #cityScene .mansion-entry{border-color:var(--facade-highlight)!important;background:linear-gradient(180deg,var(--window-glow),#071523 78%)!important;box-shadow:0 0 16px var(--beacon-glow)!important} #cityScene .mansion-estate .windows{background:repeating-linear-gradient(90deg,transparent 0 14%,var(--window-glow) 15% 19%,transparent 20% 30%),repeating-linear-gradient(180deg,transparent 0 12%,#ffffffb8 13% 16%,transparent 17% 29%)!important;filter:drop-shadow(0 0 5px var(--window-glow)) brightness(1.35)!important} #cityScene[data-city-kind="origin"]{--facade-shadow:#253747;--facade-main:#8799a8;--facade-highlight:#f1f7ff;--facade-side:#182637;--facade-edge:#e4f1ff;--window-glow:#e4f5ff;--roof-glow:#d9edff;--beacon-core:#ffffff;--beacon-halo:#cdeaff99;--beacon-glow:#b6e0ff;--landmark-edge:#e1f0ff} #cityScene[data-city-kind="green"]{--facade-shadow:#073d2c;--facade-main:#13875a;--facade-highlight:#aaffce;--facade-side:#05291f;--facade-edge:#9affc8;--window-glow:#d9ffe8;--roof-glow:#63ffb1;--beacon-core:#effff5;--beacon-halo:#65ffb177;--beacon-glow:#42f59a;--landmark-edge:#9bffd0} #cityScene[data-city-kind="amber"]{--facade-shadow:#543019;--facade-main:#a9682d;--facade-highlight:#ffdf9a;--facade-side:#34200f;--facade-edge:#f6c77c;--window-glow:#fff0c6;--roof-glow:#e8a94d;--beacon-core:#fff4d9;--beacon-halo:#f0b45d88;--beacon-glow:#f3a940;--landmark-edge:#f6d18f} #cityScene[data-city-kind="blue"]{--facade-shadow:#082d59;--facade-main:#1768b4;--facade-highlight:#a9e4ff;--facade-side:#071e3e;--facade-edge:#a8e7ff;--window-glow:#e2f8ff;--roof-glow:#65cfff;--beacon-core:#ffffff;--beacon-halo:#68d9ff88;--beacon-glow:#42c8ff;--landmark-edge:#a8eaff} #cityScene[data-city-kind="sun"]{--facade-shadow:#570d25;--facade-main:#bd2348;--facade-highlight:#ffb0c2;--facade-side:#330817;--facade-edge:#ff9eb9;--window-glow:#ffe1e9;--roof-glow:#ff527e;--beacon-core:#fff2f5;--beacon-halo:#ff527e88;--beacon-glow:#ff416f;--landmark-edge:#ffb4c7} #cityScene[data-city-kind="sky"]{--facade-shadow:#4b3510;--facade-main:#c18a22;--facade-highlight:#fff0a8;--facade-side:#302008;--facade-edge:#ffe39a;--window-glow:#fff9d9;--roof-glow:#ffd34e;--beacon-core:#ffffff;--beacon-halo:#ffd34e99;--beacon-glow:#ffca32;--landmark-edge:#ffebaa} #cityScene[data-city-kind="heaven"]{--facade-shadow:#61758e;--facade-main:#d8eaff;--facade-highlight:#ffffff;--facade-side:#40566f;--facade-edge:#ffffff;--window-glow:#ffffff;--roof-glow:#ffffff;--beacon-core:#ffffff;--beacon-halo:#ffffffcc;--beacon-glow:#d8f1ff;--landmark-edge:#ffffff} #cityScene[data-city-kind="heaven"] .mansion-estate .facade{background:linear-gradient(110deg,#91a9c2,#eaf6ff 24%,#ffffff 43%,#c8e7ff 50%,#ffffff 57%,#8da8c5)!important;box-shadow:inset 0 0 22px #fff,0 0 16px #d8f1ff!important} #cityScene[data-city-kind="heaven"] .mansion-crown{background:linear-gradient(180deg,#fff,#d9f0ff 45%,#91b5d8)!important;box-shadow:0 0 22px #fff,0 0 38px #b9e6ff!important} #cityScene[data-city-kind="heaven"] .mansion-estate .windows{filter:drop-shadow(0 0 8px #fff) brightness(1.65)!important} #cityScene[data-city-kind="heaven"] .mansion-entry{box-shadow:0 0 22px #fff,0 0 40px #bce8ff!important} #cityScene[data-city-kind="heaven"] .has-beacon .roof-beacon{background:#fff!important;box-shadow:0 0 0 9px #ffffffaa,0 0 38px 18px #d8f4ff!important} #cityScene[data-city-kind="heaven"] .city-landmark{background:linear-gradient(145deg,#fff,#dcefff 55%,#91b5d8)!important;box-shadow:0 10px 0 #617c9b,0 0 45px #e4f7ff!important} @media(prefers-reduced-motion:reduce){#cityScene .mansion-estate *{animation:none!important}}  #cityScene .real-block{position:absolute;z-index:3;overflow:visible;border:1px solid var(--district-edge,#ffffff44);border-radius:7px;background:linear-gradient(145deg,var(--district-top,#294e53),var(--district-bottom,#142d39));box-shadow:inset 0 0 0 3px #ffffff0c,0 8px 15px #020b16aa} #cityScene .block-buildings{position:absolute;inset:7% 5% 18%;display:flex;align-items:flex-end;justify-content:space-around;gap:2%;perspective:500px} #cityScene .real-building{position:relative;display:block;flex:1 1 0;min-width:0;max-width:25%;height:var(--bh);isolation:isolate;transform:scaleX(var(--shape-width,1));transform-origin:bottom center;border-radius:2px 2px 0 0;background:transparent;filter:drop-shadow(0 5px 5px #020a13bb)} #cityScene .real-building .facade{position:absolute;inset:0;display:block;border:1px solid var(--facade-edge);border-radius:2px 2px 0 0;background:linear-gradient(100deg,var(--facade-shadow),var(--facade-main) 42%,var(--facade-highlight) 54%,var(--facade-main) 68%,var(--facade-shadow));box-shadow:inset 0 0 13px #ffffff25,0 0 10px var(--roof-glow);z-index:1} #cityScene .real-building .side{position:absolute;display:block;z-index:0;right:-13%;top:4%;width:14%;height:96%;transform:skewY(-24deg);transform-origin:left top;background:linear-gradient(90deg,var(--facade-side),var(--facade-shadow));border-right:1px solid var(--facade-edge)} #cityScene .real-building .roofline{position:absolute;z-index:3;display:block;left:-5%;right:-5%;top:-5px;height:7px;border:1px solid var(--facade-edge);background:linear-gradient(90deg,var(--facade-shadow),var(--facade-highlight),var(--facade-main));box-shadow:0 0 9px var(--roof-glow)} #cityScene .real-building .windows{position:absolute;z-index:4;display:grid;inset:10% 12% 9%;grid-template-columns:repeat(4,minmax(0,1fr));grid-template-rows:repeat(6,minmax(0,1fr));gap:3px 3px;overflow:hidden} #cityScene .real-building .windows i{display:block;min-width:0;min-height:0;border:1px solid #ffffff35;background:linear-gradient(135deg,var(--window-glow),#ffffff 48%,var(--facade-main));opacity:.7;box-shadow:0 0 4px var(--window-glow),inset 0 0 3px #fff9;animation:godheadWindow 3.7s steps(1,end) infinite;animation-delay:calc(var(--wd)*-1)} #cityScene .real-building .windows i:nth-child(3n){animation-duration:5.1s} #cityScene .real-building .windows i:nth-child(5n){animation-duration:2.9s} #cityScene .real-building .windows:after{content:"";position:absolute;inset:-35% -20%;pointer-events:none;background:linear-gradient(115deg,transparent 40%,#ffffff10 46%,#ffffffd9 50%,#ffffff20 54%,transparent 62%);transform:translateX(-130%);animation:godheadGlassSweep 5.5s ease-in-out infinite;animation-delay:calc(var(--bi)*-.3s)} #cityScene .mansion-crown{position:absolute;z-index:5;left:9%;right:9%;top:-10px;height:9px;display:block;border:1px solid var(--facade-edge);background:linear-gradient(90deg,var(--facade-shadow),var(--facade-highlight),var(--facade-main));clip-path:polygon(0 100%,0 45%,18% 45%,18% 0,82% 0,82% 45%,100% 45%,100% 100%);filter:drop-shadow(0 0 5px var(--roof-glow))} #cityScene .roof-crown .mansion-crown{height:15px;top:-15px;clip-path:polygon(0 100%,8% 25%,25% 25%,33% 0,50% 25%,67% 0,75% 25%,92% 25%,100% 100%)} #cityScene .roof-dome .mansion-crown{height:16px;top:-15px;border-radius:80% 80% 0 0;clip-path:none} #cityScene .roof-terrace .mansion-crown{height:12px;top:-12px;clip-path:polygon(0 100%,0 45%,20% 45%,20% 0,80% 0,80% 45%,100% 45%,100% 100%)} #cityScene .mansion-balconies{position:absolute;z-index:5;left:-7%;right:-7%;top:34%;height:5px;display:block;border-top:2px solid var(--facade-edge);border-bottom:1px solid var(--facade-highlight);box-shadow:0 2px 5px var(--roof-glow)} #cityScene .mansion-balconies:after{content:"";position:absolute;left:0;right:0;top:25px;border-top:2px solid var(--facade-edge);box-shadow:0 0 5px var(--roof-glow)} #cityScene .mansion-columns{position:absolute;z-index:4;left:8%;right:8%;bottom:0;height:88%;display:block;pointer-events:none;background:repeating-linear-gradient(90deg,transparent 0 20%,var(--facade-edge) 21% 23%,transparent 24% 25%);opacity:.55} #cityScene .mansion-entry{position:absolute;z-index:6;left:34%;bottom:0;width:32%;height:18%;display:block;border:1px solid var(--facade-edge);border-bottom:0;border-radius:45% 45% 0 0;background:linear-gradient(90deg,var(--facade-shadow),var(--window-glow),var(--facade-shadow));box-shadow:0 0 12px var(--window-glow)} #cityScene .roof-beacon{position:absolute;z-index:8;left:50%;top:-20px;width:7px;height:7px;display:block;border-radius:50%;transform:translateX(-50%);background:#fff;box-shadow:0 0 0 5px var(--beacon-halo),0 0 22px 9px var(--beacon-glow);animation:godheadBeacon 2s ease-in-out infinite} #cityScene .real-building:nth-child(3n) .roof-beacon{animation-delay:-.8s} #cityScene .real-building:nth-child(4n) .roof-beacon{animation-delay:-1.4s} #cityScene .city-terrain{position:absolute;inset:0;z-index:0;background:repeating-linear-gradient(90deg,#ffffff08 0 1px,transparent 1px 8.33%),repeating-linear-gradient(0deg,#ffffff08 0 1px,transparent 1px 10%);opacity:.65} #cityScene .city-river{position:absolute;z-index:1;right:-8%;top:-12%;width:25%;height:130%;transform:rotate(8deg);border-left:5px solid var(--river-edge,#ffffff55);background:linear-gradient(90deg,var(--river-deep,#123c52),var(--river-main,#287a92),var(--river-light,#7cc5d4),var(--river-deep,#123c52));box-shadow:inset 12px 0 24px #0018,0 0 22px var(--river-edge,#ffffff33)} #cityScene .city-road{position:absolute;z-index:2;display:block;border:2px solid var(--road-edge,#ffffff35);background:linear-gradient(180deg,var(--road-light,#344a58),var(--road-dark,#172b38));box-shadow:inset 0 0 0 3px #0003,0 4px 8px #0005} #cityScene .city-road:after{content:"";position:absolute;inset:48% 0 auto;border-top:1px dashed var(--road-mark,#fff8)} #cityScene .road-eastwest{left:-2%;top:47%;width:104%;height:8%} #cityScene .road-northsouth{left:47%;top:-2%;width:7%;height:104%} #cityScene .road-diagonal{left:8%;top:19%;width:88%;height:5%;transform:rotate(23deg)} #cityScene .road-loop{left:17%;top:70%;width:68%;height:5%;transform:rotate(-13deg)} #cityScene .road-branch{left:4%;top:34%;width:38%;height:4%;transform:rotate(12deg)} #cityScene .city-road-lane{position:absolute;z-index:2;height:2px;background:var(--road-mark,#ffffff88);box-shadow:0 0 5px var(--road-mark)} #cityScene .lane-one{left:0;top:52%;width:100%} #cityScene .lane-two{left:48%;top:0;width:2px;height:100%} #cityScene .block-green{position:absolute;z-index:0;inset:4%;border:1px solid #ffffff18;background:linear-gradient(145deg,var(--park-light,#397d65),var(--park-dark,#173f3b));opacity:.8} #cityScene .block-label{position:absolute;z-index:9;left:5px;bottom:3px;color:var(--label-color,#fff);font-size:6px;letter-spacing:.1em;text-shadow:0 1px 4px #000;white-space:nowrap} #cityScene .city-landmark{position:absolute;z-index:5;display:block;text-align:center;border:2px solid var(--landmark-edge);background:linear-gradient(145deg,var(--landmark-light,#fff),var(--landmark-main,#777),var(--landmark-dark,#222));box-shadow:0 8px 0 #0008,0 0 28px var(--beacon-glow);border-radius:7px} #cityScene .city-landmark span{display:block;margin:5px auto 1px;color:var(--window-glow);font-size:17px;text-shadow:0 0 12px var(--beacon-glow)} #cityScene .city-landmark b{display:block;color:#fff;font-size:6px;letter-spacing:.1em;text-shadow:0 1px 4px #000} #cityScene .civic-hall{left:42%;top:13%;width:15%;height:18%} #cityScene .arena{left:42%;top:67%;width:16%;height:16%;border-radius:30%} #cityScene .plaza{position:absolute;left:42%;top:39%;width:17%;height:18%;border-radius:50%;border:3px solid var(--landmark-edge);background:radial-gradient(circle,var(--landmark-light),var(--landmark-main) 60%,var(--landmark-dark));box-shadow:0 0 0 8px #ffffff16,0 0 25px var(--beacon-glow);text-align:center} #cityScene .plaza span{display:block;padding-top:14px;font-size:20px;color:var(--window-glow)} #cityScene .scene-tree{position:absolute;z-index:4;width:13px;height:13px;border-radius:50%;background:radial-gradient(circle at 35% 30%,var(--park-light,#7acb88),var(--park-dark,#174a3d) 70%);box-shadow:0 4px 0 #061b20,0 0 8px var(--park-light);border:1px solid #ffffff33} #cityScene .scene-lamp{position:absolute;z-index:7;width:5px;height:5px;border-radius:50%;background:var(--beacon-core)!important;box-shadow:0 0 0 4px var(--beacon-halo),0 0 18px 8px var(--beacon-glow)!important;animation:godheadBeacon 2.2s ease-in-out infinite} #cityScene .scene-car{position:absolute;z-index:6;left:-5%;width:13px;height:6px;border-radius:4px;background:var(--car-light,#fff);box-shadow:0 0 8px var(--car-light);animation:godheadTraffic var(--car-speed,15s) linear infinite} @keyframes godheadBeacon{0%,100%{filter:brightness(.8);opacity:.78}50%{filter:brightness(1.8);opacity:1}} @keyframes godheadWindow{0%,100%{opacity:.22;filter:brightness(.7)}20%{opacity:1;filter:brightness(2) drop-shadow(0 0 5px var(--window-glow))}40%{opacity:.3}65%{opacity:.95;filter:brightness(1.7) drop-shadow(0 0 4px var(--window-glow))}82%{opacity:.16}} @keyframes godheadGlassSweep{0%,15%{transform:translateX(-130%);opacity:0}28%{opacity:1}55%,100%{transform:translateX(130%);opacity:0}} @keyframes godheadTraffic{from{transform:translateX(-10px)}to{transform:translateX(1100px)}} #cityScene[data-city-kind="origin"]{--facade-shadow:#303c49;--facade-main:#8798a8;--facade-highlight:#f5fbff;--facade-side:#202d3a;--facade-edge:#e2effa;--window-glow:#e3f3ff;--roof-glow:#d9e9f6;--beacon-core:#fff;--beacon-halo:#cbd9e966;--beacon-glow:#dcecff;--landmark-edge:#dce8f4;--district-top:#52677a;--district-bottom:#24394c;--river-deep:#172f48;--river-main:#487b9a;--river-light:#d8ecff;--river-edge:#e0f1ff;--road-light:#596b7c;--road-dark:#263746;--road-edge:#a7c1d6;--road-mark:#e8f4ff;--park-light:#6c9b82;--park-dark:#263f3b;--label-color:#f1f8ff} #cityScene[data-city-kind="green"]{--facade-shadow:#174a38;--facade-main:#39865b;--facade-highlight:#d8ffd9;--facade-side:#103629;--facade-edge:#a2e4b5;--window-glow:#d6ffd9;--roof-glow:#8fe6a3;--beacon-core:#f2fff1;--beacon-halo:#8cecae66;--beacon-glow:#74e99a;--landmark-edge:#9ce6b2;--district-top:#397d58;--district-bottom:#153d31;--river-deep:#123d37;--river-main:#27896c;--river-light:#a6f2c7;--river-edge:#a5f2ce;--road-light:#476d54;--road-dark:#1b352d;--road-edge:#a3d5a6;--road-mark:#d9ffdf;--park-light:#83bd70;--park-dark:#1b5139;--label-color:#f0fff1} #cityScene[data-city-kind="amber"]{--facade-shadow:#54301f;--facade-main:#a66a37;--facade-highlight:#ffe1b3;--facade-side:#3a2118;--facade-edge:#edc08a;--window-glow:#ffe4b6;--roof-glow:#d99a5c;--beacon-core:#fff1d6;--beacon-halo:#d9945b66;--beacon-glow:#e5a365;--landmark-edge:#e7b77e;--district-top:#94623d;--district-bottom:#452b21;--river-deep:#4d3025;--river-main:#9c613d;--river-light:#f3c58b;--river-edge:#f5c58c;--road-light:#70533d;--road-dark:#39291f;--road-edge:#d5a778;--road-mark:#ffe4bd;--park-light:#a18a55;--park-dark:#4d3b28;--label-color:#fff3de} #cityScene[data-city-kind="blue"]{--facade-shadow:#153c63;--facade-main:#4685c4;--facade-highlight:#e2f5ff;--facade-side:#102947;--facade-edge:#b8e7ff;--window-glow:#e1f8ff;--roof-glow:#a9e4ff;--beacon-core:#fff;--beacon-halo:#9bdfff77;--beacon-glow:#8bdcff;--landmark-edge:#a8e4ff;--district-top:#3475aa;--district-bottom:#102d50;--river-deep:#123a63;--river-main:#2b79ae;--river-light:#b8ecff;--river-edge:#a9e5ff;--road-light:#426b8e;--road-dark:#1c3553;--road-edge:#9dd8fa;--road-mark:#e0f5ff;--park-light:#4c9e92;--park-dark:#173d43;--label-color:#f1fbff} #cityScene[data-city-kind="sun"]{--facade-shadow:#5b1d32;--facade-main:#a43e55;--facade-highlight:#ffd2cf;--facade-side:#3d1528;--facade-edge:#f6b0b0;--window-glow:#ffe2d9;--roof-glow:#f28a9d;--beacon-core:#fff4e8;--beacon-halo:#ef829c77;--beacon-glow:#f27898;--landmark-edge:#f5a5aa;--district-top:#a33c54;--district-bottom:#481a32;--river-deep:#55233d;--river-main:#b84e72;--river-light:#ffd0df;--river-edge:#f7a6bf;--road-light:#774258;--road-dark:#3c1c31;--road-edge:#f2a4b7;--road-mark:#ffe4e8;--park-light:#9e665e;--park-dark:#47243b;--label-color:#fff2f5} #cityScene[data-city-kind="sky"]{--facade-shadow:#44365e;--facade-main:#8570b8;--facade-highlight:#f0e5ff;--facade-side:#2e2448;--facade-edge:#d6c4ff;--window-glow:#f0e5ff;--roof-glow:#c5aaff;--beacon-core:#fff;--beacon-halo:#c7aaff77;--beacon-glow:#bba0ff;--landmark-edge:#d2c0ff;--district-top:#7764a7;--district-bottom:#302747;--river-deep:#352b62;--river-main:#7666ba;--river-light:#e6ddff;--river-edge:#d8c7ff;--road-light:#5c507c;--road-dark:#29243f;--road-edge:#c9b9f1;--road-mark:#f2eaff;--park-light:#7f8f86;--park-dark:#303c46;--label-color:#fffaff} #cityScene[data-city-kind="heaven"]{--facade-shadow:#647b96;--facade-main:#dcecff;--facade-highlight:#ffffff;--facade-side:#526a86;--facade-edge:#ffffff;--window-glow:#ffffff;--roof-glow:#e5f5ff;--beacon-core:#fff;--beacon-halo:#ffffffaa;--beacon-glow:#d8f4ff;--landmark-edge:#ffffff;--district-top:#d8eaff;--district-bottom:#708ba8;--river-deep:#6688a8;--river-main:#b8d9f0;--river-light:#ffffff;--river-edge:#ffffff;--road-light:#a9bed4;--road-dark:#62788f;--road-edge:#ffffff;--road-mark:#ffffff;--park-light:#b4d7cb;--park-dark:#5a827e;--label-color:#ffffff} #cityScene[data-city-kind="heaven"]{background:radial-gradient(ellipse at 50% 10%,#ffffff 0,#dceeff 25%,#8eaac7 68%,#526a86 100%)!important;border-color:#fff!important;box-shadow:0 0 35px #e8f7ff,0 35px 80px #020d15aa,inset 0 0 0 8px #ffffff55!important} #cityScene[data-city-kind="origin"]{background:radial-gradient(ellipse at 55% 15%,#9eb7ca 0,#526b80 40%,#1e3042 100%)!important} #cityScene[data-city-kind="green"]{background:radial-gradient(ellipse at 55% 10%,#7ab88a 0,#2f6a4c 43%,#102d2c 100%)!important} #cityScene[data-city-kind="amber"]{background:radial-gradient(ellipse at 55% 10%,#d99a59 0,#87512e 45%,#302018 100%)!important} #cityScene[data-city-kind="blue"]{background:radial-gradient(ellipse at 55% 10%,#76c5f0 0,#28689f 44%,#102540 100%)!important} #cityScene[data-city-kind="sun"]{background:radial-gradient(ellipse at 55% 10%,#e36d86 0,#87334e 45%,#321526 100%)!important} #cityScene[data-city-kind="sky"]{background:radial-gradient(ellipse at 55% 10%,#b9a4ee 0,#63528f 45%,#241d3b 100%)!important} #cityScene[data-city-kind="heaven"] .real-building .facade{background:linear-gradient(100deg,#718ba7,#dcecff 36%,#fff 52%,#b8d7f0 70%,#718ba7)!important;box-shadow:inset 0 0 20px #fff,0 0 16px #e8f7ff!important} #cityScene[data-city-kind="heaven"] .real-building .side{background:linear-gradient(90deg,#526b88,#8da9c7)!important} #cityScene[data-city-kind="heaven"] .real-building .mansion-crown{background:linear-gradient(90deg,#9ab7d5,#fff,#c5e4ff)!important;box-shadow:0 0 18px #fff!important} #cityScene[data-city-kind="heaven"] .real-building .windows i{background:linear-gradient(135deg,#b8d9f0,#fff 50%,#dceeff)!important;box-shadow:0 0 9px #fff,inset 0 0 5px #fff!important} #cityScene[data-city-kind="heaven"] .has-beacon .roof-beacon{background:#fff!important;box-shadow:0 0 0 9px #ffffffaa,0 0 38px 18px #d8f4ff!important} #cityScene[data-city-kind="heaven"] .city-landmark{background:linear-gradient(145deg,#fff,#dcefff 55%,#91b5d8)!important;box-shadow:0 10px 0 #617c9b,0 0 45px #e4f7ff!important} @media(prefers-reduced-motion:reduce){#cityScene .mansion-estate *{animation:none!important}}</style><div class="city-terrain"></div><div class="city-atmosphere" aria-hidden="true"></div><div class="city-river"></div><div class="city-road road-eastwest"></div><div class="city-road road-northsouth"></div><div class="city-road road-diagonal"></div><div class="city-road road-loop"></div><div class="city-road road-branch"></div><div class="city-road-lane lane-one"></div><div class="city-road-lane lane-two"></div><div class="city-green green-one"></div><div class="city-green green-two"></div><div class="city-green green-three"></div>'+blocksHTML+'<div class="city-landmark civic-hall"><span>✦</span><b>'+esc(c.name.toUpperCase())+' HALL</b></div><div class="city-landmark arena"><span>◈</span><b>GRAND ARENA</b></div><div class="city-landmark plaza"><span>✧</span><b>FOUNDERS PLAZA</b></div>'+(c.kind==="heaven"?'<div class="heaven-pillars" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><div class="heaven-aurora" aria-hidden="true"></div><div class="heaven-light-rays" aria-hidden="true"></div>':"")+trees+lamps+cars+'<div class="city-scene-river-label">WATERFRONT PROMENADE</div>';
  scene.dataset.city=c.name;
  scene.dataset.cityKind=c.kind;
  scene.dataset.cityLevel=String(c.level);
  scene.style.setProperty("--city-rank",String(c.level));
  scene.style.setProperty("--city-light-intensity",String(0.72+c.level*0.11));
  scene.style.setProperty("--city-accent",c.accent);
  scene.style.setProperty("--city-metal",(["#d8c8a0","#a7b2b8","#956c42","#b9c7c9","#b47a48","#759c7b","#f0c65f"][c.level-1]));
  const heading=$("homeCityName");if(heading)heading.textContent=c.name;
  const over=document.querySelector(".home-heading .overline");if(over)over.textContent="LEVEL "+c.level+" · "+c.tag;
  const para=document.querySelector(".home-heading p");if(para)para.textContent=c.desc+" This is your home territory; its private member spaces belong to you.";
  const status=$("homeStatusSub");if(status)status.textContent=c.districts.length+" districts · City activity · Member opportunities";
  const dist=$("cityDistricts");if(dist){dist.innerHTML=c.districts.map((d,i)=>'<button data-district="'+esc(d)+'" data-info="'+esc(d+' · Explore its landmarks, members and city opportunities.')+'" style="--x:'+([18,72,73,25][i%4])+'%;--y:'+([45,31,67,77][i%4])+'%">'+esc(d.toUpperCase())+'</button>').join("");dist.querySelectorAll("button").forEach(btn=>btn.addEventListener("click",()=>openExplorer(c.name,btn.dataset.district)))}
 }
 function miniScene(c){
  const col=palette[c.kind]||palette.origin;
  const buildings=Array.from({length:11},(_,i)=>'<i class="mini-building mb-'+i+'"></i>').join("");
  const skyline=c.kind==="origin"?"low-rise neighbourhood":c.kind==="green"?"garden terraces and lakefront villas":c.kind==="amber"?"grand stone arcades and lantern towers":c.kind==="blue"?"glass waterfront towers and bridges":c.kind==="sun"?"monumental golden civic spires":c.kind==="sky"?"elevated sky-palaces and suspended gardens":"celestial crown towers and radiant terraces";
  return '<div class="mini-world style-'+c.kind+'" data-city-style="'+c.kind+'" aria-label="'+esc(skyline)+'" data-city-level="'+c.level+'" style="--mini-a:'+col[0]+';--mini-b:'+col[1]+';--mini-c:'+col[2]+'"><div class="mini-sky"></div><div class="mini-district district-back"></div><div class="mini-district district-front"></div><div class="mini-road mr-one"></div><div class="mini-road mr-two"></div><div class="mini-park"></div><div class="mini-buildings">'+buildings+'</div><div class="mini-waterline"></div><div class="mini-city-lights"></div><div class="mini-landmark"></div><div class="mini-foreground"></div></div>';
 }
 
 function miniExploreScene(c){
  const col=palette[c.kind]||palette.origin;
  const roofs=c.level>=7?["crown","spire","crown","dome","spire","terrace","crown","spire","dome","crown","spire"]:c.level>=6?["spire","crown","terrace","spire","dome","crown","spire","terrace","crown","spire","flat"]:c.level>=5?["crown","spire","terrace","flat","spire","dome","crown","flat","spire","terrace","flat"]:["flat","spire","terrace","crown","dome","flat","slant","spire","terrace","crown","flat"];
  const buildings=Array.from({length:11},(_,i)=>'<i class="mini-building mb-'+i+' roof-'+roofs[i]+'"><b class="mini-face"></b><b class="mini-side"></b><b class="mini-roof"></b><b class="mini-windows"></b></i>').join("");
  const skyline=c.kind==="origin"?"a welcoming low-rise city with a growing skyline":c.kind==="green"?"a garden city of varied residential towers":c.kind==="amber"?"a grand city of stone arcades and civic towers":c.kind==="blue"?"a modern glass city with tall waterfront towers":c.kind==="sun"?"a monumental sunlit capital":c.kind==="sky"?"a prestigious skyline of elevated towers":"the highest city with a monumental crown skyline";
  return '<div class="mini-world style-'+c.kind+'" data-city-style="'+c.kind+'" aria-label="'+esc(skyline)+'" data-city-level="'+c.level+'" style="--mini-a:'+col[0]+';--mini-b:'+col[1]+';--mini-c:'+col[2]+'"><div class="mini-sky"></div><div class="mini-city-haze"></div><div class="mini-buildings">'+buildings+'</div><div class="mini-city-lights"></div><div class="mini-landmark"></div></div>';
 }
 function layoutExplore(){
  map.querySelectorAll(".city,.city-node,.constellation-ring,.constellation-energy,.progression-routes").forEach(n=>n.remove());
  map.querySelectorAll(".road").forEach(n=>n.remove());

  // Seven cities, all visible in one compact world view. The member's city is always the centre.
  const slots=[
   {x:50,y:13},{x:22,y:31},{x:78,y:31},
   {x:50,y:50},{x:22,y:69},{x:78,y:69},{x:50,y:84}
  ];
  // Keep the member's current city in the centre, as in the approved layout.
  // Place every other city back into its original remaining slot order.
  const activeIndex=Math.max(0,cityData.findIndex(c=>c.name===current().name));
  const slotByCity=new Map([[activeIndex,3]]);
  const remaining=[0,1,2,4,5,6];
  let next=0;
  cityData.forEach((c,i)=>{if(i!==activeIndex)slotByCity.set(i,remaining[next++]);});
  // Swap only Haven City and Heaven. Their positions exchange directly,
  // including when either one is the currently selected city.
  const havenSlot=slotByCity.get(0),heavenSlot=slotByCity.get(6);
  slotByCity.set(0,heavenSlot);
  slotByCity.set(6,havenSlot);
  const pointByCity=new Map();
  slotByCity.forEach((slot,i)=>pointByCity.set(i,slots[slot]));
  // No route strokes or dashed progression markers are drawn on the Explore city board.

  cityData.forEach((c,i)=>{
   const point=pointByCity.get(i);
   const node=document.createElement("button");node.type="button";
   node.className="city-node city-level-"+c.level+" city-style-"+c.kind+
    (c.name===current().name?" current":"")+
    (c.name!==current().name?" locked":"")+
    (c.name==="Heaven"?" heaven":"");
   node.dataset.city=c.name;node.dataset.level=String(c.level);
   node.setAttribute("aria-label",c.name+", level "+c.level+
    (c.name===current().name?", your current city":", city preview"));
   node.style.left=point.x+"%";node.style.top=point.y+"%";
   if(point.y>=85)node.classList.add("edge-bottom");
   node.style.setProperty("--city-rank",String(c.level));
   node.style.setProperty("--city-width",(88+c.level*10)+"px");
   node.style.setProperty("--city-height",(76+c.level*7)+"px");
   node.style.setProperty("--city-mobile-width",(78+c.level*9)+"px");
   node.style.setProperty("--city-mobile-height",(70+c.level*6)+"px");
   node.innerHTML=miniExploreScene(c)+'<span class="city-node-activity"><span class="activity-avatar">·</span><b>NO NEW ACTIVITY</b></span>'+'<span class="city-name">'+esc(c.name)+'</span>'+
    (c.name===current().name?'<span class="node-status">YOUR CITY</span>':'<span class="node-lock">🔒</span>');
   node.addEventListener("click",()=>{if(c.name===current().name){$("homeNav")?.click();return}openExplorer(c.name)});
   map.appendChild(node);
  });
  const hint=$("worldCityHint");if(hint)hint.textContent="All seven cities · one connected world";
  const legend=document.querySelector(".map-legend");if(legend)legend.innerHTML="";
 }


 const pulseLabels=[
  {label:"CHALLENGE WON",kind:"gain"},{label:"SKILL TRIAL COMPLETED",kind:"gain"},
  {label:"CONTRACT REWARD",kind:"gain"},{label:"CITY MILESTONE",kind:"gain"},
  {label:"OPPORTUNITY CLAIMED",kind:"gain"},{label:"JOURNEY SETBACK",kind:"loss"},
  {label:"SERVICE COST",kind:"loss"},{label:"CHALLENGE PENALTY",kind:"loss"},
  {label:"ROUTE DISRUPTION",kind:"loss"},{label:"RECOVERY EXPENSE",kind:"loss"}
 ];
 const pulseAvatars=["🧑🏽‍🚀","👩🏻","🧔🏾","🧑🏼‍🎤","👩🏾‍🦱","🧑🏻","👨🏽‍🦰","👩🏼‍🚀","🧑🏿","👩🏽‍💼","👨🏾‍🎨","🧑🏾‍💻"];
 const fullLP=n=>Math.floor(n).toLocaleString("en-US")+" LP";
 const activityKey="lifeline-city-activity-queue-v3"; // legacy city activity queue
 const cityNames=["Haven City","Verdant Rise","Sky Palace","Amber Quarter","Azure Heights","Solstice","Heaven"];
 const activityQueues=(()=>{try{return JSON.parse(localStorage.getItem(activityKey)||"{}")}catch(e){return {}}})();
 const personalEventKey="lifeline-personal-city-events-v1",ownerKey="lifeline-local-test-owner-v1";
 const localOwnerId=(()=>{try{let id=localStorage.getItem(ownerKey);if(!id){id=(window.crypto&&crypto.randomUUID)?crypto.randomUUID():"local-"+Date.now()+"-"+Math.random().toString(36).slice(2);localStorage.setItem(ownerKey,id)}return id}catch(e){return "local-device-owner"} })();
 const readPersonalEvents=()=>{try{return JSON.parse(localStorage.getItem(personalEventKey)||"[]")}catch(e){return []}};
 const savePersonalEvents=items=>{try{localStorage.setItem(personalEventKey,JSON.stringify(items.slice(-24)))}catch(e){}};
 const personalHome=document.querySelector("#homeCity");
 // Keep personal activity outside the daily-notice container, which is rebuilt periodically.
 let homeEventBoard=personalHome?.querySelector(":scope > .personal-city-events");
 if(personalHome&&!homeEventBoard){
  homeEventBoard=document.createElement("div");
  homeEventBoard.className="personal-city-events";
  homeEventBoard.setAttribute("aria-live","polite");
  homeEventBoard.hidden=true;
  personalHome.append(homeEventBoard);
  const activityStyle=document.createElement("style");
  activityStyle.textContent=`.personal-city-events{position:absolute!important;z-index:9999!important;top:112px!important;right:clamp(14px,4vw,42px)!important;bottom:auto!important;width:max-content;max-width:150px;max-height:22%;overflow:auto;display:grid;justify-items:start;gap:3px;pointer-events:none;visibility:visible!important;opacity:1!important}.personal-city-event{display:inline-flex;align-items:center;gap:5px;width:max-content;max-width:150px;min-height:26px;padding:3px 6px;border:1px solid #b8f2d66b;border-radius:7px;background:#0b252def;color:#f3f8f5;box-shadow:0 2px 6px #0005;backdrop-filter:blur(6px)}.personal-event-avatar{display:grid;place-items:center;flex:none;width:18px;height:18px;border-radius:50%;background:#d8eee51c;font-size:13px}.personal-event-copy{display:none!important}.personal-event-amount{display:block;white-space:nowrap;font-size:10px;font-weight:800;line-height:1;color:#62e6a1}.personal-city-event.loss{border-color:#e99b9b88}.personal-city-event.loss .personal-event-amount{color:#ff7777}.personal-city-event.major-hit,.personal-city-event.mega-hit{border-color:#f1d18c}.personal-city-events[hidden]{display:none!important}@media(max-width:620px){.personal-city-events{left:13px!important;right:auto!important;top:112px!important;bottom:auto!important;width:max-content;max-width:150px;max-height:22%;gap:3px}.personal-city-event{min-height:26px;padding:3px 6px}.personal-event-avatar{width:18px;height:18px;font-size:13px}.personal-event-amount{font-size:10px}}`;;
  document.head.append(activityStyle);
 }
 const eventCopy=item=>({title:item.title||"City activity",detail:item.change||"Your event is recorded",avatar:item.avatar||"👤",city:item.city,kind:item.kind,amount:Number(item.amount)||0});
 const isVisibleCityEvent=item=>{const amount=Math.abs(Number(item.amount)||0),legacyMoney=!item.eventType&&amount>0,isStep=item.eventType==="take-step"||legacyMoney;return !isStep||amount>=20000;};
 function paintPersonalCityEvent(){
  const now=Date.now(),selectedAvatar=(()=>{try{return localStorage.getItem("lifeline-profile-avatar")||"🧑🏽"}catch(e){return "🧑🏽"}})();
  const items=readPersonalEvents().filter(item=>item.ownerId===localOwnerId&&Number(item.expiresAt)>now&&isVisibleCityEvent(item));
  // Personal activity always uses the member's currently saved profile emoji,
  // including events created before the member last changed their avatar.
  items.forEach(item=>{item.avatar=selectedAvatar});
  savePersonalEvents(items);
  // The step outcome is recorded just before the main page refreshes its city label.
  // Use the newest personal event city as the live home city during that brief transition.
  // Always show this member's unexpired unusual activity inside My City.
  const homeItems=items.filter(isVisibleCityEvent).sort((a,b)=>b.createdAt-a.createdAt).slice(0,4);
  if(homeEventBoard){
   homeEventBoard.replaceChildren();
   homeEventBoard.hidden=!homeItems.length;
   homeEventBoard.style.display=homeItems.length?"grid":"none";
   homeEventBoard.style.zIndex="9999";
   homeEventBoard.style.position="absolute";
   homeEventBoard.style.top="112px";
   homeEventBoard.style.right="14px";
   homeEventBoard.style.left=window.matchMedia("(max-width: 620px)").matches?"13px":"auto";
   homeItems.forEach(item=>{
    const card=document.createElement("div"),avatar=document.createElement("span"),amount=document.createElement("b");
    card.className="personal-city-event";avatar.className="personal-event-avatar";avatar.textContent=selectedAvatar;
    amount.className="personal-event-amount";amount.textContent=Number(item.amount)>0?(item.kind==="loss"?"−":"+")+fullLP(Number(item.amount)):(item.title||item.change||"COMPLETED");
    card.append(avatar,amount);homeEventBoard.append(card);
    card.classList.toggle("loss",item.kind==="loss");card.classList.toggle("major-hit",Number(item.amount)>=1000000);card.classList.toggle("mega-hit",Number(item.amount)>=10000000);
   });
  }
  map.querySelectorAll(".city-node").forEach(node=>{
   const cityItems=items.filter(item=>item.city===node.dataset.city&&isVisibleCityEvent(item)).sort((a,b)=>b.createdAt-a.createdAt).slice(0,3);
   let badge=node.querySelector(".personal-event-node");
   if(!badge){badge=document.createElement("span");badge.className="personal-event-node";node.appendChild(badge)}
   badge.replaceChildren();badge.hidden=!cityItems.length;
   cityItems.forEach(item=>{
    const row=document.createElement("span"),avatar=document.createElement("i"),copy=document.createElement("b");
    row.className="personal-event-row";avatar.textContent=selectedAvatar;copy.textContent=(item.title||item.change||"COMPLETED");
    row.classList.toggle("loss",item.kind==="loss");row.classList.toggle("major-hit",Number(item.amount)>=1000000);row.classList.toggle("mega-hit",Number(item.amount)>=10000000);
    row.append(avatar,copy);badge.append(row);
   });
   const strongest=cityItems.reduce((best,item)=>!best||Number(item.amount)>Number(best.amount)?item:best,null);
   node.classList.toggle("personal-major-event",!!strongest&&Number(strongest.amount)>=1000000);
   node.classList.toggle("personal-mega-event",!!strongest&&Number(strongest.amount)>=10000000);
   if(cityItems.length)badge.title=cityItems.map(item=>item.title).join(" · ");
  });
  const strongestHome=homeItems.reduce((best,item)=>!best||Number(item.amount)>Number(best.amount)?item:best,null);
  personalHome?.classList.toggle("personal-major-event",!!strongestHome&&Number(strongestHome.amount)>=1000000);
  personalHome?.classList.toggle("personal-mega-event",!!strongestHome&&Number(strongestHome.amount)>=10000000);
 }

 const activeCityItems={};
 const saveCityQueues=()=>{try{localStorage.setItem(activityKey,JSON.stringify(activityQueues))}catch(e){}};
 const activityDuration=item=>item.amount>=10000000?15000:item.amount>=1000000?11000:6500;
 function paintCityActivity(){
  const now=Date.now();
  map.querySelectorAll(".city-node").forEach(node=>{
   const city=node.dataset.city,queue=activityQueues[city]||(activityQueues[city]=[]);queue.splice(0,queue.length,...queue.filter(item=>{const amount=Math.abs(Number(item.amount)||0);return amount===0||amount>=20000;}));
   let active=activeCityItems[city];
   if(!active||active.until<=now){
    active=queue.shift()||null;
    if(active){active.until=now+activityDuration(active);activeCityItems[city]=active;saveCityQueues()}
    else delete activeCityItems[city];
   }
   const badge=node.querySelector(".city-node-activity");if(!badge)return;
   badge.classList.toggle("loss",!!active&&active.kind==="loss");
   badge.classList.toggle("major-hit",!!active&&active.amount>=1000000);
   badge.classList.toggle("mega-hit",!!active&&active.amount>=10000000);
   badge.querySelector(".activity-avatar").textContent=active?.avatar||"·";
   badge.querySelector("b").textContent=active?(active.amount?(active.kind==="loss"?"−":"+")+fullLP(active.amount):"COMPLETED"):"";
   badge.title=active?active.title+" · "+city:"";
   badge.onclick=e=>{e.stopPropagation();if(active)openMember(active)};
   badge.style.cursor=active?"pointer":"default";badge.style.visibility=active?"visible":"hidden";
   badge.setAttribute("role",active?"button":"img");
   badge.setAttribute("aria-label",active?active.title+" by "+active.name:"No current city announcement");
  });
 }
 window.recordLifelineCityActivity=event=>{
  if(!event)return;
  const now=Date.now(),destination=cityNames.includes(event.city)?event.city:(cityNames.includes(event.toCity)?event.toCity:current().name);
  const common={...event,eventType:event.eventType||"announcement",ownerId:localOwnerId,avatar:(()=>{try{return localStorage.getItem("lifeline-profile-avatar")||"🧑🏽"}catch(e){return "🧑🏽"}})(),createdAt:now,expiresAt:now+60000};
  const entries=[];
  if(isVisibleCityEvent(common))entries.push({...common,eventId:"event-"+now+"-outcome",city:destination,title:event.outcomeTitle||event.title||"City activity"});
  if(event.fromCity&&event.toCity&&event.movement){
   entries.push({...common,eventType:"city-movement",eventId:"event-"+now+"-movement",city:event.toCity,title:event.movement==="descent"?"City demotion":"City promotion",kind:"milestone",amount:0,change:event.fromCity+" → "+event.toCity});
  }
  const items=readPersonalEvents().filter(x=>Number(x.expiresAt)>now&&isVisibleCityEvent(x));
  items.push(...entries);savePersonalEvents(items);
  entries.forEach(entry=>{
   const legacy={...entry,ownerId:undefined,eventId:undefined,expiresAt:undefined,createdAt:undefined,city:entry.city,title:entry.title};
   (activityQueues[entry.city]||(activityQueues[entry.city]=[])).push(legacy);
  });
  saveCityQueues();paintCityActivity();paintPersonalCityEvent();
 };
 function pulseExploreCities(){if(!document.hidden){paintPersonalCityEvent();if(document.body.classList.contains("view-explore"))paintCityActivity()}}
 const pulseTimer=setInterval(pulseExploreCities,1500);
 const explorer=document.createElement("div");explorer.className="city-explorer-overlay";explorer.id="cityExplorer";
 explorer.innerHTML='<section class="city-explorer"><button class="explorer-close" aria-label="Close city explorer">×</button><div class="explorer-kicker">GODHEAD · CITY DISCOVERY</div><h2 class="explorer-city-name">City</h2><p class="explorer-description"></p><div class="explorer-scene-wrap"><div class="explorer-scene"></div><div class="explorer-zoom"><button data-zoom="-1" aria-label="Zoom out">−</button><button data-zoom="1" aria-label="Zoom in">+</button></div><div class="explorer-depth">CITY OVERVIEW · ZOOM TO REVEAL DISTRICTS</div></div><div class="explorer-layer-title">DISCOVER THIS CITY</div><div class="explorer-districts"></div><div class="explorer-leaders"><div><b>CITY LEADERS</b><small>PUBLIC RANKING · SAMPLE DATA</small></div><div class="leader-row"><span>👑</span><b class="leader-name"></b><strong class="leader-score"></strong></div><p class="explorer-threshold"></p></div><div class="explorer-access"></div></section>';
 document.body.appendChild(explorer);
 let zoom=1;
 function openExplorer(name,focus){
  const c=cityData.find(x=>x.name===name)||cityData[0],home=current(),locked=false; // Temporary all-city interior test access; progression remains unchanged.
  explorer.querySelector(".explorer-city-name").textContent=c.name;
  explorer.querySelector(".explorer-description").textContent=c.desc;
  explorer.querySelector(".explorer-kicker").textContent="CITY "+c.level+" · "+c.tag;
  const sc=explorer.querySelector(".explorer-scene");sc.innerHTML=miniScene(c)+Array.from({length:12},(_,i)=>'<i class="explorer-tower et-'+i+'"></i>').join("");zoom=1;sc.style.transform="scale(1)";
  explorer.querySelector(".explorer-depth").textContent="CITY OVERVIEW · ZOOM TO REVEAL DISTRICTS";
  const layers=[
   {name:"Districts",detail:"Explore the named districts, their public places and local activity.",icon:"⌂"},
   {name:"Neighbourhoods",detail:"Move deeper into residential neighbourhoods and see who is active nearby.",icon:"⌖"},
   {name:"Streets & Routes",detail:"Discover streets, routes, meeting points and movement across the city.",icon:"↗"},
   {name:"Landmarks & Places",detail:"Discover the city's landmarks, parks, markets and gathering places.",icon:"✦"},
   {name:"Live Community",detail:"See the city's ongoing member updates, milestones and public events.",icon:"◉"}
  ];
  explorer.querySelector(".explorer-layer-title").textContent="CITY TEST MODE · ALL FIVE LAYERS OPEN";
  explorer.querySelector(".explorer-districts").innerHTML=layers.map((layer,i)=>'<button class="explorer-district layer-card" data-layer="'+i+'" '+(locked?'disabled':'')+'><span>'+layer.icon+'</span><b>0'+(i+1)+' · '+layer.name+'</b><small>'+'Tap to explore this layer'+'</small></button>').join("");
  explorer.querySelectorAll(".explorer-district").forEach(btn=>btn.addEventListener("click",()=>{
   if(locked)return;
   const layer=layers[Number(btn.dataset.layer)];
   explorer.querySelector(".explorer-depth").textContent=layer.name.toUpperCase()+" · "+c.name;
   explorer.querySelector(".explorer-description").textContent=layer.detail;
   explorer.querySelectorAll(".explorer-district").forEach(x=>x.classList.toggle("active",x===btn));
   btn.querySelector("small").textContent="Now exploring · "+c.name;
   zoom=Math.min(2.4,zoom+.16);sc.style.transform="scale("+zoom+")";
  }));
  explorer.querySelector(".leader-name").textContent=c.leader;
  explorer.querySelector(".leader-score").textContent=c.score;
  explorer.querySelector(".explorer-threshold").textContent=c.threshold;
  explorer.querySelector(".explorer-access").textContent="TEMPORARY CITY TEST ACCESS · ALL FIVE LAYERS OPEN · YOUR REAL HOME REMAINS "+home.name;
  explorer.classList.add("open");
  if(focus){const btn=[...explorer.querySelectorAll(".explorer-district")].find(x=>x.dataset.district===focus);btn?.click()}
 }
 explorer.querySelector(".explorer-close").addEventListener("click",()=>explorer.classList.remove("open"));
 explorer.addEventListener("click",e=>{if(e.target===explorer)explorer.classList.remove("open")});
 explorer.querySelectorAll("[data-zoom]").forEach(btn=>btn.addEventListener("click",()=>{zoom=Math.max(.85,Math.min(2.4,zoom+Number(btn.dataset.zoom)*.18));explorer.querySelector(".explorer-scene").style.transform="scale("+zoom+")";explorer.querySelector(".explorer-depth").textContent=zoom>1.7?"STREET LEVEL · LANDMARKS AND BUILDINGS REVEALED":zoom>1.2?"DISTRICT LEVEL · NEIGHBOURHOODS REVEALED":"CITY OVERVIEW · ZOOM TO REVEAL DISTRICTS"}));

 const oldZoomIn=$("cityZoomIn"),oldZoomOut=$("cityZoomOut");
 let homeZoom=.78;
 function applyHomeZoom(){scene.style.transform="translate(-50%,-50%) rotateX(48deg) rotateZ(-32deg) scale("+homeZoom+")"}
 oldZoomIn?.addEventListener("click",()=>{homeZoom=Math.min(1.2,homeZoom+.1);applyHomeZoom()});
 oldZoomOut?.addEventListener("click",()=>{homeZoom=Math.max(.58,homeZoom-.1);applyHomeZoom()});
 // Demonstration residents are assigned to a real progression band.
 // Every city has its own residents; losses never exceed a resident's balance or city ceiling.
 const cityBands=[
  {name:"Haven City",floor:0,ceiling:9999},{name:"Verdant Rise",floor:10000,ceiling:99999},
  {name:"Amber Quarter",floor:100000,ceiling:499999},{name:"Azure Heights",floor:500000,ceiling:999999},
  {name:"Solstice",floor:1000000,ceiling:4999999},{name:"Sky Palace",floor:5000000,ceiling:49999999},
  {name:"Heaven",floor:50000000,ceiling:50000000}
 ];
 const demoNames=["Amara Okafor","Tunde Adebayo","Zara Bello","Daniel Mensah","Kelechi Obi","Nia Adeyemi","Mira Johnson","Tariq Musa","Dara Eze","Lola Bennett","Chidi James","Sade Ibrahim"];
 const demoAvatars=["👩🏽‍🦱","🧑🏾‍💼","👩🏾","🧔🏿","🧑🏽","👩🏿","👨🏾‍🦱","🧕🏽"];
 const playerRows=cityBands.flatMap((band,ci)=>Array.from({length:5},(_,i)=>{
  const balance=band.floor===band.ceiling?band.ceiling:band.floor+Math.floor(Math.random()*(band.ceiling-band.floor+1));
  return {name:demoNames[(ci*5+i)%demoNames.length]+(ci>1?" "+(ci+1):""),avatar:demoAvatars[(ci*5+i)%demoAvatars.length],balance,lp:balance.toLocaleString("en-US"),city:band.name,cityFloor:band.floor,cityCeiling:band.ceiling,change:"+0 LP",event:"active in "+band.name,demonstration:true};
 }));
 const ARTIFICIAL_ACCOUNTS_ENABLED=true; // Artificial resident accounts are now active.
 const activityProfiles=[];
 const residentsForCity=city=>playerRows.filter(p=>p.city===city);
 const makeDemoMoment=(city,kind)=>{
  const residents=residentsForCity(city),resident=residents[Math.floor(Math.random()*residents.length)]||playerRows[0];
  const before=resident.balance,maxLoss=Math.max(0,Math.min(before,resident.cityCeiling));
  const amount=kind==="loss"?(maxLoss>0?1+Math.floor(Math.random()*maxLoss):0):25+Math.floor(Math.random()*49999976);
  // Heaven residents are already at the highest progression ceiling. Keep their
  // displayed balance capped, but still show positive earned-activity moments.
  const actual=kind==="loss"?Math.min(before,amount):(city==="Heaven"?amount:Math.min(amount,50000000-before));
  const balance=kind==="loss"?before-actual:Math.min(50000000,before+actual);
  const destination=[...cityBands].reverse().find(b=>balance>=b.floor)?.name||"Haven City";
  const snapshot={...resident,balance,lp:balance.toLocaleString("en-US"),city:destination,originCity:city,change:(kind==="loss"?"−":"+")+actual.toLocaleString("en-US")+" LP",amount:actual,kind};
  activityProfiles.push(snapshot);
  return snapshot;
 };
 const profile=document.createElement("div");profile.className="profile-overlay";profile.id="cityMemberProfile";profile.innerHTML='<section class="profile-card"><button class="profile-close" aria-label="Close">×</button><div class="profile-avatar"></div><div class="demo-note">DEMONSTRATION ACCOUNT · NOT A VERIFIED PLAYER</div><h2></h2><p class="profile-city"></p><div class="profile-stats"><div><b class="profile-lp"></b><small>TOTAL LP</small></div><div><b class="profile-gain"></b><small>RECENT MOVEMENT</small></div><div><b class="profile-loss">DEMO</b><small>ACCOUNT TYPE</small></div></div><p class="profile-milestone"></p><div class="profile-achievements"><div class="achievement-heading"><b>CITY ACHIEVEMENTS</b><small>RECORDED ARRIVALS AND DEPARTURES</small></div><div class="member-achievement-summary"></div><div class="member-achievement-list"></div></div><div class="profile-actions"><button class="follow-player">FOLLOW</button><button class="connect-player">SEND REQUEST</button><button class="message-player">MESSAGE THIS PERSON</button></div></section>';document.body.appendChild(profile);
 function openMember(input){
  const p=typeof input==="number"?(activityProfiles[input]||playerRows[input%playerRows.length]):input;
  profile.querySelector(".profile-avatar").textContent=p.avatar||"👤";
  profile.querySelector("h2").textContent=p.name||"Godhead member";
  profile.querySelector(".profile-city").textContent=(p.city||current().name)+" · MEMBER ACTIVITY";
  profile.querySelector(".profile-lp").textContent=fullLP(p.balance??p.lp??0);
  profile.querySelector(".profile-gain").textContent=p.change||((p.kind==="loss"?"−":"+")+fullLP(p.amount||0));
  profile.querySelector(".profile-milestone").textContent="Latest activity: "+(p.title||p.event||"Active in Godhead");
  const memberHistory=Array.isArray(p.history)?p.history:[];
  const memberAchievements=Array.isArray(p.achievements)?p.achievements:[];
  const arrivals=memberHistory.filter(x=>x.type==="arrival").length;
  const departures=memberHistory.filter(x=>x.type==="descent").length;
  profile.querySelector(".member-achievement-summary").textContent=memberHistory.length
    ? arrivals+" recorded arrivals · "+departures+" recorded departures · "+memberAchievements.length+" city medals"
    : "No verified city achievement history is available for this account yet.";
  profile.querySelector(".member-achievement-list").innerHTML=memberHistory.length
    ? memberHistory.slice(0,20).map(h=>'<article class="own-history-item"><span>'+(h.type==="descent"?"↘":"🏙️")+'</span><div><b>'+(h.type==="descent"?"Departed to "+esc(h.city):"Arrived in "+esc(h.city))+'</b><small>'+new Date(h.date).toLocaleDateString()+' · '+Number(h.lp||0).toLocaleString()+' LP</small></div></article>').join("")
    : '<div class="empty-achievements">This demonstration account has no verified personal journey record. Sample activity above is illustrative only.</div>';
  profile.querySelector(".follow-player").textContent="FOLLOW";
  profile.querySelector(".connect-player").textContent="SEND REQUEST";
  profile.querySelector(".message-player").textContent="MESSAGE";
  profile.querySelector(".follow-player").disabled=false;
  profile.querySelector(".connect-player").disabled=false;
  profile.classList.add("open")
}
 profile.querySelector(".profile-close").addEventListener("click",()=>profile.classList.remove("open"));
  profile.addEventListener("click",e=>{if(e.target===profile)profile.classList.remove("open")});
  profile.querySelector(".follow-player").addEventListener("click",async e=>{
   const button=e.currentTarget,person=profile.querySelector("h2").textContent;button.disabled=true;
   try{await window.godheadBackend.createRelationship(person,"follow");button.textContent="FOLLOWING ✓";profile.querySelector(".profile-milestone").textContent="You are now following "+person+"."}
   catch(error){profile.querySelector(".profile-milestone").textContent=error.message||"Sign in to follow this member.";button.disabled=false}
  });
  profile.querySelector(".connect-player").addEventListener("click",async()=>{
   const button=profile.querySelector(".connect-player"),person=profile.querySelector("h2").textContent;button.disabled=true;
   try{const result=await window.godheadBackend.createRelationship(person,"connection");button.textContent=result.status==="accepted"?"CONNECTED ✓":"REQUEST SENT ✓";profile.querySelector(".profile-milestone").textContent=result.status==="accepted"?"You are connected.":"Your connection request has been sent to "+person+"."}
   catch(error){profile.querySelector(".profile-milestone").textContent=error.message||"Sign in to send a connection request.";button.disabled=false}
  });
  profile.querySelector(".message-player").addEventListener("click",()=>{const person=profile.querySelector("h2").textContent;profile.classList.remove("open");window.openGodheadMessages(person)});
 const activity=[
  ["🏆","Challenge completed",0,"Just now"],["✨","Milestone reached",1,"2 min ago"],["🌟","Opportunity claimed",2,"5 min ago"],["💪","Journey continues",3,"8 min ago"],["🚀","Progress update",0,"12 min ago"]
 ];
 function renderFeed(){
  // The personal board is reserved for the three temporary Godhead prompts.
  // Resident milestones and profile-discovery activity do not belong here.
  feed.innerHTML="";
  feed.style.display="none";
 }

 // Personal profile: avatar is visible beside the member identity; the name and record
 // are shown only after a visitor opens the profile.
 const avatarChoices=["🧑🏽","👩🏽","🧔🏾","👩🏾‍🦱","👨🏿","👩🏻‍🦰","🧑🏾‍💼","👨🏻‍🦱","👩🏿","🧑🏻‍🎨","👨🏽‍🦰","👩🏼‍🚀","🧑🏿‍🚀","👩🏾‍💼","🧔🏻","👨🏾‍🎨"];
 const ownAvatarKey="lifeline-profile-avatar",ownNameKey="lifeline-profile-display-name";
 const readStore=(k,d)=>{try{return localStorage.getItem(k)||d}catch(e){return d}};
 const ownProfile=document.createElement("div");ownProfile.className="profile-overlay own-profile-overlay";ownProfile.id="ownLifelineProfile";
 ownProfile.innerHTML='<section class="profile-card own-profile-card"><button class="profile-close own-close" aria-label="Close">×</button><div class="own-profile-kicker">YOUR GODHEAD IDENTITY</div><button class="own-avatar-large" type="button" aria-label="Choose your avatar"></button><h2 class="own-profile-name"></h2><label class="own-name-label" for="ownDisplayName">DISPLAY NAME</label><input id="ownDisplayName" class="own-display-name" maxlength="32" placeholder="Choose the name people will see"><div class="avatar-picker-title">CHOOSE YOUR AVATAR</div><div class="avatar-picker"></div><div class="own-profile-stats"><div><b class="own-lp">0</b><small>LP BALANCE</small></div><div><b class="own-city">Haven City</b><small>CURRENT CITY</small></div><div><b class="own-steps">0</b><small>STEPS TAKEN</small></div></div><div class="achievement-heading progression-heading"><b>YOUR CITY PROGRESSION</b><small>THE FULL JOURNEY · ENTRY BALANCE AND DISTANCE TO GO</small></div><div class="own-city-progression"></div><div class="achievement-heading"><b>YOUR CITY MEDALS</b><small>EVERY ARRIVAL IS KEPT — INCLUDING RETURNS</small></div><div class="own-medal-list"></div><div class="achievement-heading history-heading"><b>YOUR JOURNEY HISTORY</b><small>RISES, RETURNS AND DEMOTIONS · ARRIVALS AND DEPARTURES ARE COUNTED</small></div><div class="own-journey-counts"></div><div class="own-history-list"></div><p class="own-demo-note">Your journey history and city medals are currently stored on this device.</p><button class="own-profile-done">SAVE PROFILE</button></section>';
 document.body.appendChild(ownProfile);

 // Private one-to-one messaging: persistent conversation list beside the active chat.
  const messagesLayer=document.createElement("div");messagesLayer.className="lifeline-messages-overlay";messagesLayer.id="lifelineMessages";
  messagesLayer.innerHTML='<section class="lifeline-messages-card"><header class="messages-main-header"><div><small>GODHEAD · PRIVATE</small><h2>Messages</h2></div><button type="button" class="messages-close" aria-label="Close messages">×</button></header><div class="messages-workspace"><aside class="messages-sidebar"><div class="messages-sidebar-title"><b>YOUR CHATS</b><small class="messages-chat-count">0 conversations</small><label class="messages-search-wrap"><span>⌕</span><input class="messages-search" type="search" placeholder="Find a conversation…" autocomplete="off" aria-label="Find a conversation"></label></div><div class="messages-thread-list"><div class="messages-loading">Your conversations will appear here.</div></div></aside><section class="messages-chat-pane"><div class="messages-chat-empty"><span>✉</span><b>Your conversations</b><p>Select a person from your chats to read and send private messages.</p></div></section></div></section>';
  document.body.appendChild(messagesLayer);
  const msgContent=messagesLayer.querySelector(".messages-chat-pane"),threadList=messagesLayer.querySelector(".messages-thread-list");
  let activeConversationId="",activeConversationPerson="",inboxCache=[];
  const escMsg=v=>String(v??"").replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
  const backend=()=>window.godheadBackend;
  messagesLayer.querySelector(".messages-search")?.addEventListener("input",renderThreadList);
  const messageTime=value=>{if(!value)return "";const d=new Date(value);if(Number.isNaN(d.getTime()))return "";const today=new Date();return d.toDateString()===today.toDateString()?d.toLocaleTimeString([],{hour:"numeric",minute:"2-digit"}):d.toLocaleDateString([],{month:"short",day:"numeric"});};
  function messageStatus(title,detail){
   threadList.innerHTML='<div class="messages-loading">'+escMsg(title)+'</div>';
   msgContent.innerHTML='<div class="messages-chat-empty"><span>✉</span><b>'+escMsg(title)+'</b><p>'+escMsg(detail||"Sign in to your Godhead account to use private messaging across devices.")+'</p></div>';
  }
  function renderThreadList(){
   messagesLayer.querySelector(".messages-chat-count").textContent=inboxCache.length+" "+(inboxCache.length===1?"conversation":"conversations");
   if(!inboxCache.length){threadList.innerHTML='<div class="messages-loading"><span>✉</span><b>No chats yet</b><small>When you message someone, your conversation will appear here.</small></div>';return;}
   threadList.innerHTML=inboxCache.map(t=>{
    const person=t.other?.display_name||"Godhead member",last=t.lastMessage,preview=last?((last.sender_user_id===t.currentUserId?"You: ":"")+last.body):"Conversation started";
    const unread=!!(last&&last.recipient_user_id===t.currentUserId&&!last.read_at);
    return '<button type="button" class="messages-thread'+(t.id===activeConversationId?" active":"")+'" data-conversation="'+escMsg(t.id)+'" data-person="'+escMsg(person)+'"><span class="thread-avatar">'+escMsg(t.other?.avatar||"👤")+'</span><span class="thread-copy"><b>'+escMsg(person)+'</b><small>'+escMsg(preview)+'</small></span><span class="thread-meta"><time>'+escMsg(messageTime(last?.created_at||t.last_message_at))+'</time>'+(unread?'<i>NEW</i>':'')+'</span></button>';
   }).join("");
   const query=(messagesLayer.querySelector(".messages-search")?.value||"").trim().toLowerCase();
   threadList.querySelectorAll(".messages-thread").forEach(button=>{const match=(button.dataset.person+" "+(button.querySelector(".thread-copy small")?.textContent||"")).toLowerCase().includes(query);button.hidden=!match;button.addEventListener("click",()=>openConversationById(button.dataset.conversation,button.dataset.person));});
  }
  async function renderMessageInbox(){
   if(!backend()){messageStatus("Connecting to Godhead…");return;}
   try{
    const user=await backend().getUser();
    if(!user){messageStatus("Sign in to use messages.","Your private conversations will appear here after you sign in.");return;}
    inboxCache=await backend().listInbox();
    inboxCache=inboxCache.map(t=>({...t,currentUserId:user.id})).sort((a,b)=>new Date(b.lastMessage?.created_at||b.last_message_at||b.created_at||0)-new Date(a.lastMessage?.created_at||a.last_message_at||a.created_at||0));
    renderThreadList();
    if(activeConversationId){
     const active=inboxCache.find(t=>t.id===activeConversationId);
     if(active){activeConversationPerson=active.other?.display_name||activeConversationPerson;return;}
     activeConversationId="";activeConversationPerson="";
    }
    msgContent.innerHTML='<div class="messages-chat-empty"><span>✉</span><b>Your conversations</b><p>Select a person from your chats to read and send private messages.</p></div>';
   }catch(error){messageStatus(error.message||"Unable to load messages.");}
  }
  async function openConversationById(id,person){
   activeConversationId=id;activeConversationPerson=person||"Godhead member";renderThreadList();
   msgContent.innerHTML='<div class="messages-chat-empty"><span>◌</span><b>Opening conversation…</b><p>Loading your private messages.</p></div>';
   try{
    const user=await backend().getUser();
    if(!user)throw new Error("Sign in to use private messages.");
    window.godheadCurrentUserId=user.id;
    const messages=await backend().getConversationMessages(id);
    await backend().markConversationRead(id);
    msgContent.innerHTML='<header class="conversation-head"><span class="conversation-avatar">'+escMsg(inboxCache.find(t=>t.id===id)?.other?.avatar||"👤")+'</span><div><b>'+escMsg(activeConversationPerson)+'</b><small>PRIVATE CONVERSATION</small></div><span class="conversation-secure">PRIVATE</span></header><div class="conversation-messages">'+(messages.map(m=>'<div class="message-line '+(m.sender_user_id===user.id?"mine":"theirs")+'"><div class="message-bubble">'+escMsg(m.body)+'</div><time>'+escMsg(messageTime(m.created_at))+'</time></div>').join("")||'<div class="messages-chat-empty compact"><b>No messages yet</b><p>Send the first message to start this conversation.</p></div>')+'</div><form class="message-compose"><input name="message" maxlength="4000" placeholder="Write a message…" autocomplete="off" required><button type="submit" aria-label="Send message">➤</button></form>';
    renderThreadList();
    msgContent.querySelector(".message-compose").addEventListener("submit",async e=>{
     e.preventDefault();const field=e.currentTarget.elements.message,text=field.value.trim();if(!text)return;
     const send=e.currentTarget.querySelector("button");send.disabled=true;
     try{await backend().sendMessage(id,text);await openConversationById(id,activeConversationPerson);await renderMessageInbox();}
     catch(error){send.disabled=false;field.placeholder=error.message||"Message could not be sent";}
    });
    const scroller=msgContent.querySelector(".conversation-messages");if(scroller)scroller.scrollTop=scroller.scrollHeight;
    refreshGodheadBadges();
   }catch(error){msgContent.innerHTML='<div class="messages-chat-empty"><span>!</span><b>Could not open this chat</b><p>'+escMsg(error.message||"Please try again.")+'</p><button type="button" class="messages-retry">RETRY</button></div>';msgContent.querySelector(".messages-retry")?.addEventListener("click",()=>openConversationById(id,activeConversationPerson));}
  }
  async function openConversation(person){
   messagesLayer.classList.add("open");
   if(!backend()){messageStatus("Connecting to Godhead…");return;}
   try{
    const result=await backend().openConversation(person);
    activeConversationId=result.conversation.id;activeConversationPerson=person;
    await renderMessageInbox();
    await openConversationById(result.conversation.id,person);
   }catch(error){messageStatus(error.message||"Unable to start this conversation.");}
  }
  window.openGodheadMessages=person=>{document.querySelectorAll(".profile-overlay.open,.own-profile-overlay.open").forEach(layer=>layer.classList.remove("open"));document.querySelector("#notificationDrawer")?.classList.remove("open");messagesLayer.classList.add("open");if(person)openConversation(String(person));else renderMessageInbox();};
  document.addEventListener("click",event=>{const trigger=event.target.closest("[data-message-to]");if(!trigger)return;event.preventDefault();const person=trigger.getAttribute("data-message-to");if(person)window.openGodheadMessages(person);});
  async function refreshGodheadBadges(){
   let counts={messages:0,notifications:0};
   try{if(backend())counts=await backend().getUnreadCounts()}catch(error){}
   const msgButton=$("messagesBtn"),noticeButton=$("notificationsBtn");
   if(msgButton){let badge=msgButton.querySelector(".godhead-unread");if(!badge){badge=document.createElement("b");badge.className="godhead-unread";msgButton.appendChild(badge)}badge.textContent=counts.messages?String(counts.messages):"";badge.hidden=!counts.messages}
   const localNotifications=Number(window.godheadLocalNotificationCount?.()||0),totalNotifications=(counts.notifications||0)+localNotifications;
   if(noticeButton){let badge=noticeButton.querySelector(".godhead-unread");if(!badge){badge=document.createElement("b");badge.className="godhead-unread";noticeButton.appendChild(badge)}badge.textContent=totalNotifications?String(totalNotifications):"";badge.hidden=!totalNotifications}
  }
  window.refreshGodheadBadges=refreshGodheadBadges;
  window.addEventListener("godhead:auth-ready",refreshGodheadBadges);
  window.addEventListener("godhead:realtime-update",event=>{
   refreshGodheadBadges();
   if(!messagesLayer.classList.contains("open"))return;
   if(activeConversationId){
    const person=msgContent.querySelector(".conversation-head b")?.textContent||"Godhead member";
    openConversationById(activeConversationId,person);
   }else renderMessageInbox();
  });
  messagesLayer.querySelector(".messages-close").addEventListener("click",()=>messagesLayer.classList.remove("open"));
  messagesLayer.addEventListener("click",e=>{if(e.target===messagesLayer)messagesLayer.classList.remove("open")});
  window.addEventListener("lifeline:open-messages",event=>window.openGodheadMessages(event.detail?.person||""));
  const drawer=$("notificationDrawer"),menu=$("menuBtn");
 const avatarTrigger=document.createElement("button");avatarTrigger.className="icon own-avatar-trigger";avatarTrigger.type="button";avatarTrigger.title="Your profile";avatarTrigger.setAttribute("aria-label","Open your profile");avatarTrigger.textContent=readStore(ownAvatarKey,"🧑🏽");menu?.parentNode?.insertBefore(avatarTrigger,menu);
 if(drawer){const profileEntry=document.createElement("button");profileEntry.className="drawer-profile-entry";profileEntry.type="button";profileEntry.textContent="👤  OPEN MY PROFILE";drawer.appendChild(profileEntry);profileEntry.addEventListener("click",()=>{drawer.classList.remove("open");openOwnProfile()})}
 function record(){return window.getLifelineJourneyRecord?window.getLifelineJourneyRecord():{achievements:[],history:[],lp:0,steps:0,city:current().name}}
 function openOwnProfile(){
  const r=record(),name=readStore(ownNameKey,"");
  ownProfile.querySelector(".own-avatar-large").textContent=readStore(ownAvatarKey,"🧑🏽");
  ownProfile.querySelector(".own-profile-name").textContent=name||"Your profile";
  ownProfile.querySelector("#ownDisplayName").value=name;
  ownProfile.querySelector(".own-lp").textContent=Number(r.lp||0).toLocaleString();
  ownProfile.querySelector(".own-city").textContent=r.city||current().name;
  ownProfile.querySelector(".own-steps").textContent=Number(r.steps||0).toLocaleString();
  const progression=window.getLifelineProgression?window.getLifelineProgression():{cities:[],lp:r.lp||0};
  ownProfile.querySelector(".own-city-progression").innerHTML=progression.cities.map(city=>`<article class="progress-city ${city.reached?"reached":""} ${city.name===progression.current?"active":""}"><span class="progress-rank">${city.reached?"✓":city.level}</span><div class="progress-city-copy"><b>${esc(city.name)}</b><small>ENTRY · ${Number(city.threshold).toLocaleString()} LP</small></div><strong>${city.reached?"REACHED":Number(city.remaining).toLocaleString()+" LP TO GO"}</strong></article>`).join("");
  ownProfile.querySelector(".avatar-picker").innerHTML=avatarChoices.map((a,i)=>'<button type="button" class="avatar-choice" data-avatar-index="'+i+'" aria-label="Choose avatar '+(i+1)+'">'+a+'</button>').join("");
  ownProfile.querySelectorAll(".avatar-choice").forEach((b,i)=>{b.classList.toggle("selected",b.textContent===readStore(ownAvatarKey,"🧑🏽"));b.addEventListener("click",()=>{ownProfile.querySelector(".own-avatar-large").textContent=b.textContent;ownProfile.querySelectorAll(".avatar-choice").forEach(x=>x.classList.toggle("selected",x===b))})});
  const medals=r.achievements||[];
  ownProfile.querySelector(".own-medal-list").innerHTML=medals.length?medals.map((m,i)=>'<article class="own-medal"><span class="medal-emblem">🏅</span><div><b>'+esc(m.title||m.city+" Arrival Medal")+'</b><small>'+esc(m.city)+' · '+(m.returnVisit?"RETURN ARRIVAL":"FIRST RECORDED ARRIVAL")+' · '+new Date(m.date).toLocaleDateString()+'</small></div><strong>#'+(medals.length-i)+'</strong></article>').join(""):'<div class="empty-achievements">Your first city medal will appear here when you reach a new city.</div>';
  const history=r.history||[];
  const arrivals=history.filter(h=>h.type==="arrival"),departures=history.filter(h=>h.type==="descent");
  ownProfile.querySelector(".own-journey-counts").textContent=arrivals.length+" total city arrivals · "+departures.length+" total city departures";
  ownProfile.querySelector(".own-history-list").innerHTML=history.length?history.slice(0,30).map(h=>'<article class="own-history-item"><span>'+(h.type==="descent"?"↘":"🏙️")+'</span><div><b>'+(h.type==="descent"?"Journey moved down to "+esc(h.city):"Reached "+esc(h.city))+'</b><small>From '+esc(h.from||"the previous stage")+' · '+new Date(h.date).toLocaleDateString()+' · '+Number(h.lp||0).toLocaleString()+' LP</small></div></article>').join(""):'<div class="empty-achievements">Your city rises and returns will be recorded here.</div>';
  ownProfile.classList.add("open");
 }
 avatarTrigger.addEventListener("click",openOwnProfile);
 ownProfile.querySelector(".own-close").addEventListener("click",()=>ownProfile.classList.remove("open"));
 ownProfile.addEventListener("click",e=>{if(e.target===ownProfile)ownProfile.classList.remove("open")});
 ownProfile.querySelector(".own-profile-done").addEventListener("click",()=>{
  const chosen=ownProfile.querySelector(".own-avatar-large").textContent;
  const name=ownProfile.querySelector("#ownDisplayName").value.trim();
  try{localStorage.setItem(ownAvatarKey,chosen);if(name)localStorage.setItem(ownNameKey,name);else localStorage.removeItem(ownNameKey)}catch(e){}
  avatarTrigger.textContent=chosen;ownProfile.querySelector(".own-profile-name").textContent=name||"Your profile";ownProfile.classList.remove("open");
 });
 makeHomeScene();layoutExplore();paintCityActivity();paintPersonalCityEvent();renderFeed();
 // Explore nodes use percentage positioning and responsive CSS; rebuilding the whole
 // city map on every resize caused expensive DOM churn during navigation and score updates.
 // Interactive districts: the city itself responds, not only its controls.
 function bindCityBlocks(){
  scene.querySelectorAll(".real-block").forEach((block,i)=>{
   block.setAttribute("role","button");block.setAttribute("tabindex","0");
   block.setAttribute("aria-label","Explore "+(block.querySelector(".block-label")?.textContent||"city district"));
   const activate=()=>{scene.querySelectorAll(".real-block").forEach(x=>x.classList.remove("district-active"));block.classList.add("district-active");const name=block.querySelector(".block-label")?.textContent||"City district";const status=$("homeStatusText");if(status)status.textContent=name+" · DISTRICT OPEN · Tap another neighbourhood to explore.";const sub=$("homeStatusSub");if(sub)sub.textContent="PUBLIC PLACES · RESIDENT ACTIVITY · CITY ROUTES";};
   block.addEventListener("click",activate);block.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();activate()}});
  });
 }
 bindCityBlocks();
 // Live score moments are tappable and open a useful explanation.
 const liveLayer=document.querySelector("#homeCity .city-live-reactions");
 if(liveLayer)liveLayer.style.pointerEvents="none";
 // Independent live city layer: score and milestone reactions float above the architecture.
 const homeSky=document.querySelector("#homeCity .home-sky");
 if(ARTIFICIAL_ACCOUNTS_ENABLED&&homeSky&&!homeSky.querySelector(".city-live-reactions")){
  const live=document.createElement("div");live.className="city-live-reactions";live.setAttribute("aria-label","Live resident score activity");live.style.pointerEvents="none";homeSky.appendChild(live);
  // My City holds no more than 20 posts, placed at varied, collision-checked locations.
  const showMoment=()=>{
   if(document.hidden||!document.body.classList.contains("view-home"))return;
   const active=[...live.querySelectorAll(".city-live-reaction.visible")];
   if(active.length>=8)return;
   const gain=Math.random()<.58,kind=gain?"gain":"loss",player=makeDemoMoment(current().name,kind);if(player.amount<20000)return;
   const value=(gain?"+":"−")+player.amount.toLocaleString("en-US")+" LP";
   const bounds=live.getBoundingClientRect();let pos=null;
   for(let attempt=0;attempt<50&&!pos;attempt++){
    const x=22+Math.random()*56,y=20+Math.random()*62,w=150,h=34;
    const left=bounds.left+bounds.width*x/100-w/2,top=bounds.top+bounds.height*y/100-h/2;
    if(!active.some(el=>{const r=el.getBoundingClientRect();return left<r.right+12&&left+w>r.left-12&&top<r.bottom+10&&top+h>r.top-10}))pos=[x,y];
   }
   if(!pos)return;
   const playerIndex=activityProfiles.indexOf(player),el=document.createElement("button");
   el.type="button";el.className="city-live-reaction"+(gain?"":" loss");el.dataset.playerIndex=String(playerIndex);
   el.style.pointerEvents="auto";el.style.cursor="pointer";el.style.left=pos[0]+"%";el.style.top=pos[1]+"%";
   el.classList.add(pos[0]<18?"edge-left":pos[0]>80?"edge-right":"edge-center");
   el.innerHTML='<span class="avatar">'+player.avatar+'</span><b>'+value+'</b>';
   el.title=player.name+" · "+player.city+" · illustrative city activity";
   el.addEventListener("click",()=>openMember(playerIndex));live.appendChild(el);
   requestAnimationFrame(()=>el.classList.add("visible"));
   setTimeout(()=>{el.classList.remove("visible");setTimeout(()=>el.remove(),350)},15000);
  };
setTimeout(showMoment,800);setTimeout(showMoment,1100);setTimeout(showMoment,1400);
  setInterval(showMoment,2400);
 }
 const reactions=$("reactions");
 if(ARTIFICIAL_ACCOUNTS_ENABLED&&reactions){
  reactions.style.pointerEvents="none";
  const bind=el=>{if(el.dataset.memberBound)return;el.dataset.memberBound="1";el.style.pointerEvents="auto";el.style.cursor="pointer";el.addEventListener("click",()=>openMember(Number(el.dataset.playerIndex||0)))};
  const activityLabels=[
   {label:"CHALLENGE WON",kind:"gain"},{label:"SKILL TRIAL COMPLETED",kind:"gain"},
   {label:"CONTRACT REWARD",kind:"gain"},{label:"MILESTONE REACHED",kind:"gain"},
   {label:"OPPORTUNITY CLAIMED",kind:"gain"},{label:"JOURNEY SETBACK",kind:"loss"},
   {label:"CHALLENGE PENALTY",kind:"loss"},{label:"SERVICE COST",kind:"loss"},
   {label:"ROUTE DISRUPTION",kind:"loss"},{label:"RECOVERY EXPENSE",kind:"loss"}
  ];
  const MAX_PER_CITY=5;
  let reactionIndex=0;
  const showExploreReaction=()=>{
   if(document.hidden||!document.body.classList.contains("view-explore"))return;
   const nodes=[...document.querySelectorAll("#exploreWorld .city-node")];
   if(!nodes.length)return;
   const node=nodes[reactionIndex%nodes.length],city=node.dataset.city;
   const visibleForCity=[...reactions.querySelectorAll(".reaction.visible")].filter(el=>el.dataset.city===city);
   if(visibleForCity.length>=MAX_PER_CITY){reactionIndex++;return}
   const mapRect=reactions.getBoundingClientRect(),nodeRect=node.getBoundingClientRect();
   const cx=nodeRect.left-mapRect.left+nodeRect.width/2,cy=nodeRect.top-mapRect.top+nodeRect.height/2;
   const offsets=[[-72,-48],[72,-48],[-72,48],[72,48],[0,-66],[0,66],[-96,0],[96,0]];
   const occupied=[...reactions.querySelectorAll(".reaction")].map(el=>el.getBoundingClientRect());
   const otherCities=nodes.filter(n=>n!==node).map(n=>n.getBoundingClientRect());
   const fits=p=>{
    const left=mapRect.left+p.x-64,right=mapRect.left+p.x+64,top=mapRect.top+p.y-16,bottom=mapRect.top+p.y+16;
    return left>=mapRect.left+4&&right<=mapRect.right-4&&top>=mapRect.top+4&&bottom<=mapRect.bottom-4&&
     !occupied.some(r=>left<r.right+8&&right>r.left-8&&top<r.bottom+8&&bottom>r.top-8)&&
     !otherCities.some(r=>left<r.right+2&&right>r.left-2&&top<r.bottom+2&&bottom>r.top-2);
   };
   let slot=offsets.map(([dx,dy])=>({x:cx+dx,y:cy+dy})).find(fits);
   if(!slot){
    const safeX=Math.max(68,Math.min(mapRect.width-68,cx)),safeY=Math.max(18,Math.min(mapRect.height-18,cy+nodeRect.height/2+24));
    const fallback=[{x:safeX,y:safeY},{x:safeX,y:Math.max(18,cy- nodeRect.height/2-24)},{x:Math.max(68,Math.min(mapRect.width-68,cx+76)),y:safeY},{x:Math.max(68,Math.min(mapRect.width-68,cx-76)),y:safeY}];
    slot=fallback.find(fits);
   }
   if(!slot){reactionIndex++;return}
   const event=activityLabels[Math.floor(Math.random()*activityLabels.length)];
   const player=makeDemoMoment(city,event.kind),playerIndex=activityProfiles.indexOf(player);if(player.amount<20000){reactionIndex++;return;}
   const value=(event.kind==="gain"?"+":"−")+player.amount.toLocaleString("en-US")+" LP";
   const el=document.createElement("div");el.className="reaction"+(event.kind==="loss"?" loss":"");
   el.dataset.city=city;el.dataset.playerIndex=String(playerIndex);
   el.style.left=slot.x+"px";el.style.top=slot.y+"px";
   el.innerHTML='<span class="avatar">'+player.avatar+'</span><b>'+value+'</b>';
   el.title=player.name+" · "+city+" · "+event.label+" · illustrative city activity";
   reactions.appendChild(el);bind(el);
   requestAnimationFrame(()=>el.classList.add("visible"));
   const life=5200;
   setTimeout(()=>{el.classList.remove("visible");setTimeout(()=>el.remove(),550)},life);
   reactionIndex++;
  };
  setTimeout(showExploreReaction,700);
  setInterval(showExploreReaction,1100);
  reactions.querySelectorAll(".reaction").forEach(bind);
  new MutationObserver(records=>records.forEach(r=>r.addedNodes.forEach(n=>{if(n.nodeType===1&&n.classList.contains("reaction"))bind(n)}))).observe(reactions,{childList:true});
 }
 const label=$("citylabel");let observedCity=cityForName();if(label)new MutationObserver(()=>{const nextCity=cityForName();if(nextCity===observedCity)return;observedCity=nextCity;makeHomeScene();bindCityBlocks();renderFeed()}).observe(label,{childList:true,subtree:true,characterData:true});
 // Keep the seven .city map nodes: index.html attaches their tap handlers after this script loads.
 const credits=$("credits")?.closest(".metric");if(credits){credits.style.cursor="pointer";credits.setAttribute("role","button");credits.setAttribute("tabindex","0");credits.addEventListener("click",()=>document.getElementById("stepCreditPanel")?.classList.add("open"))}
 window.openLifelineCityExplorer=openExplorer;
})();