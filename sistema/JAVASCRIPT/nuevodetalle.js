import { obtenerProductos7, nuevaDetallePedido, obtenerPedidos7, obtenerTipoMaterial7 } from './API.js';

(function () {
    const formulario = document.querySelector('#formulariodetalle1');
    const selectPedido = document.querySelector('#numPedido');
    const selectProducto = document.querySelector('#codProducto');
    const selectTipoMaterial = document.querySelector('#codTipoMaterial');
    const numPedidoSeleccionada = document.querySelector('#numPedidoSeleccionada');
    const productoSeleccionada = document.querySelector('#productoSeleccionada');
    const tipomaterialSeleccionada = document.querySelector('#tipomaterialSeleccionada');
    const inputPrecioUnitario = document.querySelector('#precioUnitario');

    document.addEventListener('DOMContentLoaded', async () => {
        // Obtener los pedidos
        const pedidos = await obtenerPedidos7();
        pedidos.forEach(pedido => {
            const option = document.createElement('option');
            option.value = pedido.numPedido;
            option.textContent = pedido.numPedido;
            selectPedido.appendChild(option);
        });

        // Obtener los productos
        const productos = await obtenerProductos7();
        productos.forEach(producto => {
            const option = document.createElement('option');
            option.value = producto.codProducto;
            option.textContent = producto.descripcion;
            selectProducto.appendChild(option);
        });

        // Obtener los tipos de material
        const tipos = await obtenerTipoMaterial7();
        tipos.forEach(tipo => {
            const option = document.createElement('option');
            option.value = tipo.codTipoMaterial;
            option.textContent = tipo.tipoMaterial;
            selectTipoMaterial.appendChild(option);
        });
    });

    // Actualizar el texto de las opciones seleccionadas
    selectPedido.addEventListener('change', () => {
        const selectedpedidoText = selectPedido.options[selectPedido.selectedIndex].text;
        numPedidoSeleccionada.textContent = selectedpedidoText !== 'Seleccionar Pedido' ? selectedpedidoText : '-';
    });

    selectProducto.addEventListener('change', async () => {
        const selectedproductoText = selectProducto.options[selectProducto.selectedIndex].text;
        productoSeleccionada.textContent = selectedproductoText !== 'Seleccionar Producto' ? selectedproductoText : '-';

        // Obtener el precio del producto seleccionado
        const selectedCodProducto = selectProducto.value;

        try {
            const productos = await obtenerProductos7();
            const productoSeleccionado = productos.find(p => p.codProducto === selectedCodProducto);
            if (productoSeleccionado) {
                inputPrecioUnitario.value = productoSeleccionado.precio_Venta.toFixed(2);
            }
        } catch (error) {
            console.error('Error al obtener el precio del producto:', error);
            inputPrecioUnitario.value = 'Error';
        }
    });

    selectTipoMaterial.addEventListener('change', () => {
        const selectedtipoText = selectTipoMaterial.options[selectTipoMaterial.selectedIndex].text;
        tipomaterialSeleccionada.textContent = selectedtipoText !== 'Seleccionar Tipo' ? selectedtipoText : '-';
    });

    formulario.addEventListener('submit', validardistrito);

    async function validardistrito(e) {
        e.preventDefault();
 
        const numPedido = parseInt(selectPedido.value || '', 10);
        const codProducto = selectProducto.value || '';
        const codTipoMaterial = selectTipoMaterial.value || '';
        const cantidad = parseInt(document.querySelector('#cantidad').value, 10) || '';
        const precioUnitario = parseFloat(inputPrecioUnitario.value || 0);

        // Crear el objeto DetallesPedido de acuerdo al formato esperado
        const detalles = {
            numPedido,
            codProducto,
            codTipoMaterial,
            cantidad,
            precioUnitario,
            producto: {
                codProducto: codProducto,
                producto: selectProducto.options[selectProducto.selectedIndex].text,
                descripcion: '', // Si necesitas más información sobre el producto, puedes agregar aquí
                precioVenta: precioUnitario
            },
            tipoMaterial: {
                codTipoMaterial: codTipoMaterial,
                tipoMaterial: selectTipoMaterial.options[selectTipoMaterial.selectedIndex].text
            }
        };

        if (numPedido === '' || codProducto === '' || codTipoMaterial === '' || cantidad === '' || precioUnitario === '') {
            mostrarAlerta('Todos los campos son obligatorios');
        } else {
            // Enviar los detalles al servidor
            await nuevaDetallePedido(detalles);
        }
    }

})();
