// Three.js 3D Product Viewer
class ProductViewer {
    constructor() {
        this.container = document.getElementById('canvas-container');
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.controls = null;
        this.model = null;
        this.raycaster = new THREE.Raycaster();
        this.mouse = new THREE.Vector2();
        
        this.init();
        this.setupLights();
        this.createProduct();
        this.setupControls();
        this.setupEventListeners();
        this.animate();
    }

    init() {
        // Scene Setup
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x1a1f3a);
        this.scene.fog = new THREE.Fog(0x1a1f3a, 100, 1000);

        // Camera Setup
        const width = this.container.clientWidth;
        const height = this.container.clientHeight;
        this.camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
        this.camera.position.set(0, 0, 5);

        // Renderer Setup
        this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        this.renderer.setSize(width, height);
        this.renderer.setPixelRatio(window.devicePixelRatio);
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFShadowShadowMap;
        
        this.container.innerHTML = '';
        this.container.appendChild(this.renderer.domElement);

        // Handle window resize
        window.addEventListener('resize', () => this.onWindowResize());
    }

    setupLights() {
        // Ambient Light
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
        this.scene.add(ambientLight);

        // Directional Light 1
        const dirLight1 = new THREE.DirectionalLight(0x6366f1, 0.8);
        dirLight1.position.set(5, 10, 7);
        dirLight1.castShadow = true;
        dirLight1.shadow.mapSize.width = 2048;
        dirLight1.shadow.mapSize.height = 2048;
        dirLight1.shadow.camera.near = 0.5;
        dirLight1.shadow.camera.far = 50;
        this.scene.add(dirLight1);

        // Directional Light 2 (Fill Light)
        const dirLight2 = new THREE.DirectionalLight(0xec4899, 0.5);
        dirLight2.position.set(-5, 5, -7);
        this.scene.add(dirLight2);

        // Point Light
        const pointLight = new THREE.PointLight(0x10b981, 0.4);
        pointLight.position.set(0, 10, 0);
        this.scene.add(pointLight);
    }

    createProduct() {
        // Create a group for the product
        this.model = new THREE.Group();

        // Main body - Cube with gradient-like appearance
        const bodyGeometry = new THREE.BoxGeometry(2, 2.5, 2);
        const bodyMaterial = new THREE.MeshStandardMaterial({
            color: 0x6366f1,
            metalness: 0.7,
            roughness: 0.2,
            emissive: 0x3b3fb6,
            emissiveIntensity: 0.2
        });
        const bodyCube = new THREE.Mesh(bodyGeometry, bodyMaterial);
        bodyCube.castShadow = true;
        bodyCube.receiveShadow = true;
        this.model.add(bodyCube);

        // Accent piece - Sphere
        const sphereGeometry = new THREE.SphereGeometry(0.6, 32, 32);
        const sphereMaterial = new THREE.MeshStandardMaterial({
            color: 0xec4899,
            metalness: 0.8,
            roughness: 0.1,
            emissive: 0xec4899,
            emissiveIntensity: 0.3
        });
        const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
        sphere.position.z = 1.3;
        sphere.castShadow = true;
        sphere.receiveShadow = true;
        this.model.add(sphere);

        // Accent piece - Cylinder
        const cylinderGeometry = new THREE.CylinderGeometry(0.4, 0.4, 1.5, 16);
        const cylinderMaterial = new THREE.MeshStandardMaterial({
            color: 0x10b981,
            metalness: 0.6,
            roughness: 0.3,
            emissive: 0x10b981,
            emissiveIntensity: 0.2
        });
        const cylinder = new THREE.Mesh(cylinderGeometry, cylinderMaterial);
        cylinder.position.set(-1.2, 0, 0);
        cylinder.castShadow = true;
        cylinder.receiveShadow = true;
        this.model.add(cylinder);

        // Accent piece - Torus
        const torusGeometry = new THREE.TorusGeometry(1, 0.4, 8, 16);
        const torusMaterial = new THREE.MeshStandardMaterial({
            color: 0xfbbf24,
            metalness: 0.9,
            roughness: 0.05,
            emissive: 0xfbbf24,
            emissiveIntensity: 0.2
        });
        const torus = new THREE.Mesh(torusGeometry, torusMaterial);
        torus.position.set(1.2, 0, 0);
        torus.rotationX = Math.PI / 4;
        torus.castShadow = true;
        torus.receiveShadow = true;
        this.model.add(torus);

        // Add model to scene
        this.scene.add(this.model);
    }

    setupControls() {
        // Orbit Controls for smooth interaction
        this.controls = new THREE.OrbitControls(this.camera, this.renderer.domElement);
        this.controls.enableDamping = true;
        this.controls.dampingFactor = 0.05;
        this.controls.autoRotate = true;
        this.controls.autoRotateSpeed = 2;
        this.controls.enableZoom = true;
        this.controls.enablePan = false;
        this.controls.minDistance = 3;
        this.controls.maxDistance = 15;
        this.controls.touches = {
            ONE: THREE.TOUCH.ROTATE,
            TWO: THREE.TOUCH.DOLLY_ROTATE
        };
    }

    setupEventListeners() {
        // Image Upload
        document.getElementById('image-upload').addEventListener('change', (e) => {
            this.handleImageUpload(e);
        });

        // Reset View Button
        document.getElementById('reset-btn').addEventListener('click', () => {
            this.resetView();
        });

        // AR Button
        document.getElementById('ar-btn').addEventListener('click', () => {
            this.handleARClick();
        });

        // Mouse events for tracking
        this.renderer.domElement.addEventListener('mousedown', () => {
            this.controls.autoRotate = false;
        });

        this.renderer.domElement.addEventListener('mouseup', () => {
            this.controls.autoRotate = true;
        });

        // Touch events
        this.renderer.domElement.addEventListener('touchstart', () => {
            this.controls.autoRotate = false;
        });

        this.renderer.domElement.addEventListener('touchend', () => {
            this.controls.autoRotate = true;
        });
    }

    resetView() {
        this.controls.reset();
        this.controls.autoRotate = true;
    }

    handleARClick() {
        // Check if device supports WebXR
        if (navigator.xr && navigator.xr.isSessionSupported) {
            navigator.xr.isSessionSupported('immersive-ar').then(supported => {
                if (supported) {
                    alert('🎉 AR Mode would launch here!\n\nIn a full implementation, this would:\n✅ Launch AR session\n✅ Place product in real world\n✅ Allow viewing from any angle');
                } else {
                    this.showARFallback();
                }
            }).catch(() => {
                this.showARFallback();
            });
        } else {
            this.showARFallback();
        }
    }

    showARFallback() {
        alert('📱 AR not available on this device.\n\nSupported AR Devices:\n✅ iOS 12+ with ARKit\n✅ Android with ARCore\n✅ AR-enabled Mobile Browsers\n\nFeature will work on compatible devices!');
    }

    handleImageUpload(event) {
        const file = event.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            const img = new Image();
            img.onload = () => {
                // Create canvas from image
                const canvas = document.createElement('canvas');
                const maxSize = 2048;
                let width = img.width;
                let height = img.height;

                if (width > height) {
                    if (width > maxSize) {
                        height = Math.round((height * maxSize) / width);
                        width = maxSize;
                    }
                } else {
                    if (height > maxSize) {
                        width = Math.round((width * maxSize) / height);
                        height = maxSize;
                    }
                }

                canvas.width = width;
                canvas.height = height;
                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, width, height);

                // Create product from image
                this.createProductFromImage(canvas);
                alert('✅ Image loaded! Your product is now in 3D mode.\nDrag to rotate, scroll to zoom!');
            };
            img.src = e.target.result;
        };
        reader.readAsDataURL(file);
    }

    createProductFromImage(imageData) {
        // Remove old model if exists
        if (this.model) {
            this.scene.remove(this.model);
        }

        // Create new model group
        this.model = new THREE.Group();

        // Create texture from image
        const textureLoader = new THREE.TextureLoader();
        const texture = new THREE.CanvasTexture(imageData);
        texture.minFilter = THREE.LinearFilter;
        texture.magFilter = THREE.LinearFilter;

        // Create main product with image texture
        const bodyGeometry = new THREE.BoxGeometry(2, 2.5, 2);
        const bodyMaterial = new THREE.MeshStandardMaterial({
            map: texture,
            metalness: 0.3,
            roughness: 0.4
        });
        const bodyCube = new THREE.Mesh(bodyGeometry, bodyMaterial);
        bodyCube.castShadow = true;
        bodyCube.receiveShadow = true;
        this.model.add(bodyCube);

        // Add glossy sphere for 3D effect
        const sphereGeometry = new THREE.SphereGeometry(0.6, 32, 32);
        const sphereMaterial = new THREE.MeshStandardMaterial({
            color: 0xffffff,
            metalness: 0.9,
            roughness: 0.1,
            emissive: 0x666666,
            emissiveIntensity: 0.2
        });
        const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
        sphere.position.z = 1.3;
        sphere.castShadow = true;
        sphere.receiveShadow = true;
        this.model.add(sphere);

        // Add cylinder frame
        const cylinderGeometry = new THREE.CylinderGeometry(0.4, 0.4, 1.5, 16);
        const cylinderMaterial = new THREE.MeshStandardMaterial({
            color: 0x1a1a1a,
            metalness: 0.8,
            roughness: 0.2
        });
        const cylinder = new THREE.Mesh(cylinderGeometry, cylinderMaterial);
        cylinder.position.set(-1.2, 0, 0);
        cylinder.castShadow = true;
        cylinder.receiveShadow = true;
        this.model.add(cylinder);

        // Add accent ring
        const torusGeometry = new THREE.TorusGeometry(1, 0.3, 8, 16);
        const torusMaterial = new THREE.MeshStandardMaterial({
            color: 0xfbbf24,
            metalness: 0.9,
            roughness: 0.05,
            emissive: 0xfbbf24,
            emissiveIntensity: 0.15
        });
        const torus = new THREE.Mesh(torusGeometry, torusMaterial);
        torus.position.set(1.2, 0, 0);
        torus.rotationX = Math.PI / 4;
        torus.castShadow = true;
        torus.receiveShadow = true;
        this.model.add(torus);

        // Add model to scene
        this.scene.add(this.model);
        this.resetView();
    }

    onWindowResize() {
        const width = this.container.clientWidth;
        const height = this.container.clientHeight;

        this.camera.aspect = width / height;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(width, height);
    }

    animate() {
        requestAnimationFrame(() => this.animate());

        // Update controls
        this.controls.update();

        // Render scene
        this.renderer.render(this.scene, this.camera);
    }
}

// Initialize viewer when page loads
document.addEventListener('DOMContentLoaded', () => {
    new ProductViewer();
});
