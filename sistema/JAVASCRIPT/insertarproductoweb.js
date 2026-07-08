import { obtenerproductoweb } from "./API.js";

(function () {
    const listado = document.querySelector('#listado-clientes');

    document.addEventListener('DOMContentLoaded', mostrarEmpleados);

    async function mostrarEmpleados() {
        const productos = await obtenerproductoweb();

        productos.forEach(producto => {
            const { descripcion, foto,codProducto } = producto;

            const card = document.createElement('div');
            card.classList.add('card');

            card.innerHTML = `
                <img src="data:image/jpeg;base64,${foto}" alt="Foto de ${descripcion}">
                <p>${descripcion}</p>
                <button class="agregar-carrito" data-id="${codProducto}">Agregar al carrito</button>
            `;
            
            
            listado.appendChild(card);
            card.querySelector('.agregar-carrito').addEventListener('click', () => {
                console.log('Producto agregado:', producto); 
                agregarAlCarrito(producto);
                actualizarContadorCarrito();
            });
            
        });
       
    }
    function agregarAlCarrito(producto) {
        const carrito = JSON.parse(localStorage.getItem('carrito')) || [];
    
        const existe = carrito.find(item => item.codProducto === producto.codProducto);
    
        if (existe) {
            existe.cantidad += 1;
        } else {
            producto.cantidad = 1;
            carrito.push(producto);
        }
    
        localStorage.setItem('carrito', JSON.stringify(carrito));
    
        actualizarContadorCarrito(); // opcional para mostrar el número actualizado
    }
    function actualizarContadorCarrito() {
        const carrito = JSON.parse(localStorage.getItem('carrito')) || [];
        const total = carrito.reduce((sum, item) => sum + item.cantidad, 0);
        document.getElementById('contador-carrito').textContent = total;
    }
})();

