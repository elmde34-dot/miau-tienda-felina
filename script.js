const productos = [
    { id: 1, nombre: "Rascador Miau", precio: 25, img: "🐾" },
    { id: 2, nombre: "Atún Premium", precio: 5, img: "🐟" },
    { id: 3, nombre: "Juguete Ratón", precio: 10, img: "🐭" },
    { id: 4, nombre: "Cama Michi", precio: 40, img: "🐱" }
];

let carrito = [];
let usuarioLogueado = false;

// --- 1. CARGA SEGURA DE LA PÁGINA ---
window.addEventListener('load', () => {
    console.log("Página cargada al 100% 🐾");
    
    // Verificar si ya inició sesión antes
    const usuario = localStorage.getItem('miau_nombre');
    if(usuario) {
        usuarioLogueado = true;
        document.getElementById('usuario-saludo').innerText = "✨ Hola, " + usuario + " 🐾";
    }

    renderProductos(productos);

    // --- 2. EL BOTÓN "IR A PAGAR" (MÁXIMA PRIORIDAD) ---
    const btnPagar = document.getElementById('btn-ir-a-pagar');
    
    if (btnPagar) {
        btnPagar.onclick = function() {
            console.log("Botón presionado...");
            
            if (carrito.length === 0) {
                alert("¡Tu carrito está vacío, Karen! Agrega algo primero 😿");
                return;
            }

            // Ocultamos el carrito
            document.getElementById('carrito-section').style.display = 'none';

            // Si no está logueado, mostramos registro. Si sí, mostramos pago.
            if (!usuarioLogueado) {
                document.getElementById('seccion-auth').style.display = 'block';
            } else {
                document.getElementById('seccion-pago').style.display = 'block';
            }
            window.scrollTo(0, 0);
        };
    } else {
        console.error("No encontré el botón con id 'btn-ir-a-pagar'");
    }
});

// --- 3. FUNCIONES DE LA TIENDA ---
function renderProductos(lista) {
    const contenedor = document.getElementById('productos');
    if(!contenedor) return;
    contenedor.innerHTML = "";
    lista.forEach(p => {
        contenedor.innerHTML += `
            <div class="producto-card">
                <div style="font-size:50px">${p.img}</div>
                <h3>${p.nombre}</h3>
                <p>$${p.precio}</p>
                <button onclick="agregarAlCarrito(${p.id})">Agregar 🐾</button>
            </div>`;
    });
}

document.getElementById('buscador').oninput = (e) => {
    const term = e.target.value.toLowerCase();
    const filtrados = productos.filter(p => p.nombre.toLowerCase().includes(term));
    renderProductos(filtrados);
};

function agregarAlCarrito(id) {
    const p = productos.find(item => item.id === id);
    carrito.push(p);
    actualizarCarrito();
}

function actualizarCarrito() {
    const lista = document.getElementById('lista-carrito');
    lista.innerHTML = "";
    let total = 0;
    carrito.forEach(p => {
        total += p.precio;
        lista.innerHTML += `<li>${p.nombre} - $${p.precio}</li>`;
    });
    document.getElementById('total-precio').innerText = total;
}

document.getElementById('vaciar-carrito').onclick = () => {
    carrito = [];
    actualizarCarrito();
};

// --- 4. LOGIN / REGISTRO ---
function mostrarLogin() {
    document.getElementById('contenedor-registro').style.display = 'none';
    document.getElementById('contenedor-login').style.display = 'block';
}

function mostrarRegistro() {
    document.getElementById('contenedor-login').style.display = 'none';
    document.getElementById('contenedor-registro').style.display = 'block';
}

document.getElementById('formulario-registro').onsubmit = function() {
    const nombre = document.getElementById('reg-nombre').value;
    localStorage.setItem('miau_nombre', nombre);
    localStorage.setItem('miau_email', document.getElementById('reg-email').value);
};

document.getElementById('formulario-login').onsubmit = (e) => {
    e.preventDefault();
    const emailIng = document.getElementById('login-email').value;
    const emailGuardado = localStorage.getItem('miau_email');
    if(emailIng === emailGuardado) {
        usuarioLogueado = true;
        location.reload(); // Recarga para aplicar login
    } else {
        alert("Email no encontrado 😿");
    }
};

// --- 5. PAGO Y GATITOS ---
document.getElementById('formulario-tarjeta').onsubmit = (e) => {
    e.preventDefault();
    lanzarGatitos();
    alert("¡Pago Exitoso! ✨🐾");
    carrito = [];
    actualizarCarrito();
    document.getElementById('seccion-pago').style.display = 'none';
    document.getElementById('carrito-section').style.display = 'block';
};

function lanzarGatitos() {
    const c = document.getElementById('celebracion-miau');
    c.style.display = 'block';
    c.innerHTML = "";
    for(let i=0; i<20; i++) {
        const g = document.createElement('div');
        g.className = 'gato-animado';
        g.innerText = '🐱';
        g.style.left = Math.random() * 100 + 'vw';
        c.appendChild(g);
    }
    setTimeout(() => c.style.display = 'none', 3000);
}
// Registro corregido para Matias
document.getElementById('formulario-registro').onsubmit = function(e) {
    // 1. Guardamos tus datos localmente ANTES de que se envíe el mail
    const nombre = document.getElementById('reg-nombre').value;
    const email = document.getElementById('reg-email').value;
    
    localStorage.setItem('miau_nombre', nombre);
    localStorage.setItem('miau_email', email);
    
    // 2. Avisamos al sistema que ya estás logueado
    usuarioLogueado = true;
    
    // Nota: El formulario seguirá enviando el mail a Formspree, 
    // pero ahora los datos ya quedaron guardados en tu compu.
    alert("¡Miau! Cuenta creada, Matias. Datos enviados a tu Gmail.");
};


