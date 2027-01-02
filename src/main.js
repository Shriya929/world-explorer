import * as THREE from "three";

/* ==========================================
   WORLD WONDERS — COMPLETE MAIN APPLICATION
   ========================================== */

const countryGroups = {
  Asia: `Afghanistan,Armenia,Azerbaijan,Bahrain,Bangladesh,Bhutan,Brunei,Cambodia,China,Cyprus,Georgia,India,Indonesia,Iran,Iraq,Israel,Japan,Jordan,Kazakhstan,Kuwait,Kyrgyzstan,Laos,Lebanon,Malaysia,Maldives,Mongolia,Myanmar,Nepal,North Korea,Oman,Pakistan,Palestine,Philippines,Qatar,Saudi Arabia,Singapore,South Korea,Sri Lanka,Syria,Tajikistan,Thailand,Timor-Leste,Turkey,Turkmenistan,United Arab Emirates,Uzbekistan,Vietnam,Yemen`,
  Africa: `Algeria,Angola,Benin,Botswana,Burkina Faso,Burundi,Cabo Verde,Cameroon,Central African Republic,Chad,Comoros,Democratic Republic of the Congo,Republic of the Congo,Côte d'Ivoire,Djibouti,Egypt,Equatorial Guinea,Eritrea,Eswatini,Ethiopia,Gabon,Gambia,Ghana,Guinea,Guinea-Bissau,Kenya,Lesotho,Liberia,Libya,Madagascar,Malawi,Mali,Mauritania,Mauritius,Morocco,Mozambique,Namibia,Niger,Nigeria,Rwanda,São Tomé and Príncipe,Senegal,Seychelles,Sierra Leone,Somalia,South Africa,South Sudan,Sudan,Tanzania,Togo,Tunisia,Uganda,Zambia,Zimbabwe`,
  Europe: `Albania,Andorra,Austria,Belarus,Belgium,Bosnia and Herzegovina,Bulgaria,Croatia,Czechia,Denmark,Estonia,Finland,France,Germany,Greece,Hungary,Iceland,Ireland,Italy,Latvia,Liechtenstein,Lithuania,Luxembourg,Malta,Moldova,Monaco,Montenegro,Netherlands,North Macedonia,Norway,Poland,Portugal,Romania,Russia,San Marino,Serbia,Slovakia,Slovenia,Spain,Sweden,Switzerland,Ukraine,United Kingdom,Vatican City`,
  "North America": `Antigua and Barbuda,Bahamas,Barbados,Belize,Canada,Costa Rica,Cuba,Dominica,Dominican Republic,El Salvador,Grenada,Guatemala,Haiti,Honduras,Jamaica,Mexico,Nicaragua,Panama,Saint Kitts and Nevis,Saint Lucia,Saint Vincent and the Grenadines,Trinidad and Tobago,United States`,
  "South America": `Argentina,Bolivia,Brazil,Chile,Colombia,Ecuador,Guyana,Paraguay,Peru,Suriname,Uruguay,Venezuela`,
  Oceania: `Australia,Fiji,Kiribati,Marshall Islands,Micronesia,Nauru,New Zealand,Palau,Papua New Guinea,Samoa,Solomon Islands,Tonga,Tuvalu,Vanuatu`
};

const countryCodes = {
  India:"IN",Japan:"JP",China:"CN",France:"FR",Italy:"IT",
  Germany:"DE","United Kingdom":"GB","United States":"US",
  Canada:"CA",Australia:"AU",Brazil:"BR",Egypt:"EG",
  Kenya:"KE","South Africa":"ZA","New Zealand":"NZ",
  Spain:"ES",Portugal:"PT",Greece:"GR",Thailand:"TH",
  Nepal:"NP",Pakistan:"PK",Bangladesh:"BD",Singapore:"SG",
  Mexico:"MX",Argentina:"AR",Russia:"RU",Turkey:"TR",
  "South Korea":"KR",Indonesia:"ID",Malaysia:"MY",
  "Saudi Arabia":"SA",Norway:"NO",Sweden:"SE",Finland:"FI",
  Ireland:"IE","Netherlands":"NL",Switzerland:"CH",
  Austria:"AT",Poland:"PL",Ukraine:"UA",Iceland:"IS",
  Cuba:"CU",Peru:"PE",Chile:"CL",Colombia:"CO",Fiji:"FJ",
  Jamaica:"JM",Morocco:"MA",Nigeria:"NG",Ghana:"GH",
  Ethiopia:"ET",Vietnam:"VN",Cambodia:"KH",Maldives:"MV",
 Bhutan:"BT","Sri Lanka":"LK",Philippines:"PH",Mongolia:"MN",
  Jordan:"JO",Israel:"IL",Qatar:"QA",Oman:"OM",
  "United Arab Emirates":"AE",Tunisia:"TN",Algeria:"DZ",
  Senegal:"SN",Tanzania:"TZ",Uganda:"UG",Rwanda:"RW",
  Botswana:"BW",Namibia:"NA",Madagascar:"MG",Mauritius:"MU",
  Seychelles:"SC",Zimbabwe:"ZW",Zambia:"ZM",Angola:"AO",
  Mozambique:"MZ",Cameroon:"CM",Gabon:"GA",Mali:"ML",
  Niger:"NE",Chad:"TD",Sudan:"SD",Somalia:"SO",
  "Democratic Republic of the Congo":"CD",
  "Republic of the Congo":"CG",Eritrea:"ER",
  "South Sudan":"SS",Lesotho:"LS",Malawi:"MW",
  "Côte d'Ivoire":"CI",Benin:"BJ",Togo:"TG",Gambia:"GM",
  Liberia:"LR","Sierra Leone":"SL",Guinea:"GN",
  "Guinea-Bissau":"GW",Mauritania:"MR",Burkina Faso:"BF",
  Burundi:"BI",Djibouti:"DJ",Eswatini:"SZ",
  "Central African Republic":"CF",
  "Equatorial Guinea":"GQ","São Tomé and Príncipe":"ST",
  Comoros:"KM","Cabo Verde":"CV",Libya:"LY",
  "North Korea":"KP",Syria:"SY",Iraq:"IQ",Iran:"IR",
  Yemen:"YE",Kuwait:"KW",Bahrain:"BH",Lebanon:"LB",
  Kazakhstan:"KZ",Uzbekistan:"UZ",Turkmenistan:"TM",
  Tajikistan:"TJ",Kyrgyzstan:"KG",Laos:"LA",
  Myanmar:"MM",Brunei:"BN",Timor-Leste:"TL",
  Azerbaijan:"AZ",Armenia:"AM",Georgia:"GE",Cyprus:"CY",
  Afghanistan:"AF",Palestine:"PS",Malta:"MT",Monaco:"MC",
  Andorra:"AD",Albania:"AL",Belarus:"BY",Belgium:"BE",
  "Bosnia and Herzegovina":"BA",Bulgaria:"BG",Croatia:"HR",
  Czechia:"CZ",Denmark:"DK",Estonia:"EE",Hungary:"HU",
  Latvia:"LV",Liechtenstein:"LI",Lithuania:"LT",
  Luxembourg:"LU",Moldova:"MD",Montenegro:"ME",
  "North Macedonia":"MK",Romania:"RO",Serbia:"RS",
  Slovakia:"SK",Slovenia:"SI",Ukraine:"UA",
  "San Marino":"SM","Vatican City":"VA",
  "Marshall Islands":"MH",Micronesia:"FM",Nauru:"NR",
  Palau:"PW","Papua New Guinea":"PG",Samoa:"WS",
  "Solomon Islands":"SB",Tonga:"TO",Tuvalu:"TV",
  Vanuatu:"VU",Kiribati:"KI",Bahamas:"BS",Barbados:"BB",
  Belize:"BZ","Costa Rica":"CR",Dominica:"DM",
  "Dominican Republic":"DO","El Salvador":"SV",
  Grenada:"GD",Guatemala:"GT",Haiti:"HT",Honduras:"HN",
  Nicaragua:"NI",Panama:"PA","Saint Kitts and Nevis":"KN",
  "Saint Lucia":"LC","Saint Vincent and the Grenadines":"VC",
  "Trinidad and Tobago":"TT",Guyana:"GY",Paraguay:"PY",
  Suriname:"SR",Uruguay:"UY",Venezuela:"VE",
  Bolivia:"BO",Ecuador:"EC"
};

function flag(code) {
  if (!code) return "🌍";
  return [...code].map(c =>
    String.fromCodePoint(127397 + c.charCodeAt(0))
  ).join("");
}

const countries = Object.entries(countryGroups).flatMap(
  ([continent, names]) =>
    names.split(",").map(name => ({
      name,
      continent,
      code: countryCodes[name] || "",
      flag: flag(countryCodes[name])
    }))
);

/* ==========================================
   DESTINATION CATALOGUE
   ========================================== */

const destinations = {
  India: [
    { name:"Taj Mahal", type:"landmark", detail:"Agra — Marble monument" },
    { name:"Jaipur", type:"city", detail:"The Pink City" },
    { name:"Kerala Backwaters", type:"nature", detail:"Waterways and green landscapes" },
    { name:"Varanasi", type:"city", detail:"Historic riverside city" }
  ],
  Japan: [
    { name:"Tokyo", type:"city", detail:"Modern city streets" },
    { name:"Kyoto", type:"village", detail:"Traditional Japanese architecture" },
    { name:"Mount Fuji", type:"nature", detail:"Famous mountain landscape" },
    { name:"Himeji Castle", type:"landmark", detail:"Historic Japanese castle" }
  ],
  France: [
    { name:"Paris", type:"city", detail:"City of lights" },
    { name:"Eiffel Tower", type:"landmark", detail:"Famous Paris monument" },
    { name:"Mont Saint-Michel", type:"landmark", detail:"Historic island settlement" },
    { name:"French Alps", type:"nature", detail:"Mountain scenery" }
  ],
  Italy: [
    { name:"Rome", type:"city", detail:"Historic Italian capital" },
    { name:"Colosseum", type:"landmark", detail:"Ancient Roman amphitheatre" },
    { name:"Venice", type:"city", detail:"Canals and historic streets" },
    { name:"Dolomites", type:"nature", detail:"Mountain landscapes" }
  ],
  Egypt: [
    { name:"Giza Pyramids", type:"landmark", detail:"Ancient pyramid complex" },
    { name:"Cairo", type:"city", detail:"Egyptian capital" },
    { name:"Luxor", type:"city", detail:"Historic temples and monuments" },
    { name:"Nile River", type:"nature", detail:"River landscape" }
  ],
  "United States": [
    { name:"New York City", type:"city", detail:"Famous city skyline" },
    { name:"Grand Canyon", type:"nature", detail:"Vast canyon landscape" },
    { name:"Golden Gate Bridge", type:"landmark", detail:"San Francisco landmark" },
    { name:"Washington, D.C.", type:"city", detail:"National capital" }
  ],
  Australia: [
    { name:"Sydney", type:"city", detail:"Harbour city" },
    { name:"Great Barrier Reef", type:"nature", detail:"Underwater natural wonder" },
    { name:"Uluru", type:"landmark", detail:"Sacred sandstone formation" },
    { name:"Melbourne", type:"city", detail:"Cultural city" }
  ],
  Brazil: [
    { name:"Rio de Janeiro", type:"city", detail:"Coastal city" },
    { name:"Christ the Redeemer", type:"landmark", detail:"Famous statue" },
    { name:"Amazon Rainforest", type:"nature", detail:"Tropical rainforest" },
    { name:"Iguazu Falls", type:"nature", detail:"Huge waterfall system" }
  ],
  "United Kingdom": [
    { name:"London", type:"city", detail:"Historic capital city" },
    { name:"Stonehenge", type:"landmark", detail:"Ancient stone monument" },
    { name:"Edinburgh", type:"city", detail:"Historic Scottish capital" },
    { name:"Lake District", type:"nature", detail:"Lakes and mountains" }
  ],
  China: [
    { name:"Great Wall", type:"landmark", detail:"Historic wall and watchtowers" },
    { name:"Beijing", type:"city", detail:"Chinese capital" },
    { name:"Shanghai", type:"city", detail:"Modern skyline" },
    { name:"Zhangjiajie", type:"nature", detail:"Towering natural rock pillars" }
  ],
  "South Africa": [
    { name:"Cape Town", type:"city", detail:"Coastal city" },
    { name:"Table Mountain", type:"nature", detail:"Mountain landmark" },
    { name:"Kruger National Park", type:"nature", detail:"Wildlife landscape" }
  ],
  Canada: [
    { name:"Toronto", type:"city", detail:"Canadian city skyline" },
    { name:"Niagara Falls", type:"nature", detail:"Famous waterfalls" },
    { name:"Banff", type:"nature", detail:"Mountain scenery" }
  ],
  Mexico: [
    { name:"Mexico City", type:"city", detail:"Historic capital" },
    { name:"Chichén Itzá", type:"landmark", detail:"Ancient Maya city" },
    { name:"Cancún", type:"nature", detail:"Coastal destination" }
  ],
  Greece: [
    { name:"Athens", type:"city", detail:"Historic capital" },
    { name:"Acropolis", type:"landmark", detail:"Ancient hilltop monuments" },
    { name:"Santorini", type:"village", detail:"Island settlement" }
  ],
  Nepal: [
    { name:"Kathmandu", type:"city", detail:"Historic capital" },
    { name:"Mount Everest", type:"nature", detail:"Himalayan mountain landscape" },
    { name:"Bhaktapur", type:"village", detail:"Historic traditional architecture" }
  ]
};

const fallbackDestinations = [
  { name:"Capital city", type:"city", detail:"Explore an urban environment" },
  { name:"Historic centre", type:"landmark", detail:"Discover local history" },
  { name:"Natural landscape", type:"nature", detail:"Explore the outdoors" }
];

/* ==========================================
   SCREEN SETUP
   ========================================== */

const screens = {
  home:document.getElementById("home-screen"),
  explore:document.getElementById("explore-screen"),
  world:document.getElementById("world-screen"),
  passport:document.getElementById("passport-screen"),
  journal:document.getElementById("journal-screen")
};

let selectedCountry = null;
let selectedDestination = null;
let currentContinent = "All";

function showScreen(name) {
  Object.entries(screens).forEach(([key, screen]) => {
    screen.hidden = key !== name;
  });
  document.getElementById("country-panel").hidden = true;
  document.getElementById("pause-panel").hidden = true;
}

/* ==========================================
   EXTRA INTERFACE STYLES
   ========================================== */

const extraStyles = document.createElement("style");
extraStyles.textContent = `
.destination-screen {
  position:absolute;
  inset:0;
  z-index:4;
  background:#091a2c;
  padding:28px;
  overflow:auto;
}
.destination-heading {
  display:flex;
  justify-content:space-between;
  align-items:center;
  gap:15px;
  margin-bottom:25px;
}
.destination-heading h2 {
  font-size:30px;
}
.destination-grid {
  display:grid;
  grid-template-columns:repeat(auto-fit,minmax(220px,1fr));
  gap:18px;
}
.destination-card {
  text-align:left;
  min-height:190px;
  padding:20px;
  border-radius:18px;
  background:linear-gradient(145deg,#183d5b,#10263d);
  border:1px solid #41617a;
}
.destination-card .destination-icon {
  font-size:38px;
  display:block;
  margin-bottom:15px;
}
.destination-card h3 {
  font-size:19px;
  margin-bottom:8px;
}
.destination-card p {
  color:#b6c9dc;
  font-size:13px;
}
.destination-card:hover {
  border-color:#61dcf5;
  background:linear-gradient(145deg,#205477,#14344e);
}
.world-back {
  position:absolute;
  z-index:5;
  top:16px;
  left:16px;
}
.world-caption {
  position:absolute;
  z-index:5;
  bottom:18px;
  left:50%;
  transform:translateX(-50%);
  background:#071426dd;
  padding:12px 20px;
  border-radius:14px;
  text-align:center;
  white-space:nowrap;
}
`;
document.head.appendChild(extraStyles);

/* ==========================================
   COUNTRY DIRECTORY
   ========================================== */

function displayCountries() {
  const results = document.getElementById("country-results");
  const search = document.getElementById("country-search")
    .value.toLowerCase().trim();

  const filtered = countries.filter(country =>
    (currentContinent === "All" ||
      country.continent === currentContinent) &&
    country.name.toLowerCase().includes(search)
  );

  results.innerHTML = "";

  if (!filtered.length) {
    results.textContent = "No countries found.";
    return;
  }

  filtered.forEach(country => {
    const button = document.createElement("button");
    button.textContent = `${country.flag} ${country.name}`;
    button.addEventListener("click", () => selectCountry(country));
    results.appendChild(button);
  });
}

function selectCountry(country) {
  selectedCountry = country;
  document.getElementById("country-details").innerHTML = `
    <p class="eyebrow">${country.continent}</p>
    <h2>${country.flag} ${country.name}</h2>
    <p>Choose this country to discover its destinations.</p>
    <p><strong>Country code:</strong> ${country.code || "Not listed"}</p>
  `;
  document.getElementById("country-panel").hidden = false;
}

/* ==========================================
   DESTINATION SELECTION
   ========================================== */

function showDestinations(country) {
  showScreen("world");

  const container = document.getElementById("game-canvas");
  container.innerHTML = "";

  const old = document.getElementById("destination-screen");
  if (old) old.remove();

  const panel = document.createElement("div");
  panel.id = "destination-screen";
  panel.className = "destination-screen";

  const heading = document.createElement("div");
  heading.className = "destination-heading";

  const title = document.createElement("div");
  title.innerHTML = `
    <p class="eyebrow">${country.continent.toUpperCase()}</p>
    <h2>${country.flag} Discover ${country.name}</h2>
    <p style="color:#b6c9dc;margin-top:8px">
      Choose somewhere to explore.
    </p>
  `;

  const back = document.createElement("button");
  back.textContent = "← Countries";
  back.addEventListener("click", () => showScreen("explore"));

  heading.append(title, back);

  const grid = document.createElement("div");
  grid.className = "destination-grid";

  const places = destinations[country.name] || fallbackDestinations;

  const icons = {
    city:"🏙️",
    landmark:"🏛️",
    nature:"🏞️",
    village:"🏘️"
  };

  places.forEach(place => {
    const card = document.createElement("button");
    card.className = "destination-card";
    card.innerHTML = `
      <span class="destination-icon">${icons[place.type]}</span>
      <h3>${place.name}</h3>
      <p>${place.detail}</p>
      <p style="margin-top:15px;color:#61dcf5">
        Explore destination →
      </p>
    `;
    card.addEventListener("click", () => enterDestination(country, place));
    grid.appendChild(card);
  });

  panel.append(heading, grid);
  container.appendChild(panel);
}

/* ==========================================
   3D DESTINATION WORLD
   ========================================== */

let renderer = null;
let scene = null;
let camera = null;
let player = null;
let animation = null;
let resizeHandler = null;
let cameraMode = "Third-person";
let keys = {};

function makeMaterial(colour, roughness = 0.9) {
  return new THREE.MeshStandardMaterial({
    color:colour,
    roughness
  });
}

function addBox(parent, x, y, z, width, height, depth, colour) {
  const mesh = new THREE.Mesh(
    new THREE.BoxGeometry(width,height,depth),
    makeMaterial(colour)
  );
  mesh.position.set(x,y,z);
  parent.add(mesh);
  return mesh;
}

function addBuilding(parent,x,z,width,height,depth,colour) {
  const building = new THREE.Group();

  addBox(building,0,height/2,0,width,height,depth,colour);

  // Windows
  const windowColour = 0x8ed7ed;

  for (let y = 1.2; y < height - 0.3; y += 1.6) {
    for (let xPos = -width/2 + 0.8;
         xPos < width/2 - 0.3;
         xPos += 1.4) {
      addBox(building,xPos,y,depth/2 + 0.025,
        0.65,0.8,0.08,windowColour);
    }
  }

  // Flat roof
  addBox(building,0,height + 0.12,0,
    width + 0.3,0.25,depth + 0.3,0x384c60);

  building.position.set(x,0,z);
  parent.add(building);
  return building;
}

function addTree(parent,x,z,scale=1) {
  const tree = new THREE.Group();

  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.25,0.35,2.5,8),
    makeMaterial(0x755034)
  );
  trunk.position.y = 1.25;
  tree.add(trunk);

  const crown = new THREE.Mesh(
    new THREE.SphereGeometry(1.5,12,10),
    makeMaterial(0x287a4a)
  );
  crown.position.y = 3.2;
  tree.add(crown);

  tree.scale.setScalar(scale);
  tree.position.set(x,0,z);
  parent.add(tree);
}

function addLamp(parent,x,z) {
  const pole = new THREE.Mesh(
    new THREE.CylinderGeometry(0.08,0.12,4,8),
    makeMaterial(0x303d4c)
  );
  pole.position.set(x,2,z);
  parent.add(pole);

  const light = new THREE.Mesh(
    new THREE.SphereGeometry(0.35,12,12),
    new THREE.MeshBasicMaterial({color:0xffe5a3})
  );
  light.position.set(x,4.1,z);
  parent.add(light);
}

function addLandmark(parent, place) {
  const name = place.name.toLowerCase();

  if (name.includes("pyramid")) {
    for (let i=0;i<3;i++) {
      const pyramid = new THREE.Mesh(
        new THREE.ConeGeometry(4-i*0.5,7-i*0.5,4),
        makeMaterial(0xd6b477)
      );
      pyramid.rotation.y = Math.PI/4;
      pyramid.position.set((i-1)*9,3.5,-18);
      parent.add(pyramid);
    }
  } else if (name.includes("eiffel")) {
    const tower = new THREE.Group();
    const base = new THREE.Mesh(
      new THREE.ConeGeometry(3,13,4),
      makeMaterial(0x766b60)
    );
    base.position.y = 6.5;
    tower.add(base);
    addBox(tower,0,4,0,5,0.35,5,0x8b7e70);
    addBox(tower,0,8,0,2.5,0.3,2.5,0x8b7e70);
    tower.position.z = -15;
    parent.add(tower);
  } else if (name.includes("colosseum")) {
    const ring = new THREE.Mesh(
      new THREE.CylinderGeometry(7,7,5,24,1,true),
      makeMaterial(0xb79a75)
    );
    ring.position.set(0,2.5,-17);
    parent.add(ring);

    const top = new THREE.Mesh(
      new THREE.CylinderGeometry(7.3,7.3,0.5,24),
      makeMaterial(0xc4a47d)
    );
    top.position.set(0,5,-17);
    parent.add(top);
  } else if (name.includes("wall")) {
    for (let i=0;i<12;i++) {
      addBox(parent,-18+i*3,2,-18,3,4,2,0xc4a77c);
    }
    for (let i=0;i<4;i++) {
      addBox(parent,-12+i*8,5,-18,4,6,4,0xb89467);
    }
  } else if (name.includes("bridge")) {
    addBox(parent,0,4,-17,28,0.8,2,0xb75a42);
    for (let x=-12;x<=12;x+=4) {
      addBox(parent,x,7,-17,0.5,7,0.5,0xc35e46);
    }
  } else {
    // A distinct monument-style structure for other landmarks.
    const base = new THREE.Mesh(
      new THREE.CylinderGeometry(5,6,2,12),
      makeMaterial(0xc2ad8b)
    );
    base.position.set(0,1,-17);
    parent.add(base);

    const monument = new THREE.Mesh(
      new THREE.ConeGeometry(3,10,8),
      makeMaterial(0xd5c3a2)
    );
    monument.position.set(0,7,-17);
    parent.add(monument);

    addBox(parent,0,3,-12,3,4,1,0x9a7958);
  }
}

function createEnvironment(country, place) {
  scene = new THREE.Scene();

  const isNature = place.type === "nature";
  const isVillage = place.type === "village";
  const isLandmark = place.type === "landmark";

  const sky = isNature ? 0x9bcde9 : 0x8fc5e4;
  scene.background = new THREE.Color(sky);
  scene.fog = new THREE.Fog(sky,45,115);

  scene.add(new THREE.HemisphereLight(0xffffff,0x687c58,2));

  const sunlight = new THREE.DirectionalLight(0xffffff,2.5);
  sunlight.position.set(-20,35,15);
  scene.add(sunlight);

  // Ground
  const groundColour = isNature ? 0x527e4d : 0x777b7e;
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(150,150),
    makeMaterial(groundColour)
  );
  ground.rotation.x = -Math.PI/2;
  ground.position.y = -0.2;
  scene.add(ground);

  // Main street
  const road = new THREE.Mesh(
    new THREE.PlaneGeometry(isNature ? 7 : 12,110),
    makeMaterial(isNature ? 0xbba77e : 0x343b43)
  );
  road.rotation.x = -Math.PI/2;
  road.position.set(0,-0.08,-20);
  scene.add(road);

  // Road markings
  if (!isNature) {
    for (let z=10;z>-65;z-=8) {
      addBox(scene,0,0.015,z,0.2,0.03,3,0xf3e3a5);
    }
  }

  if (isNature) {
    // Natural destination: open landscape, rocks, water and trees.
    const water = new THREE.Mesh(
      new THREE.PlaneGeometry(28,35),
      new THREE.MeshStandardMaterial({
        color:0x3b9ebc,
        roughness:0.25,
        metalness:0.15
      })
    );
    water.rotation.x = -Math.PI/2;
    water.position.set(20,0,-24);
    scene.add(water);

    for (let i=0;i<14;i++) {
      const rock = new THREE.Mesh(
        new THREE.DodecahedronGeometry(1.5+Math.random()*2,0),
        makeMaterial(0x777d78)
      );
      rock.position.set(
        -25+Math.random()*55,
        1,
        -15-Math.random()*45
      );
      scene.add(rock);
    }

    for (let i=0;i<18;i++) {
      addTree(scene,-16-Math.random()*8,-10-Math.random()*50,0.8);
      addTree(scene,16+Math.random()*8,-10-Math.random()*50,0.8);
    }
  } else {
    // City or historic village: buildings and street furniture.
    for (let i=0;i<6;i++) {
      const height = isVillage ? 5+Math.random()*2 : 9+Math.random()*15;
      addBuilding(scene,-13,-12-i*12,8,height,7,
        isVillage ? 0xd9b994 : 0x9baab4);
      addBuilding(scene,13,-12-i*12,8,height*0.85,7,
        isVillage ? 0xe1c5a1 : 0x8195a4);
    }

    for (let z=5;z>-55;z-=13) {
      addLamp(scene,-7,z);
      addLamp(scene,7,z);
    }

    // Small plaza
    const plaza = new THREE.Mesh(
      new THREE.PlaneGeometry(25,16),
      makeMaterial(0xb8a58c)
    );
    plaza.rotation.x=-Math.PI/2;
    plaza.position.set(0,0.02,-16);
    scene.add(plaza);
  }

  if (isLandmark) {
    addLandmark(scene,place);
  }

  // Background skyline and distant hills.
  for (let i=0;i<9;i++) {
    const hill = new THREE.Mesh(
      new THREE.ConeGeometry(8+Math.random()*5,12+Math.random()*8,6),
      makeMaterial(0x627d79)
    );
    hill.position.set((i-4)*17,5,-75);
    scene.add(hill);
  }

  // Player
  player = new THREE.Group();

  const body = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.45,1,5,10),
    makeMaterial(0x168bce)
  );
  body.position.y=1.1;
  player.add(body);

  const head = new THREE.Mesh(
    new THREE.SphereGeometry(0.38,16,16),
    makeMaterial(0xf0c7a0)
  );
  head.position.y=2;
  player.add(head);

  player.position.set(0,0,7);
  scene.add(player);
}

/* ==========================================
   ENTER DESTINATION
   ========================================== */

function enterDestination(country,place) {
  selectedDestination = place;

  const container = document.getElementById("game-canvas");
  container.innerHTML = "";

  const oldPanel = document.getElementById("destination-screen");
  if (oldPanel) oldPanel.remove();

  if (animation) cancelAnimationFrame(animation);
  if (resizeHandler) window.removeEventListener("resize",resizeHandler);
  if (renderer) {
    renderer.dispose();
    renderer.domElement.remove();
  }

  renderer = new THREE.WebGLRenderer({antialias:true});
  renderer.setPixelRatio(Math.min(window.devicePixelRatio,2));
  renderer.setSize(container.clientWidth,container.clientHeight);
  container.appendChild(renderer.domElement);

  camera = new THREE.PerspectiveCamera(
    65,
    container.clientWidth/container.clientHeight,
    0.1,
    200
  );

  cameraMode = "Third-person";
  keys = {};

  createEnvironment(country,place);

  camera.position.set(0,5,12);
  camera.lookAt(0,1,0);

  const back = document.createElement("button");
  back.className="world-back";
  back.textContent="← Destinations";
  back.addEventListener("click",() => {
    if (animation) cancelAnimationFrame(animation);
    if (resizeHandler) window.removeEventListener("resize",resizeHandler);
    showDestinations(country);
  });

  const caption = document.createElement("div");
  caption.className="world-caption";
  caption.textContent=`${country.flag} ${place.name} · WASD to walk · C to change camera`;

  container.append(back,caption);

  function keyDown(event) {
    keys[event.key.toLowerCase()]=true;
    if (event.key.toLowerCase()==="c") {
      cameraMode=cameraMode==="Third-person"?"First-person":"Third-person";
    }
  }

  function keyUp(event) {
    keys[event.key.toLowerCase()]=false;
  }

  window.addEventListener("keydown",keyDown);
  window.addEventListener("keyup",keyUp);

  resizeHandler=()=>{
    const width=Math.max(container.clientWidth,1);
    const height=Math.max(container.clientHeight,1);
    camera.aspect=width/height;
    camera.updateProjectionMatrix();
    renderer.setSize(width,height);
  };
  window.addEventListener("resize",resizeHandler);

  function animate() {
    animation=requestAnimationFrame(animate);

    const speed=0.14;
    if (keys.w) player.position.z-=speed;
    if (keys.s) player.position.z+=speed;
    if (keys.a) player.position.x-=speed;
    if (keys.d) player.position.x+=speed;

    player.position.x=THREE.MathUtils.clamp(player.position.x,-45,45);
    player.position.z=THREE.MathUtils.clamp(player.position.z,-60,12);

    if (cameraMode==="Third-person") {
      camera.position.x+=(player.position.x-camera.position.x)*0.08;
      camera.position.y+=(5-camera.position.y)*0.08;
      camera.position.z+=(player.position.z+10-camera.position.z)*0.08;
      camera.lookAt(player.position.x,1,player.position.z);
    } else {
      camera.position.set(
        player.position.x,
        player.position.y+2,
        player.position.z+0.1
      );
      camera.lookAt(player.position.x,2,player.position.z-5);
    }

    renderer.render(scene,camera);
  }

  animate();
}

/* ==========================================
   PASSPORT AND JOURNAL
   ========================================== */

function saved(key) {
  try {
    return JSON.parse(localStorage.getItem(key)||"[]");
  } catch {
    return [];
  }
}

function stampCountry(country) {
  const stamps=saved("ww-passport");
  if (!stamps.some(item=>item.name===country.name)) {
    stamps.push(country);
    localStorage.setItem("ww-passport",JSON.stringify(stamps));
  }

  const journal=saved("ww-journal");
  journal.push({
    country:country.name,
    flag:country.flag,
    destination:selectedDestination.name,
    date:new Date().toLocaleDateString()
  });
  localStorage.setItem("ww-journal",JSON.stringify(journal));
}

function showCollection(key,containerId) {
  const container=document.getElementById(containerId);
  container.innerHTML="";
  const items=saved(key);

  if (!items.length) {
    container.textContent="Your discoveries will appear here!";
    return;
  }

  items.forEach(item=>{
    const card=document.createElement("div");
    card.className="explore-menu";
    card.textContent=key==="ww-passport"
      ? `${item.flag} ${item.name} — Country stamp`
      : `${item.flag} ${item.destination}, ${item.country} — ${item.date}`;
    container.appendChild(card);
  });
}

/* ==========================================
   NAVIGATION
   ========================================== */

document.querySelectorAll("[data-view]").forEach(button=>{
  button.addEventListener("click",()=>{
    showScreen(button.dataset.view);

    if (button.dataset.view==="passport") {
      showCollection("ww-passport","passport-stamps");
    }

    if (button.dataset.view==="journal") {
      showCollection("ww-journal","journal-entries");
    }
  });
});

document.querySelectorAll("[data-continent]").forEach(button=>{
  button.addEventListener("click",()=>{
    currentContinent=button.dataset.continent;
    displayCountries();
  });
});

document.getElementById("country-search").addEventListener(
  "input",displayCountries
);

document.querySelectorAll("[data-action]").forEach(button=>{
  button.addEventListener("click",()=>{
    const action=button.dataset.action;

    if (action==="start") showScreen("explore");
    if (action==="back-home") showScreen("home");

    if (action==="close-country") {
      document.getElementById("country-panel").hidden=true;
    }

    if (action==="visit-country" && selectedCountry) {
      document.getElementById("country-panel").hidden=true;
      showDestinations(selectedCountry);
    }

    if (action==="pause") {
      document.getElementById("pause-panel").hidden=false;
    }

    if (action==="resume") {
      document.getElementById("pause-panel").hidden=true;
    }

    if (action==="map") {
      if (selectedCountry) showDestinations(selectedCountry);
      else showScreen("explore");
    }
  });
});

/* ==========================================
   START APPLICATION
   ========================================== */

displayCountries();

const loading = document.getElementById("loading-screen");

function hideLoadingScreen() {
  if (!loading) return;

  loading.style.opacity = "0";
  loading.style.pointerEvents = "none";

  setTimeout(() => {
    loading.hidden = true;
  }, 750);
}

try {
  createHomeGlobe();
} catch (error) {
  console.error("Globe error:", error);
}

setTimeout(hideLoadingScreen, 2000);
});

function createHomeGlobe() {
  function createGlobe(containerId) {
    const container=document.getElementById(containerId);
    if (!container) return;

    const globeScene=new THREE.Scene();
    const globeCamera=new THREE.PerspectiveCamera(45,1,0.1,100);
    globeCamera.position.z=3.2;

    const globeRenderer=new THREE.WebGLRenderer({alpha:true,antialias:true});
    globeRenderer.setPixelRatio(Math.min(window.devicePixelRatio,2));
    container.appendChild(globeRenderer.domElement);

    globeScene.add(new THREE.AmbientLight(0xffffff,1.5));
    const light=new THREE.DirectionalLight(0xffffff,2);
    light.position.set(4,3,5);
    globeScene.add(light);

    const earth=new THREE.Mesh(
      new THREE.SphereGeometry(1,64,64),
      new THREE.MeshStandardMaterial({color:0x267eb8})
    );
    globeScene.add(earth);

    new THREE.TextureLoader().load(
      "https://threejs.org/examples/textures/planets/earth_atmos_2048.jpg",
      texture=>{
        texture.colorSpace=THREE.SRGBColorSpace;
        earth.material.map=texture;
        earth.material.color.set(0xffffff);
        earth.material.needsUpdate=true;
      }
    );

    let dragging=false;
    let lastX=0;
    let rotation=0;

    globeRenderer.domElement.addEventListener("pointerdown",event=>{
      dragging=true;
      lastX=event.clientX;
      globeRenderer.domElement.setPointerCapture(event.pointerId);
    });

    globeRenderer.domElement.addEventListener("pointermove",event=>{
      if (!dragging) return;
      rotation+=(event.clientX-lastX)*0.006;
      lastX=event.clientX;
    });

    globeRenderer.domElement.addEventListener("pointerup",()=>{
      dragging=false;
    });

    function resize() {
      const width=Math.max(container.clientWidth,1);
      const height=Math.max(container.clientHeight,1);
      globeCamera.aspect=width/height;
      globeCamera.updateProjectionMatrix();
      globeRenderer.setSize(width,height);
    }

    const observer=new ResizeObserver(resize);
    observer.observe(container);
    resize();

    function animate() {
      requestAnimationFrame(animate);
      if (!dragging) rotation+=0.0015;
      earth.rotation.y=rotation;
      globeRenderer.render(globeScene,globeCamera);
    }
    animate();
  }

  createGlobe("home-globe");
  createGlobe("globe-canvas");
}
