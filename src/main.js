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
