import * as THREE from "three";

// WORLD WONDERS
// Main application

const countries = [
  { name: "India", continent: "Asia", capital: "New Delhi", flag: "🇮🇳", language: "Hindi and English", currency: "Indian Rupee" },
  { name: "Japan", continent: "Asia", capital: "Tokyo", flag: "🇯🇵", language: "Japanese", currency: "Japanese Yen" },
  { name: "China", continent: "Asia", capital: "Beijing", flag: "🇨🇳", language: "Mandarin Chinese", currency: "Renminbi" },
  { name: "Thailand", continent: "Asia", capital: "Bangkok", flag: "🇹🇭", language: "Thai", currency: "Thai Baht" },
  { name: "France", continent: "Europe", capital: "Paris", flag: "🇫🇷", language: "French", currency: "Euro" },
  { name: "Italy", continent: "Europe", capital: "Rome", flag: "🇮🇹", language: "Italian", currency: "Euro" },
  { name: "United Kingdom", continent: "Europe", capital: "London", flag: "🇬🇧", language: "English", currency: "Pound Sterling" },
  { name: "Germany", continent: "Europe", capital: "Berlin", flag: "🇩🇪", language: "German", currency: "Euro" },
  { name: "Egypt", continent: "Africa", capital: "Cairo", flag: "🇪🇬", language: "Arabic", currency: "Egyptian Pound" },
  { name: "Kenya", continent: "Africa", capital: "Nairobi", flag: "🇰🇪", language: "Swahili and English", currency: "Kenyan Shilling" },
  { name: "South Africa", continent: "Africa", capital: "Pretoria", flag: "🇿🇦", language: "Multiple official languages", currency: "South African Rand" },
  { name: "United States", continent: "North America", capital: "Washington, D.C.", flag: "🇺🇸", language: "English", currency: "US Dollar" },
  { name: "Canada", continent: "North America", capital: "Ottawa", flag: "🇨🇦", language: "English and French", currency: "Canadian Dollar" },
  { name: "Brazil", continent: "South America", capital: "Brasília", flag: "🇧🇷", language: "Portuguese", currency: "Brazilian Real" },
  { name: "Australia", continent: "Oceania", capital: "Canberra", flag: "🇦🇺", language: "English", currency: "Australian Dollar" },
  { name: "New Zealand", continent: "Oceania", capital: "Wellington", flag: "🇳🇿", language: "English and Māori", currency: "New Zealand Dollar" }
];

let selectedCountry = null;
let currentContinent = "All";
let cameraMode = "Third-person";

const screens = {
  home: document.getElementById("home-screen"),
  explore: document.getElementById("explore-screen"),
  world: document.getElementById("world-screen"),
  passport: document.getElementById("passport-screen"),
  journal: document.getElementById("journal-screen")
};

function showScreen(name) {
  Object.entries(screens).forEach(([key, screen]) => {
    screen.hidden = key !== name;
  });

  document.getElementById("country-panel").hidden = true;
  document.getElementById("pause-panel").hidden = true;
}

// 3D EARTH

function createGlobe(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  let scene;
  let camera;
  let renderer;
  let globe;
  let dragging = false;
  let previousX = 0;
  let previousY = 0;
  let targetRotationX = 0;
  let targetRotationY = 0;

  try {
    scene = new THREE.Scene();

    camera = new THREE.PerspectiveCamera(
      45,
      1,
      0.1,
      100
    );
    camera.position.z = 3.2;

    renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true
    });

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const ambient = new THREE.AmbientLight(0xffffff, 1.5);
    scene.add(ambient);

    const sunlight = new THREE.DirectionalLight(0xffffff, 2.2);
    sunlight.position.set(4, 3, 5);
    scene.add(sunlight);

    const geometry = new THREE.SphereGeometry(1, 96, 96);

    const material = new THREE.MeshStandardMaterial({
      color: 0x267eb8,
      roughness: 0.9,
      metalness: 0.05
    });

    globe = new THREE.Mesh(geometry, material);
    scene.add(globe);

    // Load the Earth surface image.
    const textureLoader = new THREE.TextureLoader();

    textureLoader.load(
      "https://threejs.org/examples/textures/planets/earth_atmos_2048.jpg",
      (texture) => {
        texture.colorSpace = THREE.SRGBColorSpace;
        globe.material.map = texture;
        globe.material.color.set(0xffffff);
        globe.material.needsUpdate = true;
      },
      undefined,
      () => {
        console.log("Earth texture could not be loaded. Using blue globe.");
      }
    );

    // Soft glowing atmosphere.
    const atmosphere = new THREE.Mesh(
      new THREE.SphereGeometry(1.035, 64, 64),
      new THREE.MeshBasicMaterial({
        color: 0x55cfff,
        transparent: true,
        opacity: 0.10,
        side: THREE.BackSide
      })
    );
    scene.add(atmosphere);

    // Stars around Earth.
    const starGeometry = new THREE.BufferGeometry();
    const starPositions = [];

    for (let i = 0; i < 900; i++) {
      starPositions.push(
        (Math.random() - 0.5) * 18,
        (Math.random() - 0.5) * 18,
        (Math.random() - 0.5) * 18
      );
    }

    starGeometry.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(starPositions, 3)
    );

    const stars = new THREE.Points(
      starGeometry,
      new THREE.PointsMaterial({
        color: 0xffffff,
        size: 0.025
      })
    );
    scene.add(stars);

    function resize() {
      const width = Math.max(container.clientWidth, 1);
      const height = Math.max(container.clientHeight, 1);

      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    }

    resize();

    const observer = new ResizeObserver(resize);
    observer.observe(container);

    renderer.domElement.addEventListener("pointerdown", (event) => {
      dragging = true;
      previousX = event.clientX;
      previousY = event.clientY;
      renderer.domElement.setPointerCapture(event.pointerId);
    });

    renderer.domElement.addEventListener("pointermove", (event) => {
      if (!dragging) return;

      const movementX = event.clientX - previousX;
      const movementY = event.clientY - previousY;

      targetRotationY += movementX * 0.006;
      targetRotationX += movementY * 0.006;

      previousX = event.clientX;
      previousY = event.clientY;
    });

    function stopDragging() {
      dragging = false;
    }

    renderer.domElement.addEventListener("pointerup", stopDragging);
    renderer.domElement.addEventListener("pointercancel", stopDragging);

    renderer.domElement.addEventListener("wheel", (event) => {
      event.preventDefault();
      camera.position.z = THREE.MathUtils.clamp(
        camera.position.z + event.deltaY * 0.002,
        1.8,
        6
      );
    }, { passive: false });

    function animate() {
      requestAnimationFrame(animate);

      if (!dragging) {
        targetRotationY += 0.0015;
      }

      globe.rotation.y += (targetRotationY - globe.rotation.y) * 0.05;
      globe.rotation.x += (targetRotationX - globe.rotation.x) * 0.05;

      atmosphere.rotation.copy(globe.rotation);
      stars.rotation.y += 0.00015;

      renderer.render(scene, camera);
    }

    animate();

  } catch (error) {
    console.error("Could not create the 3D globe:", error);
    container.textContent = "Your browser could not start the 3D globe.";
  }
}

// COUNTRY DIRECTORY

function displayCountries() {
  const results = document.getElementById("country-results");
  if (!results) return;

  const search = document.getElementById("country-search").value
    .trim()
    .toLowerCase();

  const filtered = countries.filter(country => {
    const matchesContinent =
      currentContinent === "All" ||
      country.continent === currentContinent;

    const matchesSearch =
      country.name.toLowerCase().includes(search);

    return matchesContinent && matchesSearch;
  });

  results.innerHTML = "";

  if (filtered.length === 0) {
    results.textContent = "No matching country in this directory yet.";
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
    <p><strong>Capital:</strong> ${country.capital}</p>
    <p><strong>Languages:</strong> ${country.language}</p>
    <p><strong>Currency:</strong> ${country.currency}</p>
  `;

  document.getElementById("country-panel").hidden = false;
}

// NAVIGATION BUTTONS

document.querySelectorAll("[data-view]").forEach(button => {
  button.addEventListener("click", () => {
    showScreen(button.dataset.view);
  });
});

document.querySelectorAll("[data-action]").forEach(button => {
  button.addEventListener("click", () => {
    const action = button.dataset.action;

    if (action === "start") {
      showScreen("explore");
    }

    if (action === "back-home") {
      showScreen("home");
    }

    if (action === "close-country") {
      document.getElementById("country-panel").hidden = true;
    }

    if (action === "visit-country" && selectedCountry) {
      showScreen("world");
      document.getElementById("location-label").textContent =
        `Welcome to ${selectedCountry.name}! More places coming soon.`;
    }

    if (action === "pause") {
      document.getElementById("pause-panel").hidden = false;
    }

    if (action === "resume") {
      document.getElementById("pause-panel").hidden = true;
    }

    if (action === "map") {
      showScreen("explore");
    }

    if (action === "camera") {
      cameraMode = cameraMode === "Third-person"
        ? "First-person"
        : "Third-person";

      button.textContent = `📷 ${cameraMode}`;
    }
  });
});

// CONTINENT FILTERS

document.querySelectorAll("[data-continent]").forEach(button => {
  button.addEventListener("click", () => {
    currentContinent = button.dataset.continent;
    displayCountries();
  });
});

// COUNTRY SEARCH

document.getElementById("country-search").addEventListener(
  "input",
  displayCountries
);
// 3D EXPLORATION WORLD

let worldRenderer;
let worldAnimation;
let worldCamera;
let worldScene;
let player;

function startWorld(country) {
  const container = document.getElementById("game-canvas");

  if (worldAnimation) {
    cancelAnimationFrame(worldAnimation);
  }

  container.innerHTML = "";

  worldScene = new THREE.Scene();
  worldScene.background = new THREE.Color(0x8bc9ed);
  worldScene.fog = new THREE.Fog(0x8bc9ed, 25, 85);

  worldCamera = new THREE.PerspectiveCamera(
    65,
    container.clientWidth / container.clientHeight,
    0.1,
    150
  );

  worldCamera.position.set(0, 4, 10);

  worldRenderer = new THREE.WebGLRenderer({ antialias: true });
  worldRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  worldRenderer.setSize(container.clientWidth, container.clientHeight);
  container.appendChild(worldRenderer.domElement);

  // LIGHTING
  worldScene.add(new THREE.HemisphereLight(0xffffff, 0x526b45, 2));

  const sun = new THREE.DirectionalLight(0xffffff, 2);
  sun.position.set(-10, 20, 10);
  worldScene.add(sun);

  // GROUND
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(100, 100),
    new THREE.MeshStandardMaterial({
      color: 0x477d42,
      roughness: 1
    })
  );

  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.2;
  worldScene.add(ground);

  // WALKING PATH
  const path = new THREE.Mesh(
    new THREE.PlaneGeometry(5, 70),
    new THREE.MeshStandardMaterial({ color: 0xc7b18b })
  );

  path.rotation.x = -Math.PI / 2;
  path.position.set(0, -0.1, -12);
  worldScene.add(path);

  // DISTANT MOUNTAINS
  for (let i = 0; i < 9; i++) {
    const mountain = new THREE.Mesh(
      new THREE.ConeGeometry(5 + Math.random() * 4, 10 + Math.random() * 9, 5),
      new THREE.MeshStandardMaterial({
        color: i % 2 ? 0x567b79 : 0x708b85,
        flatShading: true
      })
    );

    mountain.position.set(
      (i - 4) * 12,
      5,
      -38 - Math.random() * 12
    );

    worldScene.add(mountain);
  }

  // TREES
  function makeTree(x, z) {
    const tree = new THREE.Group();

    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.25, 0.4, 3, 7),
      new THREE.MeshStandardMaterial({ color: 0x65452e })
    );

    trunk.position.y = 1.5;
    tree.add(trunk);

    const leaves = new THREE.Mesh(
      new THREE.ConeGeometry(2, 5, 7),
      new THREE.MeshStandardMaterial({
        color: 0x287447,
        flatShading: true
      })
    );

    leaves.position.y = 4.5;
    tree.add(leaves);

    tree.position.set(x, 0, z);
    worldScene.add(tree);
  }

  for (let i = 0; i < 30; i++) {
    const z = -Math.random() * 55;
    makeTree(-6 - Math.random() * 9, z);
    makeTree(6 + Math.random() * 9, z);
  }

  // SMALL EXPLORATION BUILDING
  const building = new THREE.Group();

  const walls = new THREE.Mesh(
    new THREE.BoxGeometry(6, 4, 5),
    new THREE.MeshStandardMaterial({ color: 0xe6d8bb })
  );
  walls.position.y = 2;
  building.add(walls);

  const roof = new THREE.Mesh(
    new THREE.ConeGeometry(4.5, 3, 4),
    new THREE.MeshStandardMaterial({ color: 0x874c35 })
  );
  roof.position.y = 5.5;
  roof.rotation.y = Math.PI / 4;
  building.add(roof);

  building.position.set(11, 0, -18);
  worldScene.add(building);

  // PLAYER MARKER
  player = new THREE.Group();

  const body = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.45, 1, 4, 8),
    new THREE.MeshStandardMaterial({ color: 0x187ed0 })
  );

  body.position.y = 1.1;
  player.add(body);

  player.position.set(0, 0, 5);
  worldScene.add(player);

  worldCamera.position.set(0, 5, 11);
  worldCamera.lookAt(player.position);

  // MOVEMENT
  const keys = {};

  function keyDown(event) {
    keys[event.key.toLowerCase()] = true;
  }

  function keyUp(event) {
    keys[event.key.toLowerCase()] = false;
  }

  window.addEventListener("keydown", keyDown);
  window.addEventListener("keyup", keyUp);

  // ANIMATION
  function animateWorld() {
    worldAnimation = requestAnimationFrame(animateWorld);

    if (keys.w) player.position.z -= 0.12;
    if (keys.s) player.position.z += 0.12;
    if (keys.a) player.position.x -= 0.12;
    if (keys.d) player.position.x += 0.12;

    player.position.x = THREE.MathUtils.clamp(player.position.x, -35, 35);
    player.position.z = THREE.MathUtils.clamp(player.position.z, -45, 15);

    worldCamera.position.x +=
      (player.position.x - worldCamera.position.x) * 0.04;

    worldCamera.position.z +=
      (player.position.z + 9 - worldCamera.position.z) * 0.04;

    worldCamera.lookAt(
      player.position.x,
      player.position.y + 1,
      player.position.z
    );

    worldRenderer.render(worldScene, worldCamera);
  }

  animateWorld();

  // Resize the 3D world when the browser changes size.
  const resizeWorld = () => {
    if (!worldRenderer || !worldCamera) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    worldCamera.aspect = width / height;
    worldCamera.updateProjectionMatrix();
    worldRenderer.setSize(width, height);
  };

  window.addEventListener("resize", resizeWorld);

  document.getElementById("location-label").textContent =
    `Exploring ${country.name} — use W, A, S, D to move!`;
}
// START APPLICATION

displayCountries();

createGlobe("home-globe");
createGlobe("globe-canvas");

// Hide loading screen after the page has started.
window.addEventListener("load", () => {
  setTimeout(() => {
    const loading = document.getElementById("loading-screen");
    loading.style.opacity = "0";

    setTimeout(() => {
      loading.hidden = true;
    }, 750);
  }, 900);
});
