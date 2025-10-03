// Inicializar escena, cámara y render
const escena = new THREE.Scene();
const camara = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const render = new THREE.WebGLRenderer();
render.setSize(window.innerWidth, window.innerHeight);
document.getElementById("contenedor").appendChild(render.domElement);

// Crear un cubo
const geometria = new THREE.BoxGeometry();
const material = new THREE.MeshBasicMaterial({ color: 0x3498db, wireframe: false });
const cubo = new THREE.Mesh(geometria, material);
escena.add(cubo);

// Posicionar la cámara
camara.position.z = 5;

// Animación
function animar() {
    requestAnimationFrame(animar);

    cubo.rotation.x += 0.01;
    cubo.rotation.y += 0.01;

    render.render(escena, camara);
}
animar();

// Ajuste cuando se cambia el tamaño de la ventana
window.addEventListener("resize", () => {
    camara.aspect = window.innerWidth / window.innerHeight;
    camara.updateProjectionMatrix();
    render.setSize(window.innerWidth, window.innerHeight);
});
