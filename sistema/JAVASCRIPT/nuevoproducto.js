import {nuevoProducto} from './API.js';
import {mostrarAlerta} from './funcionesusuario.js';
import { obtenerMaterial3 } from './API.js';
(function(){
    const formulario = document.querySelector('#formularioProducto')
    const selectMaterial = document.querySelector('#codMaterial');
    const MaterialSeleccionada = document.querySelector('#materialSeleccionada');
    

    document.addEventListener('DOMContentLoaded', async () => {
       
        const areas = await obtenerMaterial3();
        const selectareas = document.querySelector('#codMaterial');
        areas.forEach(materialt => {
            const option = document.createElement('option');
            option.value = materialt.codMaterial;
            option.textContent = materialt.material;
            selectareas.appendChild(option);
        });

        
      
    });
    // Event listeners para actualizar la tabla en tiempo real
    selectMaterial.addEventListener('change', () => {
        const selectedMaterialText = selectMaterial.options[selectMaterial.selectedIndex].text;
        MaterialSeleccionada.textContent = selectedMaterialText !== 'Seleccionar Material' ? selectedMaterialText : '-';
    });

    

    formulario.addEventListener('submit',validardistrito);

    async function validardistrito(e) {
        e.preventDefault();
        const codProducto = document.querySelector('#codProducto').value || '';
        const producto = document.querySelector('#producto').value || '';
        const codMaterial = selectMaterial.value || '';  
        const descripcion = document.querySelector('#descripcion').value || '';
        const unimed = document.querySelector('#unimed').value || '';
        const ancho = parseFloat(document.querySelector('#ancho').value || 0).toFixed(2);
        const largo = parseFloat(document.querySelector('#largo').value || 0).toFixed(2);
        const alto = parseFloat(document.querySelector('#alto').value || 0).toFixed(2);
        const espesor = parseFloat(document.querySelector('#espesor').value || 0).toFixed(2);
        const precio_Venta = parseFloat(document.querySelector('#precio_Venta').value || 0).toFixed(2);
        const stock = parseInt(document.querySelector('#stock').value,10) || '';
        const estado_Producto = document.querySelector('#estado_Producto').value || '';
       
    
        if (!codMaterial ) {
            mostrarAlerta("Seleccione Material correctamente.");
            return;
        }
        const fotoInput = document.querySelector('#foto');
        const archivoFoto = fotoInput.files[0];
        let fotoBase64 = '';
    
        // Si hay un archivo de foto seleccionado, convertirlo a Base64
        if (archivoFoto) {
            fotoBase64 = await convertirABase64(archivoFoto);
        }
        console.log("Código de material:", codMaterial);

        const productos= {
            codProducto,
            producto,
            codMaterial,
            descripcion,
            unimed,
            ancho,
            largo,
            alto,
            espesor,
            precio_Venta,
            stock,
            foto: fotoBase64,
            estado_Producto,
        }
        

        // Validación de campos y contraseña
        if (codProducto === '' || producto === '', codMaterial === '' || descripcion === ''|| unimed === '', ancho === '' || largo === ''
            || alto === '', espesor === '' || precio_Venta === ''|| stock === '' || estado_Producto === '' 
          
        ) {
            mostrarAlerta('Tiene que llenar los campos son obligatorios');
        }  else {
            nuevoProducto(productos);
        }
    } 
    function convertirABase64(archivo) {
        return new Promise((resolve, reject) => {
            const lector = new FileReader();
            lector.readAsDataURL(archivo);
            lector.onload = () => resolve(lector.result.split(',')[1]); // Obtiene solo la parte Base64
            lector.onerror = error => reject(error);
        });
    }
})();