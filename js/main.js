import * as THREE from 'three';

// --- THREE.JS SETUP ---
const container = document.getElementById('canvas-container');

// Scene
const scene = new THREE.Scene();
// Fog to blend deep into the background (matching CSS)
scene.fog = new THREE.FogExp2(0x050505, 0.002);

// Camera
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 30;

// Renderer
const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);
container.appendChild(renderer.domElement);

// --- OBJECTS ---
const objects = [];

// Material: Wireframe / Points / Glassy mix
const material1 = new THREE.MeshBasicMaterial({
    color: 0xffffff,
    wireframe: true,
    transparent: true,
    opacity: 0.1
});

const material2 = new THREE.MeshStandardMaterial({
    color: 0x111111,
    roughness: 0.1,
    metalness: 0.8,
    emissive: 0xffffff,
    emissiveIntensity: 0.1
});

// --- EARTH SETUP ---
const earthGroup = new THREE.Group();
earthGroup.position.set(15, 5, -10); // Position on the right
scene.add(earthGroup);
objects.push(earthGroup);

// Earth Core (Dark Glossy)
const earthGeo = new THREE.SphereGeometry(12, 64, 64);
const earthMat = new THREE.MeshStandardMaterial({
    color: 0x050505,
    roughness: 0.2,
    metalness: 0.9,
    emissive: 0x001133,
    emissiveIntensity: 0.2
});
const earthMesh = new THREE.Mesh(earthGeo, earthMat);
earthGroup.add(earthMesh);

// Earth Wireframe (Holographic Cyan)
const wireframeGeo = new THREE.WireframeGeometry(earthGeo);
const wireframeMat = new THREE.LineBasicMaterial({
    color: 0x00FFFF, // Brighter Cyan
    transparent: true,
    opacity: 0.15
});
const earthWireframe = new THREE.LineSegments(wireframeGeo, wireframeMat);
earthGroup.add(earthWireframe);

// Atmosphere (larger glow)
const atmosGeo = new THREE.SphereGeometry(15, 64, 64);
const atmosMat = new THREE.MeshBasicMaterial({
    color: 0x00FFFF,
    transparent: true,
    opacity: 0.03,
    side: THREE.BackSide,
    blending: THREE.AdditiveBlending
});
const atmosphere = new THREE.Mesh(atmosGeo, atmosMat);
earthGroup.add(atmosphere);

// Inner Ring
const ringGeo = new THREE.TorusGeometry(18, 0.15, 16, 100);
const ringMat = new THREE.MeshBasicMaterial({ color: 0xFFFFFF, transparent: true, opacity: 0.2 });
const ring = new THREE.Mesh(ringGeo, ringMat);
ring.rotation.x = Math.PI / 2;
ring.rotation.y = Math.PI / 8;
earthGroup.add(ring);

// Outer Ring (New)
const ringGeo2 = new THREE.TorusGeometry(22, 0.05, 16, 100);
const ring2 = new THREE.Mesh(ringGeo2, ringMat);
ring2.rotation.x = Math.PI / 1.8;
ring2.rotation.y = -Math.PI / 6;
earthGroup.add(ring2);



// Geometry 3: Floating particles/spheres
const particleGeo = new THREE.SphereGeometry(0.2, 8, 8);
const particleMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.6 });

for (let i = 0; i < 50; i++) {
    const particle = new THREE.Mesh(particleGeo, particleMat);
    particle.position.set(
        (Math.random() - 0.5) * 60,
        (Math.random() - 0.5) * 60,
        (Math.random() - 0.5) * 40
    );
    scene.add(particle);
    objects.push(particle);
}

// Lights
const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
scene.add(ambientLight);

const pointLight = new THREE.PointLight(0xffffff, 1);
pointLight.position.set(10, 10, 10);
scene.add(pointLight);



// --- ANIMATION & INTERACTION ---

let scrollY = 0;
let mouseX = 0;
let mouseY = 0;

// Scroll Listener
window.addEventListener('scroll', () => {
    scrollY = window.scrollY;
});

// Mouse Listener
window.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth) * 2 - 1;
    mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
});

// Resize Listener
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// Animation Loop
const clock = new THREE.Clock();

function animate() {
    requestAnimationFrame(animate);

    const time = clock.getElapsedTime();

    // Rotate main shapes
    if (earthGroup) {
        earthGroup.rotation.y = time * 0.1; // Rotate Earth
        earthGroup.children[3].rotation.z = time * 0.2; // Inner Ring
        earthGroup.children[4].rotation.z = -time * 0.15; // Outer Ring (Counter-rotate)
    }



    // Gentle floating for particles
    objects.slice(1).forEach((obj, i) => {
        obj.position.y += Math.sin(time + i) * 0.01;
    });



    // Parallax & Mouse Influence
    camera.position.y = -scrollY * 0.01;
    camera.position.x += (mouseX * 0.5 - camera.position.x) * 0.05;
    camera.position.y += (mouseY * 0.5 - camera.position.y) * 0.05;

    camera.lookAt(0, 0, 0);

    renderer.render(scene, camera);
}

animate();

// --- DOM ANIMATIONS (Scroll Observer) ---
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            // Optional: trigger specific 3D effects based on section
        }
    });
}, observerOptions);

document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
});

// --- COUNTER ANIMATION ---
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const target = entry.target;
            const targetValue = parseInt(target.getAttribute('data-target'));
            const suffix = target.getAttribute('data-suffix') || '';
            let current = 0;
            const duration = 2000; // 2 seconds
            const increment = targetValue / (duration / 16); // 60fps
            
            const updateCounter = () => {
                current += increment;
                if (current < targetValue) {
                    target.textContent = Math.floor(current) + suffix;
                    requestAnimationFrame(updateCounter);
                } else {
                    target.textContent = targetValue + suffix;
                }
            };
            
            requestAnimationFrame(updateCounter);
            counterObserver.unobserve(target);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-number').forEach(stat => {
    counterObserver.observe(stat);
});

// --- MOBILE NAV TOGGLE ---
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('is-active');
        navLinks.classList.toggle('active');
    });

    // Close menu when a link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('is-active');
            navLinks.classList.remove('active');
        });
    });
}

// --- PROJECT MODAL LOGIC ---
const projectLinks = document.querySelectorAll('.project-link, .project-tile'); // Select both for better UX
const modal = document.getElementById('server-error-modal');
const closeModalBtn = document.getElementById('close-modal-btn');

if (modal && closeModalBtn) {
    // Function to open modal
    const openModal = (e) => {
        e.preventDefault();
        modal.classList.remove('vanishing'); // Ensure vanishing class is gone
        modal.classList.add('active');
    };

    // Attach to all project links
    projectLinks.forEach(link => {
        link.addEventListener('click', openModal);
    });

    // Function to close modal "like light"
    closeModalBtn.addEventListener('click', () => {
        modal.classList.add('vanishing');

        // Wait for animation to finish before removing active class
        setTimeout(() => {
            modal.classList.remove('active');
            modal.classList.remove('vanishing');
        }, 300); // Matches CSS animation duration
    });

    // Optional: Close on backdrop click (standard UX)
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.add('vanishing');
            setTimeout(() => {
                modal.classList.remove('active');
                modal.classList.remove('vanishing');
            }, 300);
        }
    });
}



