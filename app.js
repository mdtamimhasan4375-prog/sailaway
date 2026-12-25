"use strict";
/* SailAway Rentals — yacht & boat charter across Bangladesh */
const PORTS=[
 {id:"coxsbazar",name:"Cox's Bazar",jetty:"Kolatoli Jetty, Marine Drive",region:"Bay of Bengal coast",img:"images/hero.jpg",desc:"Our home marina on the world's longest natural sea beach. Dawn departures for Moheshkhali, sunset cruises along Marine Drive and full-day runs to the coral island.",facilities:["Fuel dock","Fresh-water & ice","Changing rooms","Secure parking","Café & waiting lounge"]},
 {id:"saintmartin",name:"Saint Martin",jetty:"West Beach Jetty, Saint Martin Island",region:"Coral island, Bay of Bengal",img:"images/sea-turquoise.jpg",desc:"Turquoise water, coral gardens and Chera Dwip sandbars. Snorkelling charters leave on the morning tide and return before the evening ferry rush.",facilities:["Snorkel gear hire","Life-jacket station","Fresh coconut stalls","Guide desk"]},
 {id:"kuakata",name:"Kuakata",jetty:"Kuakata Sea Beach Jetty",region:"Patuakhali coast",img:"images/sunset-boat.jpg",desc:"The beach where you watch both sunrise and sunset over the sea. Ideal for golden-hour cruises, Gangamati forest trips and quiet fishing mornings.",facilities:["Ticket counter","Life-jacket station","Tea stalls","Parking"]},
 {id:"mongla",name:"Mongla · Sundarbans",jetty:"Mongla Port Jetty, Bagerhat",region:"Sundarbans gateway",img:"images/houseboat-river.jpg",desc:"Gateway to the Sundarbans mangrove forest. Multi-day houseboat and launch charters to Kotka, Hiron Point and Dublar Char with forest permits arranged.",facilities:["Permit desk","Provisioning","Fuel dock","Guide & cook hire"]},
 {id:"barisal",name:"Barisal",jetty:"Barisal Launch Ghat, Kirtankhola River",region:"River delta",img:"images/sampan-long.jpg",desc:"Float through the Venice of Bengal — floating guava markets, narrow canals and riverside villages aboard traditional wooden boats and houseboats.",facilities:["Provisioning","Fresh-water","Waiting lounge","Parking"]},
 {id:"rangamati",name:"Rangamati · Kaptai Lake",jetty:"Rangamati Boat Ghat, Reserve Bazar",region:"Chittagong Hill Tracts",img:"images/houseboat-cabin.jpg",desc:"Emerald lake water ringed by green hills. Cruises to Shuvolong Falls, Rajban Bihar and the hanging bridge, with lakeside picnic stops.",facilities:["Ticket counter","Life-jacket station","Guide desk","Parking"]},
 {id:"chattogram",name:"Chattogram · Patenga",jetty:"Patenga Sea Beach Jetty",region:"Karnaphuli river mouth",img:"images/port-city.jpg",desc:"Harbour cruises past ocean-going ships, the Karnaphuli estuary and Patenga beach — a favourite for corporate evenings and family celebrations.",facilities:["Fuel dock","Catering loading","Secure parking","Waiting lounge"]},
 {id:"teknaf",name:"Teknaf",jetty:"Teknaf Jetty, Naf River",region:"Naf River & Shah Porir Dwip",img:"images/fishing-blue.jpg",desc:"Calm river cruising along the Naf, mangrove edges and Shah Porir Dwip, with the Teknaf hills on one side and Myanmar's ranges on the other.",facilities:["Life-jacket station","Guide desk","Tea stalls"]}
];
const portName=id=>(PORTS.find(p=>p.id===id)||{}).name||id;
/* rates in BDT: hour / half-day (4h) / sunset (2.5h) / full-day (8h) / multi-day per day */
const BOATS=[
 {id:"bay-royale",name:"Bay Royale",type:"Motor Yacht",port:"coxsbazar",img:"images/motor-superyacht.jpg",gal:["images/motor-superyacht.jpg","images/motor-marina.jpg","images/hero.jpg"],len:72,cap:30,cabins:4,crew:5,year:2022,rating:4.9,reviews:214,hour:28000,half:85000,sunset:62000,full:145000,multi:165000,deposit:60000,amen:["Flybridge lounge","Air-conditioned salon","Sun deck & jacuzzi","Bluetooth sound system","Fishing gear","Snorkelling sets","Life jackets for all","Onboard chef galley"],occ:["Wedding","Corporate","Birthday","Luxury"],desc:"Our flagship motor yacht for grand celebrations on the Bay of Bengal. Four en-suite cabins, a shaded flybridge and a crew of five who handle everything from the welcome drinks to the sunset anchorage off Himchari."},
 {id:"sagar-kanya",name:"Sagar Kanya",type:"Motor Yacht",port:"chattogram",img:"images/motor-cliff.jpg",gal:["images/motor-cliff.jpg","images/motor-marina.jpg","images/port-city.jpg"],len:58,cap:22,cabins:3,crew:4,year:2021,rating:4.8,reviews:167,hour:21000,half:64000,sunset:47000,full:108000,multi:122000,deposit:45000,amen:["Air-conditioned salon","Sun deck","Sound system","Fishing gear","Life jackets for all","Catering galley"],occ:["Corporate","Birthday","Family","Luxury"],desc:"A sleek harbour yacht made for Chattogram evenings — cruise past the anchored ships at Patenga, dine on the aft deck and watch the port lights come on across the Karnaphuli."},
 {id:"neel-tara",name:"Neel Tara",type:"Motor Yacht",port:"coxsbazar",img:"images/motor-cruiser.jpg",gal:["images/motor-cruiser.jpg","images/hero.jpg","images/sunset-boat.jpg"],len:46,cap:16,cabins:2,crew:3,year:2020,rating:4.7,reviews:189,hour:15000,half:46000,sunset:34000,full:78000,multi:88000,deposit:30000,amen:["Air-conditioned cabin","Shaded aft deck","Sound system","Snorkelling sets","Life jackets for all"],occ:["Family","Birthday","Honeymoon"],desc:"The perfect family cruiser for Moheshkhali day trips and Marine Drive sunset runs. Comfortable seating for sixteen, a cool cabin for midday naps and a captain who knows every quiet cove."},
 {id:"hawa-badal",name:"Hawa Badal",type:"Sailing Yacht",port:"saintmartin",img:"images/sail-sunset.jpg",gal:["images/sail-sunset.jpg","images/sail-turquoise.jpg","images/sea-turquoise.jpg"],len:42,cap:10,cabins:3,crew:2,year:2019,rating:4.9,reviews:243,hour:9000,half:28000,sunset:21000,full:48000,multi:54000,deposit:20000,amen:["Three cabins","Snorkelling sets","Paddle board","Sound system","Life jackets for all","Fishing lines"],occ:["Honeymoon","Family","Luxury"],desc:"Sail the turquoise shallows of Saint Martin under full canvas. Anchor off Chera Dwip for snorkelling over coral gardens, then drift home as the sky turns gold."},
 {id:"meghna-breeze",name:"Meghna Breeze",type:"Sailing Yacht",port:"kuakata",img:"images/sail-calm.jpg",gal:["images/sail-calm.jpg","images/sail-dusk.jpg","images/sunset-boat.jpg"],len:38,cap:8,cabins:2,crew:2,year:2018,rating:4.6,reviews:118,hour:7000,half:22000,sunset:16500,full:38000,multi:43000,deposit:15000,amen:["Two cabins","Fishing lines","Sound system","Life jackets for all"],occ:["Honeymoon","Family","Fishing"],desc:"A gentle classic sloop for Kuakata's famous sunrise-and-sunset sea. Best enjoyed with a slow breakfast on deck and nowhere in particular to be."},
 {id:"taranga",name:"Taranga",type:"Sailing Yacht",port:"coxsbazar",img:"images/sail-evening.jpg",gal:["images/sail-evening.jpg","images/sail-sunset.jpg","images/hero.jpg"],len:50,cap:12,cabins:3,crew:3,year:2021,rating:4.8,reviews:156,hour:11500,half:35000,sunset:26000,full:60000,multi:68000,deposit:25000,amen:["Three cabins","Air-conditioned salon","Paddle boards","Snorkelling sets","Sound system","Life jackets for all"],occ:["Luxury","Honeymoon","Corporate"],desc:"Fifty feet of quiet luxury out of Cox's Bazar. Sail to Sonadia Island for a beach picnic, swim off the stern ladder and return under a sky full of stars."},
 {id:"probaho",name:"Probaho",type:"Catamaran",port:"saintmartin",img:"images/catamaran-sail.jpg",gal:["images/catamaran-sail.jpg","images/catamaran-aerial.jpg","images/sea-turquoise.jpg"],len:45,cap:20,cabins:4,crew:3,year:2022,rating:4.9,reviews:198,hour:16000,half:49000,sunset:36000,full:84000,multi:95000,deposit:35000,amen:["Trampoline net deck","Four cabins","Snorkelling sets","Kayaks","Sound system","Life jackets for all"],occ:["Family","Corporate","Birthday","Luxury"],desc:"A wide, stable catamaran that barely heels — ideal for groups who want space to spread out, sunbathe on the net deck and swim in Saint Martin's clearest water."},
 {id:"jol-pori",name:"Jol Pori",type:"Catamaran",port:"rangamati",img:"images/catamaran-dark.jpg",gal:["images/catamaran-dark.jpg","images/catamaran-aerial.jpg","images/houseboat-cabin.jpg"],len:40,cap:18,cabins:2,crew:2,year:2020,rating:4.7,reviews:132,hour:11000,half:34000,sunset:25000,full:58000,multi:65000,deposit:22000,amen:["Open lounge deck","Kayaks","Sound system","Life jackets for all","Picnic tables"],occ:["Family","Corporate","Birthday"],desc:"Glide across Kaptai Lake's glassy water to Shuvolong Falls. Plenty of deck for a family picnic, kayaks for the brave and hills in every direction."},
 {id:"bijli",name:"Bijli",type:"Speedboat",port:"coxsbazar",img:"images/speed-aerial.jpg",gal:["images/speed-aerial.jpg","images/speed-wake.jpg","images/hero.jpg"],len:28,cap:8,cabins:0,crew:1,year:2023,rating:4.8,reviews:312,hour:6500,half:19000,sunset:14000,full:32000,multi:36000,deposit:10000,amen:["Twin 200hp engines","Canopy shade","Life jackets for all","Dry storage","Bluetooth speaker"],occ:["Family","Adventure","Fishing"],desc:"Cox's Bazar to Moheshkhali in twenty-five thrilling minutes. Bijli is our island-hopper for beach picnics, quick transfers and pure speed on open water."},
 {id:"dhumketu",name:"Dhumketu",type:"Speedboat",port:"teknaf",img:"images/speed-night.jpg",gal:["images/speed-night.jpg","images/speed-trail.jpg","images/fishing-blue.jpg"],len:30,cap:10,cabins:0,crew:1,year:2022,rating:4.6,reviews:141,hour:7000,half:20500,sunset:15000,full:34500,multi:39000,deposit:10000,amen:["Twin engines","Canopy shade","Life jackets for all","Fishing rod holders"],occ:["Adventure","Fishing","Family"],desc:"Run the Naf River to Shah Porir Dwip and back before lunch, or chase the sunset along the Teknaf coast with the hills turning purple behind you."},
 {id:"shapla",name:"Shapla",type:"Speedboat",port:"rangamati",img:"images/speed-trail.jpg",gal:["images/speed-trail.jpg","images/speed-wake.jpg","images/houseboat-cabin.jpg"],len:26,cap:7,cabins:0,crew:1,year:2021,rating:4.7,reviews:176,hour:5500,half:16500,sunset:12000,full:28000,multi:31500,deposit:8000,amen:["Canopy shade","Life jackets for all","Dry storage","Bluetooth speaker"],occ:["Family","Adventure"],desc:"Zip between Rangamati's lake islands, swim at quiet beaches and still make it back for the hanging bridge at golden hour."},
 {id:"bonolota",name:"Bonolota",type:"Houseboat",port:"mongla",img:"images/houseboat-river.jpg",gal:["images/houseboat-river.jpg","images/houseboat-canal.jpg","images/sampan-long.jpg"],len:65,cap:24,cabins:6,crew:6,year:2019,rating:4.8,reviews:203,hour:12000,half:38000,sunset:28000,full:65000,multi:72000,deposit:30000,amen:["Six cabins","Rooftop deck","Full galley & cook","Forest guide","Life jackets for all","Generator & fans"],occ:["Family","Corporate","Adventure"],desc:"Three slow days through the Sundarbans aboard a floating lodge — Kotka watchtower at dawn, deer on the mudflats, and dinners of river fish under a huge sky."},
 {id:"kirtankhola",name:"Kirtankhola",type:"Houseboat",port:"barisal",img:"images/houseboat-canal.jpg",gal:["images/houseboat-canal.jpg","images/sampan-fleet.jpg","images/sampan-long.jpg"],len:55,cap:20,cabins:4,crew:4,year:2018,rating:4.6,reviews:97,hour:9000,half:28000,sunset:20500,full:48000,multi:54000,deposit:20000,amen:["Four cabins","Rooftop deck","Full galley & cook","Life jackets for all","Bicycles on board"],occ:["Family","Corporate"],desc:"Drift Barisal's canals past floating guava markets and riverside villages. Stop wherever looks interesting — the kettle is always on."},
 {id:"paharika",name:"Paharika",type:"Houseboat",port:"rangamati",img:"images/houseboat-cabin.jpg",gal:["images/houseboat-cabin.jpg","images/catamaran-dark.jpg","images/sunset-boat.jpg"],len:48,cap:14,cabins:3,crew:3,year:2020,rating:4.7,reviews:121,hour:8500,half:26000,sunset:19000,full:45000,multi:50000,deposit:18000,amen:["Three cabins","Sun deck","Galley & cook","Kayaks","Life jackets for all"],occ:["Family","Honeymoon"],desc:"Wake up anchored in a quiet Kaptai Lake cove, mist on the water and hills all around. Our most-loved overnight escape in the Hill Tracts."},
 {id:"ilish-rani",name:"Ilish Rani",type:"Fishing Boat",port:"kuakata",img:"images/fishing-boat.jpg",gal:["images/fishing-boat.jpg","images/fishing-vessel.jpg","images/sunset-boat.jpg"],len:36,cap:12,cabins:1,crew:3,year:2017,rating:4.5,reviews:88,hour:4500,half:14000,sunset:10500,full:24000,multi:27000,deposit:8000,amen:["Rods & tackle included","Bait provided","Fish finder","Shaded deck","Life jackets for all","Ice box"],occ:["Fishing","Family","Adventure"],desc:"A working Kuakata fishing boat with a captain who has read these waters for thirty years. Rods, bait and local knowledge included — you bring the patience."},
 {id:"dingi-bahar",name:"Dingi Bahar",type:"Traditional Sampan",port:"barisal",img:"images/sampan-wooden.jpg",gal:["images/sampan-wooden.jpg","images/sampan-fleet.jpg","images/sampan-long.jpg"],len:32,cap:10,cabins:0,crew:2,year:2016,rating:4.8,reviews:264,hour:2500,half:7500,sunset:5500,full:13000,multi:15000,deposit:4000,amen:["Hand-built wooden hull","Canopy shade","Cushioned seating","Life jackets for all","Tea & snacks on request"],occ:["Family","Honeymoon","Fishing"],desc:"A hand-built wooden sampan poled and sailed the traditional way through Barisal's green canals. Slow, silent and utterly charming at sunset."},
 {id:"nouka-bilas",name:"Nouka Bilas",type:"Traditional Sampan",port:"teknaf",img:"images/sampan-long.jpg",gal:["images/sampan-long.jpg","images/sampan-wooden.jpg","images/fishing-blue.jpg"],len:34,cap:12,cabins:0,crew:2,year:2015,rating:4.6,reviews:149,hour:2800,half:8500,sunset:6200,full:14500,multi:16500,deposit:4000,amen:["Traditional sail","Canopy shade","Cushioned seating","Life jackets for all"],occ:["Family","Honeymoon"],desc:"Sail the Naf River under a traditional triangular sail, past mangrove edges and fishing villages, with Myanmar's hills across the water."},
 {id:"coral-queen",name:"Coral Queen",type:"Motor Yacht",port:"saintmartin",img:"images/motor-marina.jpg",gal:["images/motor-marina.jpg","images/sea-turquoise.jpg","images/catamaran-aerial.jpg"],len:52,cap:18,cabins:3,crew:4,year:2021,rating:4.8,reviews:175,hour:17500,half:53000,sunset:39000,full:90000,multi:101000,deposit:38000,amen:["Air-conditioned salon","Sun deck","Snorkelling sets","Glass-bottom viewing panel","Sound system","Life jackets for all"],occ:["Luxury","Family","Corporate"],desc:"Saint Martin's most comfortable day yacht, with a glass viewing panel over the coral gardens and a sun deck made for long, lazy afternoons."}
];
const ITINERARIES=[
 {id:"moheshkhali-day",name:"Moheshkhali & Sonadia Day Sail",port:"coxsbazar",img:"images/hero.jpg",dur:"Full day · 8 hours",priceFrom:13000,group:"Up to 30 guests",stops:["Depart Kolatoli Jetty at 8:00 AM","Adinath Temple hill, Moheshkhali","Sonadia Island beach picnic & swim","Sunset anchorage off Himchari","Return to Cox's Bazar by 6:30 PM"],desc:"The classic Cox's Bazar charter: island temples in the morning, an empty sand island at midday and a golden sail home along Marine Drive."},
 {id:"saintmartin-coral",name:"Saint Martin Coral & Chera Dwip",port:"saintmartin",img:"images/sea-turquoise.jpg",dur:"Full day · 7 hours",priceFrom:24000,group:"Up to 20 guests",stops:["Depart West Beach Jetty at 9:00 AM","Snorkelling over the coral gardens","Chera Dwip sandbar walk at low tide","Beach barbecue lunch","Return before the evening tide"],desc:"Turquoise water, living coral and Bangladesh's only coral island at its best — with snorkel gear, guides and a beach barbecue included."},
 {id:"sundarbans-3day",name:"Sundarbans Mangrove Expedition",port:"mongla",img:"images/houseboat-river.jpg",dur:"3 days · 2 nights",priceFrom:72000,group:"Up to 24 guests",stops:["Day 1: Mongla to Harbaria eco-tourism centre","Day 1 evening: cruise to Kotka, anchor for the night","Day 2: Kotka watchtower, Jamtola beach, Hiron Point","Day 3: Dublar Char fishing village, return to Mongla"],desc:"The great mangrove forest the slow way — forest permits, an experienced guide, a cook and three days of deer, dolphins and vast river skies."},
 {id:"kaptai-lake",name:"Kaptai Lake & Shuvolong Falls",port:"rangamati",img:"images/houseboat-cabin.jpg",dur:"Full day · 8 hours",priceFrom:13000,group:"Up to 18 guests",stops:["Depart Rangamati Boat Ghat at 8:30 AM","Rajban Bihar pagoda stop","Shuvolong waterfall swim","Lakeside picnic lunch","Hanging bridge at golden hour"],desc:"Emerald water and green hills all day, with waterfall swims and a picnic on a quiet lake beach."},
 {id:"kuakata-golden",name:"Kuakata Sunrise-to-Sunset Cruise",port:"kuakata",img:"images/sunset-boat.jpg",dur:"Half day or full day",priceFrom:7500,group:"Up to 12 guests",stops:["Dawn departure for sunrise over the Bay","Gangamati reserved forest edge","Fishing with local crew (optional)","Sunset anchorage off Kuakata beach"],desc:"Kuakata is famous for seeing both sunrise and sunset over the sea — this cruise lets you do it from the water."},
 {id:"barisal-canals",name:"Barisal Floating Markets & Canals",port:"barisal",img:"images/sampan-fleet.jpg",dur:"Half day · 4 hours",priceFrom:7500,group:"Up to 20 guests",stops:["Depart Barisal Launch Ghat at 6:00 AM","Floating guava market at Bhimruli","Canal villages & betel-leaf gardens","Tea stop at a riverside stall","Return by late morning"],desc:"Dawn on the canals of the delta, when hundreds of boats gather to trade guavas, coconuts and vegetables on the water."},
 {id:"patenga-harbour",name:"Patenga Harbour Evening Cruise",port:"chattogram",img:"images/port-city.jpg",dur:"Sunset · 2.5 hours",priceFrom:12000,group:"Up to 22 guests",stops:["Depart Patenga Jetty at 4:30 PM","Cruise past anchored ocean-going ships","Karnaphuli estuary at sunset","Dinner on the aft deck","Return under the port lights"],desc:"Chattogram's favourite corporate evening — big ships, bigger sky and dinner as the harbour lights come on."},
 {id:"naf-river",name:"Naf River & Shah Porir Dwip",port:"teknaf",img:"images/fishing-blue.jpg",dur:"Half day · 4 hours",priceFrom:8500,group:"Up to 12 guests",stops:["Depart Teknaf Jetty on the morning tide","Mangrove edge birdwatching","Shah Porir Dwip beach stop","Fishing village visit","Return to Teknaf"],desc:"A calm river journey along the border hills, with mangroves, fishing villages and wide, quiet water."}
];
const EXTRAS=[
 {id:"catering",name:"Onboard catering",desc:"Rice, river fish / chicken, vegetables, salad & drinks — per guest",amt:850,per:"guest"},
 {id:"bbq",name:"Beach barbecue setup",desc:"Grill, charcoal, marinated fish & chicken, crew assistance",amt:6500,per:"booking"},
 {id:"snorkel",name:"Snorkelling sets",desc:"Mask, snorkel & fins — per guest",amt:400,per:"guest"},
 {id:"fishing",name:"Fishing rods & bait",desc:"Four rods, tackle box and bait for the trip",amt:2500,per:"booking"},
 {id:"photo",name:"Photographer",desc:"Professional photographer, 60+ edited photos within 48 hours",amt:8000,per:"booking"},
 {id:"decor",name:"Celebration decoration",desc:"Flowers, balloons, banner and cake table setup",amt:5500,per:"booking"},
 {id:"kayak",name:"Kayaks (pair)",desc:"Two sit-on-top kayaks with paddles & vests",amt:3000,per:"booking"},
 {id:"dj",name:"DJ & party lights",desc:"DJ, upgraded sound and deck lighting for evening charters",amt:12000,per:"booking"}
];
const PROMOS={SAIL10:{type:"pct",val:10,label:"10% off your charter"},SUNSET15:{type:"pct",val:15,label:"15% off your charter"},FIRST500:{type:"flat",val:500,label:"৳500 off your first booking"},FAMILY20:{type:"pct",val:20,label:"20% family charter discount"}};
const DURATIONS=[{id:"hour",label:"1 hour",key:"hour"},{id:"half",label:"Half day · 4 hours",key:"half"},{id:"sunset",label:"Sunset cruise · 2.5 hours",key:"sunset"},{id:"full",label:"Full day · 8 hours",key:"full"},{id:"multi",label:"Multi-day · per day",key:"multi"}];
const INCLUSIONS=["Licensed captain & crew","Fuel for the agreed route","Life jackets for every guest","Drinking water & welcome tea","Port & jetty fees","First-aid kit & safety briefing"];
const POLICIES=["Free rescheduling up to 72 hours before departure; 50% refund for cancellation 48–72 hours before; no refund within 48 hours except for official weather warnings, when a full refund or free reschedule applies.","The captain may adjust the route for tide, weather or safety. Trips do not depart during signal 3 or above weather warnings.","Security deposit is refunded in full within 3 working days after the charter if there is no damage.","Guests under 12 must wear life jackets on deck at all times. No swimming after dark.","Outside food is welcome on sampan and houseboat charters; glass bottles are not permitted on deck."];
/* ---------- helpers ---------- */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const taka=n=>"৳"+Math.round(n).toLocaleString("en-IN");
const store={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){localStorage.setItem(k,JSON.stringify(v))}};
const boatById=id=>BOATS.find(b=>b.id===id);
const session=()=>store.get("sa_session",null);
const users=()=>store.get("sa_users",[]);
const favKey=()=>{const s=session();return "sa_favs_"+(s?s.email:"guest")};
const getFavs=()=>store.get(favKey(),[]);
function toast(msg){let t=$(".toast");if(!t){t=document.createElement("div");t.className="toast";document.body.appendChild(t)}t.textContent=msg;t.classList.add("show");clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove("show"),3400)}
async function hashPw(pw,salt){try{const buf=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(salt+"::"+pw));return [...new Uint8Array(buf)].map(b=>b.toString(16).padStart(2,"0")).join("")}catch(e){let h=5381;const s=salt+pw;for(let i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))>>>0;return "fnv"+h.toString(16)}}
const stars=r=>"★".repeat(Math.round(r))+"☆".repeat(5-Math.round(r));
function applyTheme(){document.documentElement.dataset.theme=store.get("sa_theme","light")}
applyTheme();
function headerHTML(active){const s=session();const links=[["index.html","Home"],["fleet.html","Fleet"],["itineraries.html","Itineraries"],["ports.html","Ports"],["about.html","About"],["contact.html","Contact"],["faq.html","FAQ"]];
 return `<div class="topbar"><div class="wrap"><span>⚓ Cox's Bazar · Saint Martin · Sundarbans · Kaptai Lake</span><span>Charter desk: <a href="tel:+8801700000000">+880 1700-000000</a> · 7 AM – 10 PM daily</span></div></div>
 <header class="site"><div class="wrap nav">
 <a class="logo" href="index.html"><span class="mark">⛵</span><span>SailAway<small>Rentals · Bangladesh</small></span></a>
 <button class="iconbtn burger" id="burger" aria-label="Menu">☰</button>
 <nav id="mainnav">${links.map(([h,l])=>`<a href="${h}" class="${active===h?"active":""}">${l}</a>`).join("")}</nav>
 <button class="iconbtn" id="themeBtn" aria-label="Toggle theme" title="Dark / light theme">${store.get("sa_theme","light")==="dark"?"☀️":"🌙"}</button>
 ${s?`<a class="btn small teal" href="dashboard.html">My Voyages</a><button class="btn small ghost" id="logoutBtn">Log out</button>`:`<a class="btn small ghost" href="login.html">Log in</a><a class="btn small" href="booking.html">Book a boat</a>`}
 </div></header>`}
function footerHTML(){return `<footer class="site"><div class="wrap"><div class="cols">
 <div><h4>SailAway Rentals</h4><p style="font-size:14.5px">Yacht, catamaran, houseboat and traditional boat charters from eight departure ports across Bangladesh — Cox's Bazar to the Sundarbans, Saint Martin to Kaptai Lake.</p>
 <p style="margin-top:14px;font-size:14.5px">📍 Kolatoli Jetty, Marine Drive, Cox's Bazar<br>📞 <a href="tel:+8801700000000" style="display:inline">+880 1700-000000</a><br>✉️ <a href="mailto:ahoy@sailawayrentals.com.bd" style="display:inline">ahoy@sailawayrentals.com.bd</a></p></div>
 <div><h4>Explore</h4><a href="fleet.html">Our fleet</a><a href="itineraries.html">Itineraries</a><a href="ports.html">Departure ports</a><a href="booking.html">Book a charter</a></div>
 <div><h4>Company</h4><a href="about.html">About SailAway</a><a href="contact.html">Contact us</a><a href="faq.html">FAQ & policies</a><a href="dashboard.html">My Voyages</a><a href="signup.html">Create account</a></div>
 <div><h4>Tide & offers letter</h4><p style="font-size:14.5px">Monthly charter offers, new boats and the best weeks to sail each coast.</p>
 <form class="news" id="newsForm"><input type="email" id="newsEmail" aria-label="Email address"><button class="btn small" type="submit">Join</button></form>
 <p class="hint" style="color:#9fc3d4;margin-top:10px">Try promo codes SAIL10 or SUNSET15 at booking.</p></div>
 </div><div class="copy"><span>© ${new Date().getFullYear()} SailAway Rentals. All voyages subject to weather and tide.</span><span>Licensed captains · Life jackets on every charter</span></div></div></footer>`}
function mountChrome(active){const h=$("#chrome-head"),f=$("#chrome-foot");if(h)h.innerHTML=headerHTML(active);if(f)f.innerHTML=footerHTML();
 const b=$("#burger");if(b)b.onclick=()=>$("#mainnav").classList.toggle("open");
 const t=$("#themeBtn");if(t)t.onclick=()=>{const next=store.get("sa_theme","light")==="dark"?"light":"dark";store.set("sa_theme",next);applyTheme();t.textContent=next==="dark"?"☀️":"🌙";toast(next==="dark"?"Dark theme on — night sailing mode":"Light theme on")};
 const lo=$("#logoutBtn");if(lo)lo.onclick=()=>{localStorage.removeItem("sa_session");toast("Logged out. Fair winds!");setTimeout(()=>location.href="index.html",700)};
 const nf=$("#newsForm");if(nf)nf.onsubmit=e=>{e.preventDefault();const em=$("#newsEmail").value.trim();if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)){toast("Please enter a valid email address");return}const list=store.get("sa_newsletter",[]);if(!list.includes(em))list.push(em);store.set("sa_newsletter",list);nf.reset();toast("Welcome aboard! Our next tide letter sails to "+em)}}
function boatCard(b){const favs=getFavs().includes(b.id);const cmp=store.get("sa_compare",[]).includes(b.id);
 return `<article class="card"><div class="ph"><img src="${b.img}" alt="${esc(b.name)} — ${esc(b.type)} at ${esc(portName(b.port))}" loading="lazy"><span class="tag">${esc(b.type)}</span>
 <button class="favbtn ${favs?"on":""}" data-fav="${b.id}" aria-label="Save ${esc(b.name)} to favourites" title="Favourite">${favs?"♥":"♡"}</button></div>
 <div class="bd"><div style="display:flex;justify-content:space-between;gap:10px;align-items:start"><h3><a href="boat.html?id=${b.id}">${esc(b.name)}</a></h3><span class="stars" title="${b.rating} from ${b.reviews} reviews">★ ${b.rating}</span></div>
 <div class="meta"><span>📍 ${esc(portName(b.port))}</span><span>${b.reviews} reviews</span><span>Built ${b.year}</span></div>
 <div class="specs"><div><b>${b.len} ft</b><span>Length</span></div><div><b>${b.cap}</b><span>Guests</span></div><div><b>${b.cabins||"—"}</b><span>Cabins</span></div><div><b>${b.crew}</b><span>Crew</span></div></div>
 <label class="cmp"><input type="checkbox" data-cmp="${b.id}" ${cmp?"checked":""} style="width:auto;accent-color:var(--coral)"> Compare this boat</label>
 <div class="price"><div><small>Sunset cruise from</small><b>${taka(b.sunset)}</b></div><a class="btn small" href="boat.html?id=${b.id}">View & book</a></div>
 </div></article>`}
function bindCards(root=document){root.querySelectorAll("[data-fav]").forEach(btn=>btn.onclick=()=>{let favs=getFavs();const id=btn.dataset.fav;
  if(favs.includes(id)){favs=favs.filter(x=>x!==id);toast(boatById(id).name+" removed from favourites")}else{favs.push(id);toast(boatById(id).name+" saved to favourites ♥")}
  store.set(favKey(),favs);btn.classList.toggle("on",favs.includes(id));btn.textContent=favs.includes(id)?"♥":"♡";if(document.body.dataset.page==="dashboard")renderDashboard()});
 root.querySelectorAll("[data-cmp]").forEach(cb=>cb.onchange=()=>{let cmp=store.get("sa_compare",[]);
  if(cb.checked){if(cmp.length>=3){cb.checked=false;toast("You can compare up to 3 boats — remove one first");return}cmp.push(cb.dataset.cmp)}else cmp=cmp.filter(x=>x!==cb.dataset.cmp);
  store.set("sa_compare",cmp);renderCompareBar()})}
function renderCompareBar(){let bar=$("#compareBar");if(!bar){bar=document.createElement("div");bar.id="compareBar";bar.className="comparebar";document.body.appendChild(bar)}
 const cmp=store.get("sa_compare",[]);
 if(cmp.length<2){bar.classList.remove("show");return}
 bar.innerHTML=`<span><b>${cmp.length} boats</b> selected</span><button class="btn small" id="cmpOpen">Compare side by side</button><button class="btn small ghost" id="cmpClear" style="color:#fff;border-color:rgba(255,255,255,.5)">Clear</button>`;
 bar.classList.add("show");
 $("#cmpClear").onclick=()=>{store.set("sa_compare",[]);renderCompareBar();$$("[data-cmp]").forEach(c=>c.checked=false)};
 $("#cmpOpen").onclick=openCompare}
function openCompare(){const boats=store.get("sa_compare",[]).map(boatById).filter(Boolean);if(boats.length<2)return;
 let m=$("#cmpModal");if(!m){m=document.createElement("div");m.id="cmpModal";m.className="modal";document.body.appendChild(m)}
 const row=(label,fn)=>`<tr><th>${label}</th>${boats.map(b=>`<td>${fn(b)}</td>`).join("")}</tr>`;
 m.innerHTML=`<div class="box"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px"><h2 class="serif">Compare boats</h2><button class="iconbtn" id="cmpClose" aria-label="Close">✕</button></div>
 <div style="overflow-x:auto"><table class="cmp-t">
 <tr><th></th>${boats.map(b=>`<td><img src="${b.img}" alt="${esc(b.name)}"><h3 style="margin-top:10px"><a href="boat.html?id=${b.id}">${esc(b.name)}</a></h3></td>`).join("")}</tr>
 ${row("Type",b=>esc(b.type))}${row("Departure port",b=>esc(portName(b.port)))}${row("Length",b=>b.len+" ft")}${row("Guest capacity",b=>b.cap)}${row("Cabins",b=>b.cabins||"Open deck")}${row("Crew",b=>b.crew)}${row("Year built",b=>b.year)}${row("Rating",b=>"★ "+b.rating+" ("+b.reviews+" reviews)")}
 ${row("1 hour",b=>taka(b.hour))}${row("Half day",b=>taka(b.half))}${row("Sunset cruise",b=>taka(b.sunset))}${row("Full day",b=>taka(b.full))}${row("Multi-day / day",b=>taka(b.multi))}${row("Security deposit",b=>taka(b.deposit))}
 ${row("",b=>`<a class="btn small" href="booking.html?boat=${b.id}">Book ${esc(b.name)}</a>`)}
 </table></div></div>`;
 m.classList.add("open");$("#cmpClose").onclick=()=>m.classList.remove("open");m.onclick=e=>{if(e.target===m)m.classList.remove("open")}}

/* ---------- home ---------- */
function renderHome(){
 const featured=[...BOATS].sort((a,b)=>b.rating-a.rating||b.reviews-a.reviews).slice(0,6);
 $("#featuredGrid").innerHTML=featured.map(boatCard).join("");bindCards($("#featuredGrid"));
 $("#itinGrid").innerHTML=ITINERARIES.slice(0,3).map(itinCard).join("");
 $("#portGrid").innerHTML=PORTS.slice(0,4).map(portCard).join("");
 const types=[...new Set(BOATS.map(b=>b.type))];
 $("#typeChips").innerHTML=types.map(t=>`<a class="chip" href="fleet.html?type=${encodeURIComponent(t)}" style="padding:9px 18px;font-size:14px">${t}s · ${BOATS.filter(b=>b.type===t).length}</a>`).join(" ");
 $("#planPort").innerHTML=`<option value="">Any port</option>`+PORTS.map(p=>`<option value="${p.id}">${p.name}</option>`).join("");
 $("#plannerForm").onsubmit=e=>{e.preventDefault();planTrip()};
}
function planTrip(){const guests=+$("#planGuests").value||2,occ=$("#planOccasion").value,budget=+$("#planBudget").value||0,port=$("#planPort").value;
 let list=BOATS.filter(b=>b.cap>=guests&&(!port||b.port===port)&&(!budget||b.sunset<=budget));
 if(occ)list=list.sort((a,b)=>((b.occ.includes(occ)?1:0)-(a.occ.includes(occ)?1:0))||b.rating-a.rating);
 else list=list.sort((a,b)=>b.rating-a.rating);
 const box=$("#planResults");
 if(!list.length){box.innerHTML=`<div class="empty" style="color:#e8f4f8"><div class="big">🌊</div><p>No boat matches that combination yet. Try a larger sunset budget or another port — or call the charter desk and we will arrange a larger vessel.</p></div>`;return}
 box.innerHTML=`<h3 class="serif" style="margin:26px 0 16px;color:#fff">Best matches for ${guests} guests${occ?" · "+esc(occ):""}${budget?" · sunset up to "+taka(budget):""}</h3><div class="grid">${list.slice(0,3).map(boatCard).join("")}</div>`;
 bindCards(box);box.scrollIntoView({behavior:"smooth",block:"nearest"})}
function itinCard(it){return `<article class="card"><div class="ph"><img src="${it.img}" alt="${esc(it.name)}" loading="lazy"><span class="tag">${esc(it.dur)}</span></div>
 <div class="bd"><h3>${esc(it.name)}</h3><div class="meta"><span>📍 ${esc(portName(it.port))}</span><span>👥 ${esc(it.group)}</span></div>
 <p style="color:var(--muted);font-size:14.5px">${esc(it.desc)}</p>
 <ul class="stops">${it.stops.slice(0,3).map(s=>`<li>${esc(s)}</li>`).join("")}</ul>
 <div class="price"><div><small>Charters from</small><b>${taka(it.priceFrom)}</b></div><a class="btn small teal" href="booking.html?itin=${it.id}">Book this route</a></div></div></article>`}
function portCard(p){const n=BOATS.filter(b=>b.port===p.id).length;
 return `<article class="card"><div class="ph"><img src="${p.img}" alt="${esc(p.name)} departure port" loading="lazy"><span class="tag">${n} boat${n===1?"":"s"} based here</span></div>
 <div class="bd"><h3>${esc(p.name)}</h3><div class="meta"><span>⚓ ${esc(p.jetty)}</span></div>
 <p style="color:var(--muted);font-size:14.5px">${esc(p.desc)}</p>
 <div class="amen">${p.facilities.map(f=>`<span class="chip">${esc(f)}</span>`).join("")}</div>
 <div class="price"><div><small>Region</small><b style="font-size:15px">${esc(p.region)}</b></div><a class="btn small" href="fleet.html?port=${p.id}">See boats</a></div></div></article>`}
/* ---------- fleet ---------- */
function renderFleet(){const q=new URLSearchParams(location.search);
 const types=[...new Set(BOATS.map(b=>b.type))];
 $("#fType").innerHTML=`<option value="">All boat types</option>`+types.map(t=>`<option ${q.get("type")===t?"selected":""}>${t}</option>`).join("");
 $("#fPort").innerHTML=`<option value="">All departure ports</option>`+PORTS.map(p=>`<option value="${p.id}" ${q.get("port")===p.id?"selected":""}>${p.name}</option>`).join("");
 const maxPrice=Math.max(...BOATS.map(b=>b.sunset));
 const priceEl=$("#fPrice");priceEl.max=maxPrice;priceEl.value=maxPrice;
 const capEl=$("#fCap");
 function apply(){const s=$("#fSearch").value.trim().toLowerCase(),type=$("#fType").value,port=$("#fPort").value,cap=+capEl.value,price=+priceEl.value,sort=$("#fSort").value;
  $("#capVal").textContent=cap+"+ guests";$("#priceVal").textContent="up to "+taka(price);
  let list=BOATS.filter(b=>(!s||(b.name+" "+b.type+" "+portName(b.port)+" "+b.occ.join(" ")).toLowerCase().includes(s))&&(!type||b.type===type)&&(!port||b.port===port)&&b.cap>=cap&&b.sunset<=price);
  const sorts={featured:(a,b)=>b.rating*b.reviews-a.rating*a.reviews,priceAsc:(a,b)=>a.sunset-b.sunset,priceDesc:(a,b)=>b.sunset-a.sunset,rating:(a,b)=>b.rating-a.rating,capacity:(a,b)=>b.cap-a.cap,length:(a,b)=>b.len-a.len};
  list.sort(sorts[sort]||sorts.featured);
  $("#fleetCount").textContent=list.length+" of "+BOATS.length+" boats";
  $("#fleetGrid").innerHTML=list.length?list.map(boatCard).join(""):`<div class="empty" style="grid-column:1/-1"><div class="big">⛵</div><h3 class="serif">No boats match those filters</h3><p>Try widening the sunset budget or choosing another port.</p><br><button class="btn teal" id="resetFilters">Reset all filters</button></div>`;
  bindCards($("#fleetGrid"));
  const r=$("#resetFilters");if(r)r.onclick=()=>{$("#fSearch").value="";$("#fType").value="";$("#fPort").value="";capEl.value=2;priceEl.value=maxPrice;$("#fSort").value="featured";apply()}}
 ["fSearch","fType","fPort","fCap","fPrice","fSort"].forEach(id=>$("#"+id).addEventListener("input",apply));
 apply();renderCompareBar()}
/* ---------- boat detail ---------- */
function renderBoat(){const id=new URLSearchParams(location.search).get("id");const b=boatById(id)||BOATS[0];
 document.title=b.name+" · SailAway Rentals";
 const favs=getFavs().includes(b.id);
 const similar=BOATS.filter(x=>x.id!==b.id&&(x.type===b.type||x.port===b.port)).slice(0,3);
 $("#boatDetail").innerHTML=`
 <p style="margin-bottom:14px"><a href="fleet.html">← Back to the fleet</a></p>
 <div style="display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;align-items:start;margin-bottom:20px">
  <div><span class="chip">${esc(b.type)}</span> <span class="chip">📍 ${esc(portName(b.port))}</span>
  <h1 class="serif" style="font-size:clamp(34px,5vw,52px);margin-top:10px">${esc(b.name)}</h1>
  <p class="meta" style="font-size:15px"><span class="stars">${stars(b.rating)} ${b.rating}</span><span>${b.reviews} guest reviews</span><span>Built ${b.year}</span><span>Departs ${esc((PORTS.find(p=>p.id===b.port)||{}).jetty||"")}</span></p></div>
  <button class="btn ${favs?"":"ghost"}" id="detailFav">${favs?"♥ Saved to favourites":"♡ Save to favourites"}</button></div>
 <div class="detail"><div>
  <div class="gallery"><div class="main"><img id="galMain" src="${b.gal[0]}" alt="${esc(b.name)} photo"></div>
  <div class="thumbs">${b.gal.map((g,i)=>`<img src="${g}" data-gal="${g}" class="${i===0?"on":""}" alt="${esc(b.name)} view ${i+1}">`).join("")}</div></div>
  <div class="panel" style="margin-top:26px"><h3>About ${esc(b.name)}</h3><p style="color:var(--muted)">${esc(b.desc)}</p>
   <div class="specs" style="margin-top:18px;grid-template-columns:repeat(auto-fit,minmax(90px,1fr))">
    <div><b>${b.len} ft</b><span>Length</span></div><div><b>${b.cap}</b><span>Max guests</span></div><div><b>${b.cabins||"Open"}</b><span>Cabins</span></div><div><b>${b.crew}</b><span>Crew</span></div><div><b>${b.year}</b><span>Year built</span></div><div><b>${taka(b.deposit)}</b><span>Deposit</span></div></div>
   <h3 style="margin-top:24px">Charter rates</h3>
   <div class="rate-grid">${DURATIONS.map(d=>`<div><span>${d.label}</span><b>${taka(b[d.key])}</b></div>`).join("")}</div>
   <h3 style="margin-top:8px">On board</h3><div class="amen">${b.amen.map(a=>`<span class="chip">✓ ${esc(a)}</span>`).join("")}</div>
   <h3 style="margin-top:24px">Every charter includes</h3><div class="amen">${INCLUSIONS.map(a=>`<span class="chip">⚓ ${esc(a)}</span>`).join("")}</div>
   <h3 style="margin-top:24px">Good for</h3><div class="amen">${b.occ.map(o=>`<span class="chip">${esc(o)}</span>`).join("")}</div>
  </div>
  <div class="panel" style="margin-top:24px"><h3>Booking policies</h3>${POLICIES.map(p=>`<p style="color:var(--muted);font-size:14.5px;margin-bottom:10px">• ${esc(p)}</p>`).join("")}</div>
 </div>
 <aside class="panel quote"><h3>Instant quote</h3>
  <div class="field"><label class="f" for="qDur">Charter length</label><select id="qDur">${DURATIONS.map(d=>`<option value="${d.id}" ${d.id==="sunset"?"selected":""}>${d.label} — ${taka(b[d.key])}</option>`).join("")}</select></div>
  <div class="field" id="qDaysWrap" style="display:none"><label class="f" for="qDays">Number of days</label><input type="number" id="qDays" value="2" min="2" max="14"></div>
  <div class="field"><label class="f" for="qGuests">Guests (max ${b.cap})</label><input type="number" id="qGuests" value="6" min="1" max="${b.cap}"></div>
  <div class="field"><label class="f">Add extras</label>${EXTRAS.slice(0,5).map(x=>`<label class="cmp" style="padding:5px 0"><input type="checkbox" data-qextra="${x.id}" style="width:auto;accent-color:var(--coral)"> ${esc(x.name)} — ${taka(x.amt)}${x.per==="guest"?" / guest":""}</label>`).join("")}</div>
  <div id="qLines"></div>
  <a class="btn" id="qBook" href="booking.html?boat=${b.id}" style="width:100%;justify-content:center;margin-top:16px">Continue to booking →</a>
  <p class="hint" style="margin-top:12px;text-align:center">Only the deposit is due today. Balance on departure day.</p>
 </aside></div>
 <section style="margin-top:56px"><div class="sec-head"><div><span class="kicker2">Keep exploring</span><h2>You may also like</h2></div><a class="btn ghost" href="fleet.html">Whole fleet</a></div>
 <div class="grid">${similar.map(boatCard).join("")}</div></section>`;
 $$("[data-gal]").forEach(t=>t.onclick=()=>{$("#galMain").src=t.dataset.gal;$$("[data-gal]").forEach(x=>x.classList.toggle("on",x===t))});
 $("#detailFav").onclick=e=>{let favs2=getFavs();if(favs2.includes(b.id)){favs2=favs2.filter(x=>x!==b.id);e.target.textContent="♡ Save to favourites";e.target.classList.add("ghost");toast(b.name+" removed from favourites")}else{favs2.push(b.id);e.target.textContent="♥ Saved to favourites";e.target.classList.remove("ghost");toast(b.name+" saved to favourites ♥")}store.set(favKey(),favs2)};
 bindCards($("#boatDetail"));
 function quote(){const dur=$("#qDur").value,guests=Math.min(b.cap,Math.max(1,+$("#qGuests").value||1));
  $("#qDaysWrap").style.display=dur==="multi"?"block":"none";
  const days=dur==="multi"?Math.min(14,Math.max(2,+$("#qDays").value||2)):1;
  const base=b[dur]*days;let extrasTotal=0;const lines=[];
  $$("[data-qextra]:checked").forEach(cb=>{const x=EXTRAS.find(e=>e.id===cb.dataset.qextra);const amt=x.per==="guest"?x.amt*guests:x.amt;extrasTotal+=amt;lines.push(`<div class="qrow"><span>${esc(x.name)}</span><span>${taka(amt)}</span></div>`)});
  const total=base+extrasTotal,due=Math.round(total*0.3);
  $("#qLines").innerHTML=`<div class="qrow"><span>${esc(b.name)} · ${DURATIONS.find(d=>d.id===dur).label}${dur==="multi"?" × "+days+" days":""}</span><span>${taka(base)}</span></div>${lines.join("")}
  <div class="qrow total"><span>Charter total</span><span>${taka(total)}</span></div>
  <div class="qrow"><span>Due today (30% deposit)</span><b style="color:var(--teal)">${taka(due)}</b></div>
  <div class="qrow"><span>Balance on departure</span><span>${taka(total-due)}</span></div>
  <div class="qrow"><span>Refundable security deposit</span><span>${taka(b.deposit)}</span></div>`;
  $("#qBook").href=`booking.html?boat=${b.id}&dur=${dur}&guests=${guests}${dur==="multi"?"&days="+days:""}`}
 ["qDur","qGuests","qDays"].forEach(id=>$("#"+id).addEventListener("input",quote));
 $$("[data-qextra]").forEach(cb=>cb.addEventListener("change",quote));quote()}
/* ---------- itineraries & ports ---------- */
function renderItineraries(){$("#itinGrid").innerHTML=ITINERARIES.map(itinCard).join("");
 $("#planPort").innerHTML=`<option value="">Any port</option>`+PORTS.map(p=>`<option value="${p.id}">${p.name}</option>`).join("");
 $("#plannerForm").onsubmit=e=>{e.preventDefault();planTrip()}}
function renderPorts(){$("#portGrid").innerHTML=PORTS.map(portCard).join("")}

/* ---------- booking ---------- */
function renderBooking(){const q=new URLSearchParams(location.search);const s=session();
 const state={step:1,boat:q.get("boat")||BOATS[0].id,itin:q.get("itin")||"",dur:q.get("dur")||"sunset",days:+(q.get("days")||2),date:"",time:"16:30",guests:+(q.get("guests")||6),extras:new Set(),promo:"",pay:"bkash"};
 const itin=ITINERARIES.find(i=>i.id===state.itin);
 if(itin&&!q.get("boat")){const match=BOATS.filter(b=>b.port===itin.port).sort((a,b)=>a.sunset-b.sunset)[0];if(match)state.boat=match.id}
 const minDate=new Date(Date.now()+864e5).toISOString().slice(0,10);
 $("#bookWrap").innerHTML=`
 <div class="steps"><div data-stepind="1">1 · Boat & schedule</div><div data-stepind="2">2 · Extras & details</div><div data-stepind="3">3 · Payment & confirm</div></div>
 <div class="book-grid"><div class="panel" id="bookMain"></div>
 <aside class="panel quote"><h3>Your charter</h3><div id="bookSummary"></div></aside></div>`;
 function totals(){const b=boatById(state.boat);const base=b[state.dur]*(state.dur==="multi"?state.days:1);
  let extrasTotal=0;state.extras.forEach(id=>{const x=EXTRAS.find(e=>e.id===id);extrasTotal+=x.per==="guest"?x.amt*state.guests:x.amt});
  const sub=base+extrasTotal;let discount=0;const p=PROMOS[state.promo];
  if(p)discount=p.type==="pct"?Math.round(sub*p.val/100):Math.min(p.val,sub);
  const total=sub-discount;return{b,base,extrasTotal,sub,discount,total,due:Math.round(total*0.3),balance:total-Math.round(total*0.3)}}
 function summary(){const t=totals();const it=ITINERARIES.find(i=>i.id===state.itin);
  $("#bookSummary").innerHTML=`<img src="${t.b.img}" alt="${esc(t.b.name)}" style="border-radius:14px;height:150px;width:100%;object-fit:cover;margin-bottom:14px">
  <div class="qrow"><span><b>${esc(t.b.name)}</b> · ${esc(t.b.type)}</span><span>★ ${t.b.rating}</span></div>
  <div class="qrow"><span>Departure</span><span>${esc(portName(t.b.port))}</span></div>
  ${it?`<div class="qrow"><span>Route</span><span style="text-align:right">${esc(it.name)}</span></div>`:""}
  <div class="qrow"><span>${DURATIONS.find(d=>d.id===state.dur).label}${state.dur==="multi"?" × "+state.days+" days":""}</span><span>${taka(t.base)}</span></div>
  <div class="qrow"><span>Date & time</span><span>${state.date?esc(state.date):"Choose in step 1"}${state.date?" · "+esc(state.time):""}</span></div>
  <div class="qrow"><span>Guests</span><span>${state.guests} / ${t.b.cap}</span></div>
  ${t.extrasTotal?`<div class="qrow"><span>Extras</span><span>${taka(t.extrasTotal)}</span></div>`:""}
  ${t.discount?`<div class="qrow" style="color:var(--ok)"><span>Promo ${esc(state.promo)}</span><span>− ${taka(t.discount)}</span></div>`:""}
  <div class="qrow total"><span>Charter total</span><span>${taka(t.total)}</span></div>
  <div class="qrow"><span>Due today (30%)</span><b style="color:var(--teal)">${taka(t.due)}</b></div>
  <div class="qrow"><span>Balance on departure</span><span>${taka(t.balance)}</span></div>
  <div class="qrow"><span>Refundable security deposit</span><span>${taka(t.b.deposit)}</span></div>
  <p class="hint" style="margin-top:10px">Free rescheduling up to 72 hours before departure. Full refund if an official weather warning cancels your trip.</p>`}
 function indicators(){$$("[data-stepind]").forEach(el=>{const n=+el.dataset.stepind;el.className=n===state.step?"on":n<state.step?"done":""})}
 function step1(){indicators();const b=boatById(state.boat);
  $("#bookMain").innerHTML=`<h3>Choose your boat & schedule</h3>
  <div class="field"><label class="f" for="bkBoat">Boat</label><select id="bkBoat">${PORTS.map(p=>`<optgroup label="${esc(p.name)}">${BOATS.filter(x=>x.port===p.id).map(x=>`<option value="${x.id}" ${x.id===state.boat?"selected":""}>${esc(x.name)} — ${esc(x.type)}, up to ${x.cap} guests, sunset ${taka(x.sunset)}</option>`).join("")}</optgroup>`).join("")}</select></div>
  <div class="field"><label class="f" for="bkItin">Route / itinerary (optional)</label><select id="bkItin"><option value="">Captain's choice — decide on the day</option>${ITINERARIES.map(i=>`<option value="${i.id}" ${i.id===state.itin?"selected":""}>${esc(i.name)} (${esc(portName(i.port))})</option>`).join("")}</select></div>
  <div class="field"><label class="f" for="bkDur">Charter length</label><select id="bkDur">${DURATIONS.map(d=>`<option value="${d.id}" ${d.id===state.dur?"selected":""}>${d.label} — ${taka(b[d.key])}</option>`).join("")}</select></div>
  <div class="field" id="bkDaysWrap" style="display:${state.dur==="multi"?"block":"none"}"><label class="f" for="bkDays">Number of days</label><input type="number" id="bkDays" value="${state.days}" min="2" max="14"></div>
  <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:14px">
   <div class="field"><label class="f" for="bkDate">Departure date</label><input type="date" id="bkDate" min="${minDate}" value="${state.date}"></div>
   <div class="field"><label class="f" for="bkTime">Departure time</label><select id="bkTime">${["06:00","08:00","09:30","11:00","13:00","15:00","16:30","17:30","19:00"].map(t=>`<option ${t===state.time?"selected":""}>${t}</option>`).join("")}</select></div>
   <div class="field"><label class="f" for="bkGuests">Guests (max ${b.cap})</label><input type="number" id="bkGuests" value="${Math.min(state.guests,b.cap)}" min="1" max="${b.cap}"></div></div>
  <p class="err" id="bkErr"></p>
  <button class="btn" id="toStep2" style="width:100%;justify-content:center">Continue to extras →</button>`;
  const sync=()=>{state.boat=$("#bkBoat").value;state.itin=$("#bkItin").value;state.dur=$("#bkDur").value;state.days=Math.min(14,Math.max(2,+($("#bkDays")||{}).value||2));state.date=$("#bkDate").value;state.time=$("#bkTime").value;state.guests=Math.max(1,+$("#bkGuests").value||1);summary()};
  $("#bkBoat").onchange=()=>{sync();state.guests=Math.min(state.guests,boatById(state.boat).cap);step1()};
  ["bkItin","bkDur","bkDate","bkTime","bkGuests"].forEach(id=>$("#"+id).addEventListener("input",()=>{sync();if(id==="bkDur")step1()}));
  const dw=$("#bkDays");if(dw)dw.addEventListener("input",sync);
  $("#toStep2").onclick=()=>{sync();const err=$("#bkErr");const bb=boatById(state.boat);
   if(!state.date){err.textContent="Please choose a departure date.";err.classList.add("show");return}
   if(state.date<minDate){err.textContent="Charters must be booked at least one day ahead. Please pick a later date.";err.classList.add("show");return}
   if(state.guests>bb.cap){err.textContent=bb.name+" carries a maximum of "+bb.cap+" guests.";err.classList.add("show");return}
   state.step=2;step2();window.scrollTo({top:0,behavior:"smooth"})};
  summary()}
 function step2(){indicators();
  $("#bookMain").innerHTML=`<h3>Extras & your details</h3>
  <label class="f">Make it special (optional)</label>
  <div class="extras" style="margin-bottom:22px">${EXTRAS.map(x=>`<label class="extra"><input type="checkbox" data-bkextra="${x.id}" ${state.extras.has(x.id)?"checked":""}><span><b>${esc(x.name)}</b><small>${esc(x.desc)}</small></span><span class="amt">${taka(x.amt)}${x.per==="guest"?"/guest":""}</span></label>`).join("")}</div>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px">
   <div class="field"><label class="f" for="bkName">Lead guest name</label><input id="bkName" value="${esc(s?s.name:"")}" autocomplete="name"></div>
   <div class="field"><label class="f" for="bkPhone">Mobile number</label><input id="bkPhone" value="${esc(s?s.phone||"":"")}" autocomplete="tel"></div></div>
  <div class="field"><label class="f" for="bkEmail">Email for confirmation</label><input type="email" id="bkEmail" value="${esc(s?s.email:"")}" autocomplete="email"></div>
  <div class="field"><label class="f" for="bkNotes">Occasion or requests (optional)</label><textarea id="bkNotes" rows="3"></textarea></div>
  <p class="err" id="bkErr2"></p>
  <div style="display:flex;gap:12px;flex-wrap:wrap"><button class="btn ghost" id="back1">← Back</button>
  <button class="btn" id="toStep3" style="flex:1;justify-content:center">Continue to payment →</button></div>`;
  $$("[data-bkextra]").forEach(cb=>cb.onchange=()=>{cb.checked?state.extras.add(cb.dataset.bkextra):state.extras.delete(cb.dataset.bkextra);summary()});
  $("#back1").onclick=()=>{state.step=1;step1()};
  $("#toStep3").onclick=()=>{const name=$("#bkName").value.trim(),phone=$("#bkPhone").value.trim(),email=$("#bkEmail").value.trim();const err=$("#bkErr2");
   if(name.length<3){err.textContent="Please enter the lead guest's full name.";err.classList.add("show");return}
   if(!/^(\+?880|0)1[3-9]\d{8}$/.test(phone.replace(/[\s-]/g,""))){err.textContent="Please enter a valid Bangladeshi mobile number, e.g. 01712345678.";err.classList.add("show");return}
   if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){err.textContent="Please enter a valid email address for your confirmation.";err.classList.add("show");return}
   state.name=name;state.phone=phone;state.email=email;state.notes=$("#bkNotes").value.trim();
   state.step=3;step3();window.scrollTo({top:0,behavior:"smooth"})};
  summary()}
 function step3(){indicators();const t=totals();
  const pays=[["bkash","bKash","Pay the deposit from your bKash wallet"],["nagad","Nagad","Pay the deposit from your Nagad wallet"],["card","Debit / credit card","Visa, Mastercard and local bank cards"],["cash","Cash at the jetty","Reserve now, pay the deposit at our jetty office at least 24 hours before departure"]];
  $("#bookMain").innerHTML=`<h3>Payment & confirm</h3>
  <div class="field"><label class="f" for="bkPromo">Promo code</label>
   <div style="display:flex;gap:10px"><input id="bkPromo" value="${esc(state.promo)}" style="text-transform:uppercase"><button class="btn teal small" id="applyPromo" type="button">Apply</button></div>
   <p class="hint" id="promoMsg" style="margin-top:7px">${state.promo&&PROMOS[state.promo]?"✓ "+esc(PROMOS[state.promo].label)+" applied.":""}</p></div>
  <label class="f">Pay ${taka(t.due)} deposit today with</label>
  <div class="payopts" style="margin-bottom:18px">${pays.map(([id,label,desc])=>`<label class="payopt ${state.pay===id?"on":""}"><input type="radio" name="pay" value="${id}" ${state.pay===id?"checked":""}><span><b>${label}</b><small style="display:block;color:var(--muted)">${desc}</small></span></label>`).join("")}</div>
  <div id="payFields"></div>
  <label class="cmp" style="margin:16px 0"><input type="checkbox" id="bkAgree" style="width:auto;accent-color:var(--coral)"> I agree to the charter policies, including life-jacket rules and weather rescheduling.</label>
  <p class="err" id="bkErr3"></p>
  <div style="display:flex;gap:12px;flex-wrap:wrap"><button class="btn ghost" id="back2">← Back</button>
  <button class="btn" id="confirmBtn" style="flex:1;justify-content:center">Confirm charter · ${taka(t.due)} due today</button></div>`;
  function payFields(){const f=$("#payFields");
   if(state.pay==="bkash"||state.pay==="nagad")f.innerHTML=`<div class="field"><label class="f" for="payWallet">${state.pay==="bkash"?"bKash":"Nagad"} wallet number</label><input id="payWallet" inputmode="numeric" autocomplete="tel"></div>`;
   else if(state.pay==="card")f.innerHTML=`<div class="field"><label class="f" for="payCard">Card number</label><input id="payCard" inputmode="numeric" autocomplete="cc-number"></div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px"><div class="field"><label class="f" for="payExp">Expiry (MM/YY)</label><input id="payExp" autocomplete="cc-exp"></div>
    <div class="field"><label class="f" for="payCvc">CVC</label><input id="payCvc" inputmode="numeric" maxlength="4" autocomplete="cc-csc"></div></div>`;
   else f.innerHTML=`<p class="hint" style="background:var(--sand);border-radius:12px;padding:14px">We will hold ${esc(t.b.name)} for you. Please pay the ${taka(t.due)} deposit at the ${esc(portName(t.b.port))} jetty office at least 24 hours before departure, quoting your booking reference.</p>`}
  $$("input[name=pay]").forEach(r=>r.onchange=()=>{state.pay=r.value;$$(".payopt").forEach(el=>el.classList.toggle("on",el.contains(r)&&r.checked));payFields()});
  payFields();
  $("#applyPromo").onclick=()=>{const code=$("#bkPromo").value.trim().toUpperCase();const msg=$("#promoMsg");
   if(!code){state.promo="";msg.textContent="";summary();return}
   if(PROMOS[code]){state.promo=code;msg.textContent="✓ "+PROMOS[code].label+" applied.";msg.style.color="var(--ok)";toast("Promo "+code+" applied")}
   else{state.promo="";msg.textContent="That code is not recognised. Try SAIL10 or SUNSET15.";msg.style.color="#c0392b"}
   summary();const cb=$("#confirmBtn");if(cb)cb.textContent="Confirm charter · "+taka(totals().due)+" due today"};
  $("#back2").onclick=()=>{state.step=2;step2()};
  $("#confirmBtn").onclick=()=>{const err=$("#bkErr3");const fail=m=>{err.textContent=m;err.classList.add("show")};
   if(state.pay==="bkash"||state.pay==="nagad"){const w=$("#payWallet").value.replace(/[\s-]/g,"");if(!/^(\+?880|0)1[3-9]\d{8}$/.test(w))return fail("Please enter a valid "+(state.pay==="bkash"?"bKash":"Nagad")+" wallet number.")}
   if(state.pay==="card"){const num=$("#payCard").value.replace(/\s/g,""),exp=$("#payExp").value.trim(),cvc=$("#payCvc").value.trim();
    if(!/^\d{15,16}$/.test(num))return fail("Please enter a valid 15–16 digit card number.");
    if(!/^(0[1-9]|1[0-2])\/\d{2}$/.test(exp))return fail("Please enter the card expiry as MM/YY.");
    if(!/^\d{3,4}$/.test(cvc))return fail("Please enter the 3–4 digit CVC from the back of the card.")}
   if(!$("#bkAgree").checked)return fail("Please tick the box to agree to the charter policies.");
   const tt=totals();const ref="SA-"+Math.random().toString(36).slice(2,8).toUpperCase();
   const booking={ref,boatId:state.boat,itinId:state.itin,dur:state.dur,days:state.days,date:state.date,time:state.time,guests:state.guests,
    extras:[...state.extras],promo:state.promo,total:tt.total,dueToday:tt.due,balance:tt.balance,deposit:tt.b.deposit,
    name:state.name,phone:state.phone,email:state.email,notes:state.notes,pay:state.pay,status:"confirmed",createdAt:new Date().toISOString(),
    points:Math.floor(tt.total/100)};
   const all=store.get("sa_bookings",[]);all.unshift(booking);store.set("sa_bookings",all);
   indicators();$$("[data-stepind]").forEach(el=>el.className="done");
   $("#bookMain").innerHTML=`<div class="success"><div class="tick">✓</div><h2 class="serif" style="font-size:32px">Charter confirmed — see you at the jetty!</h2>
   <div class="refcode">${ref}</div>
   <p style="color:var(--muted);max-width:520px;margin:0 auto">${esc(tt.b.name)} departs ${esc(portName(tt.b.port))} on <b>${esc(state.date)}</b> at <b>${esc(state.time)}</b> for ${state.guests} guests.
   ${state.pay==="cash"?"Please pay the "+taka(tt.due)+" deposit at the jetty office at least 24 hours before departure.":"Your "+taka(tt.due)+" deposit is recorded via "+esc(state.pay)+"."}
   The ${taka(tt.balance)} balance is due on departure day, plus the refundable ${taka(tt.b.deposit)} security deposit.
   A confirmation is on its way to ${esc(state.email)}.</p>
   <p style="margin-top:14px"><span class="chip">⭐ You earned ${booking.points} SailPoints</span></p>
   <div style="display:flex;gap:12px;justify-content:center;margin-top:26px;flex-wrap:wrap">
   <a class="btn teal" href="dashboard.html">View in My Voyages</a><a class="btn ghost" href="fleet.html">Browse more boats</a></div></div>`;
   summary();toast("Booking "+ref+" confirmed ⚓");window.scrollTo({top:0,behavior:"smooth"})};
  summary()}
 step1()}
/* ---------- auth ---------- */
function fieldErr(id,msg){const e=$("#"+id);if(e){e.textContent=msg;e.classList.toggle("show",!!msg)}return !msg}
function renderSignup(){$("#signupForm").onsubmit=async e=>{e.preventDefault();
 const name=$("#suName").value.trim(),email=$("#suEmail").value.trim().toLowerCase(),phone=$("#suPhone").value.trim(),pw=$("#suPw").value,pw2=$("#suPw2").value;
 let ok=true;
 ok=fieldErr("eName",name.length<3?"Please enter your full name.":"")&&ok;
 ok=fieldErr("eEmail",!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)?"Please enter a valid email address.":users().some(u=>u.email===email)?"An account with this email already exists — try logging in.":"")&&ok;
 ok=fieldErr("ePhone",phone&&!/^(\+?880|0)1[3-9]\d{8}$/.test(phone.replace(/[\s-]/g,""))?"Please enter a valid Bangladeshi mobile number.":"")&&ok;
 ok=fieldErr("ePw",pw.length<8?"Password must be at least 8 characters.":"")&&ok;
 ok=fieldErr("ePw2",pw!==pw2?"Passwords do not match.":"")&&ok;
 if(!ok)return;
 const salt=Math.random().toString(36).slice(2,12);
 const user={name,email,phone,salt,hash:await hashPw(pw,salt),joined:new Date().toISOString()};
 const all=users();all.push(user);store.set("sa_users",all);
 store.set("sa_session",{email,name,phone});
 /* carry guest favourites into the new account */
 const guestFavs=store.get("sa_favs_guest",[]);if(guestFavs.length)store.set("sa_favs_"+email,[...new Set([...store.get("sa_favs_"+email,[]),...guestFavs])]);
 toast("Welcome aboard, "+name.split(" ")[0]+"! Your SailAway account is ready.");
 setTimeout(()=>location.href="dashboard.html",800)}}
function renderLogin(){const next=new URLSearchParams(location.search).get("next");
 $("#loginForm").onsubmit=async e=>{e.preventDefault();
 const email=$("#liEmail").value.trim().toLowerCase(),pw=$("#liPw").value;
 const user=users().find(u=>u.email===email);
 if(!user){fieldErr("eLogin","No account found for this email. Check the address or create an account.");return}
 if(await hashPw(pw,user.salt)!==user.hash){fieldErr("eLogin","Incorrect password. Please try again or reset it below.");return}
 fieldErr("eLogin","");
 store.set("sa_session",{email:user.email,name:user.name,phone:user.phone});
 toast("Welcome back, "+user.name.split(" ")[0]+"!");
 setTimeout(()=>location.href=next||"dashboard.html",700)}}
function renderForgot(){let stage=1,code="",email="";
 $("#forgotForm").onsubmit=async e=>{e.preventDefault();
  if(stage===1){email=$("#fgEmail").value.trim().toLowerCase();
   if(!users().some(u=>u.email===email)){fieldErr("eForgot","No account found for this email address.");return}
   fieldErr("eForgot","");code=String(Math.floor(100000+Math.random()*900000));
   store.set("sa_reset_"+email,{code,expires:Date.now()+10*60*1000});
   $("#fgStage2").style.display="block";$("#fgBtn").textContent="Reset password";stage=2;
   $("#fgHint").innerHTML=`We sent a 6-digit code to <b>${esc(email)}</b>. For this on-device account system your code is <b class="refcode" style="font-size:16px;padding:4px 12px">${code}</b> — it expires in 10 minutes.`;
   toast("Reset code sent to "+email);return}
  const entered=$("#fgCode").value.trim(),pw=$("#fgPw").value,pw2=$("#fgPw2").value;
  const rec=store.get("sa_reset_"+email,null);
  if(!rec||Date.now()>rec.expires){fieldErr("eForgot","That code has expired. Please request a new one.");stage=1;$("#fgStage2").style.display="none";$("#fgBtn").textContent="Send reset code";return}
  if(entered!==rec.code){fieldErr("eForgot","Incorrect code. Please check and try again.");return}
  if(pw.length<8){fieldErr("eForgot","New password must be at least 8 characters.");return}
  if(pw!==pw2){fieldErr("eForgot","Passwords do not match.");return}
  const all=users();const user=all.find(u=>u.email===email);
  user.salt=Math.random().toString(36).slice(2,12);user.hash=await hashPw(pw,user.salt);
  store.set("sa_users",all);localStorage.removeItem("sa_reset_"+email);
  toast("Password reset. Please log in with your new password.");
  setTimeout(()=>location.href="login.html",900)}}
/* ---------- dashboard ---------- */
function renderDashboard(){const s=session();const box=$("#dashWrap");
 if(!s){box.innerHTML=`<div class="panel formcard" style="text-align:center;padding:48px 30px"><div style="font-size:52px">⚓</div>
  <h2 class="serif" style="margin:14px 0">Log in to see your voyages</h2>
  <p style="color:var(--muted)">Your bookings, favourite boats and SailPoints live in your SailAway account.</p>
  <div style="display:flex;gap:12px;justify-content:center;margin-top:24px;flex-wrap:wrap"><a class="btn" href="login.html?next=dashboard.html">Log in</a><a class="btn ghost" href="signup.html">Create account</a></div></div>`;return}
 const user=users().find(u=>u.email===s.email)||s;
 const bookings=store.get("sa_bookings",[]).filter(b=>b.email===s.email);
 const active=bookings.filter(b=>b.status==="confirmed");
 const points=bookings.filter(b=>b.status!=="cancelled").reduce((sum,b)=>sum+(b.points||0),0);
 const tiers=[{name:"Deckhand",at:0},{name:"First Mate",at:500},{name:"Captain",at:1500},{name:"Admiral",at:4000}];
 const tier=[...tiers].reverse().find(t=>points>=t.at);const nextTier=tiers.find(t=>t.at>points);
 const favs=getFavs().map(boatById).filter(Boolean);
 box.innerHTML=`
 <div class="sec-head"><div><span class="kicker2">My Voyages</span><h2>Assalamu alaikum, ${esc(s.name.split(" ")[0])} 👋</h2>
 <p>${esc(s.email)}${user.joined?" · member since "+new Date(user.joined).toLocaleDateString("en-GB",{month:"long",year:"numeric"}):""}</p></div>
 <a class="btn" href="booking.html">Book another charter</a></div>
 <div class="dash-grid">
  <div class="stat-card"><b>${active.length}</b><span>Upcoming charters</span></div>
  <div class="stat-card"><b>${bookings.length}</b><span>Total bookings</span></div>
  <div class="stat-card"><b>${favs.length}</b><span>Favourite boats</span></div>
  <div class="stat-card"><b>${points.toLocaleString()}</b><span>SailPoints · ${tier.name} tier</span></div></div>
 <div class="panel" style="margin-bottom:28px"><h3>⭐ SailPoints loyalty</h3>
  <p style="color:var(--muted)">You earn 1 SailPoint for every ৳100 of charter value. Current tier: <b>${tier.name}</b>${nextTier?` — ${nextTier.at-points} points to <b>${nextTier.name}</b>`:" — our highest tier. Thank you, Admiral!"}</p>
  <div class="progress"><i style="width:${nextTier?Math.min(100,points/nextTier.at*100):100}%"></i></div>
  <div class="amen">${tiers.map(t=>`<span class="chip">${points>=t.at?"✓":"○"} ${t.name} · ${t.at.toLocaleString()} pts</span>`).join("")}</div>
  <p class="hint" style="margin-top:12px">First Mate: free snorkelling sets · Captain: 10% off every charter · Admiral: free photographer on sunset cruises.</p></div>
 <h2 class="serif" style="margin-bottom:18px">Your bookings</h2>
 ${bookings.length?bookings.map(bk=>{const b=boatById(bk.boatId);const it=ITINERARIES.find(i=>i.id===bk.itinId);
  return `<div class="panel" style="margin-bottom:16px"><div class="booking-row">
   <img src="${b?b.img:"images/hero.jpg"}" alt="${esc(b?b.name:"Boat")}">
   <div style="flex:1;min-width:230px"><div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap"><h3 style="font-size:21px">${esc(b?b.name:"Charter")}</h3>
   <span class="badge ${bk.status}">${bk.status}</span><span class="chip">${esc(bk.ref)}</span></div>
   <p class="meta" style="margin-top:6px"><span>📍 ${esc(b?portName(b.port):"")}</span><span>📅 ${esc(bk.date)} · ${esc(bk.time)}</span><span>👥 ${bk.guests} guests</span><span>${esc(DURATIONS.find(d=>d.id===bk.dur)?.label||bk.dur)}${bk.dur==="multi"?" × "+bk.days+" days":""}</span></p>
   ${it?`<p class="hint">Route: ${esc(it.name)}</p>`:""}
   ${bk.extras&&bk.extras.length?`<p class="hint">Extras: ${bk.extras.map(id=>esc((EXTRAS.find(x=>x.id===id)||{}).name||id)).join(", ")}</p>`:""}
   <p style="margin-top:7px">Total <b>${taka(bk.total)}</b> · deposit ${taka(bk.dueToday)} via ${esc(bk.pay)} · balance ${taka(bk.balance)} on departure · ⭐ ${bk.points} SailPoints</p></div>
   <div style="display:flex;flex-direction:column;gap:9px">
    <a class="btn small teal" href="boat.html?id=${bk.boatId}">View boat</a>
    ${bk.status==="confirmed"?`<button class="btn small ghost" data-cancel="${esc(bk.ref)}">Cancel booking</button>`:`<a class="btn small ghost" href="booking.html?boat=${bk.boatId}">Book again</a>`}
   </div></div></div>`}).join("")
 :`<div class="panel empty"><div class="big">⛵</div><h3 class="serif">No charters yet</h3><p>Your booked voyages will appear here with references, balances and SailPoints.</p><br><a class="btn" href="fleet.html">Find your boat</a></div>`}
 <h2 class="serif" style="margin:36px 0 18px">Favourite boats</h2>
 ${favs.length?`<div class="grid">${favs.map(boatCard).join("")}</div>`:`<div class="panel empty"><div class="big">♡</div><p>Tap the heart on any boat to keep it here for your next trip.</p><br><a class="btn teal" href="fleet.html">Browse the fleet</a></div>`}
 <div class="panel" style="margin-top:36px"><h3>Profile</h3>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px">
   <div class="field"><label class="f" for="pfName">Full name</label><input id="pfName" value="${esc(user.name||"")}"></div>
   <div class="field"><label class="f" for="pfPhone">Mobile number</label><input id="pfPhone" value="${esc(user.phone||"")}"></div></div>
  <div class="field"><label class="f">Email</label><input value="${esc(s.email)}" disabled></div>
  <button class="btn teal small" id="pfSave">Save profile</button></div>`;
 bindCards(box);
 $$("[data-cancel]").forEach(btn=>btn.onclick=()=>{const all=store.get("sa_bookings",[]);const bk=all.find(x=>x.ref===btn.dataset.cancel);
  if(!bk)return;if(!confirm("Cancel booking "+bk.ref+"? Refund rules in our policies will apply based on how soon departure is."))return;
  bk.status="cancelled";store.set("sa_bookings",all);toast("Booking "+bk.ref+" cancelled. We hope to sail with you another day.");renderDashboard()});
 const save=$("#pfSave");if(save)save.onclick=()=>{const name=$("#pfName").value.trim(),phone=$("#pfPhone").value.trim();
  if(name.length<3){toast("Please enter your full name");return}
  if(phone&&!/^(\+?880|0)1[3-9]\d{8}$/.test(phone.replace(/[\s-]/g,""))){toast("Please enter a valid Bangladeshi mobile number");return}
  const all=users();const u=all.find(x=>x.email===s.email);if(u){u.name=name;u.phone=phone;store.set("sa_users",all)}
  store.set("sa_session",{email:s.email,name,phone});toast("Profile saved ✓");renderDashboard()}}
/* ---------- contact & faq ---------- */
function renderContact(){$("#contactForm").onsubmit=e=>{e.preventDefault();
 const name=$("#ctName").value.trim(),email=$("#ctEmail").value.trim(),subject=$("#ctSubject").value,msg=$("#ctMsg").value.trim();
 let ok=true;
 ok=fieldErr("eCtName",name.length<3?"Please enter your name.":"")&&ok;
 ok=fieldErr("eCtEmail",!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)?"Please enter a valid email address.":"")&&ok;
 ok=fieldErr("eCtMsg",msg.length<10?"Please write a little more so we can help (at least 10 characters).":"")&&ok;
 if(!ok)return;
 const list=store.get("sa_messages",[]);list.unshift({name,email,subject,msg,at:new Date().toISOString()});store.set("sa_messages",list);
 e.target.reset();toast("Message sent ⚓ Our charter desk replies within one working day.")}}
function renderFaq(){$$(".faq-item").forEach(item=>{item.querySelector(".faq-q").onclick=()=>{
 const was=item.classList.contains("open");$$(".faq-item").forEach(i=>{i.classList.remove("open");i.querySelector(".faq-q span").textContent="+"});
 if(!was){item.classList.add("open");item.querySelector(".faq-q span").textContent="−"}}})}
/* ---------- init ---------- */
document.addEventListener("DOMContentLoaded",()=>{const page=document.body.dataset.page||"home";
 const activeMap={home:"index.html",fleet:"fleet.html",boat:"fleet.html",itineraries:"itineraries.html",ports:"ports.html",booking:"",login:"",signup:"",forgot:"",dashboard:"",about:"about.html",contact:"contact.html",faq:"faq.html"};
 mountChrome(activeMap[page]||"");
 const renderers={home:renderHome,fleet:renderFleet,boat:renderBoat,itineraries:renderItineraries,ports:renderPorts,booking:renderBooking,signup:renderSignup,login:renderLogin,forgot:renderForgot,dashboard:renderDashboard,contact:renderContact,faq:renderFaq};
 if(renderers[page])renderers[page]();
 renderCompareBar()});
