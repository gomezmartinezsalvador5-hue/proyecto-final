import {nuevoMaterial} from './API.js';
import {mostrarAlerta} from './funcionesusuario.js';
import { obtenerMarca3, obtenerTipoMaterial3 } from './API.js';
(function(){
    const formulario = document.querySelector('#formularioMaterial')
    const selectMarca = document.querySelector('#codMarca');
    const selectTipoMaterial = document.querySelector('#codTipoMaterial');
    const marcaSeleccionada = document.querySelector('#marcaSeleccionada');
    const tipoSeleccionada = document.querySelector('#tipoSeleccionada');
    

    document.addEventListener('DOMContentLoaded', async () => {
       
        const marcas = await obtenerMarca3();
        const selectmarcas = document.querySelector('#codMarca');
        marcas.forEach(marcat => {
            const option = document.createElement('option');
            option.value = marcat.codMarca;
            option.textContent = marcat.marca;
            selectmarcas.appendChild(option);
        });

        
        const tipomateriales = await obtenerTipoMaterial3();
        const selecttipos = document.querySelector('#codTipoMaterial');
        tipomateriales.forEach(tipost => {
            const option = document.createElement('option');
            option.value = tipost.codTipoMaterial;
            option.textContent = tipost.tipoMaterial;
            selecttipos.appendChild(option);
        });

        
    });
    // Event listeners para actualizar la tabla en tiempo real
    selectMarca.addEventListener('change', () => {
        const selectedMarcaText = selectMarca.options[selectMarca.selectedIndex].text;
        marcaSeleccionada.textContent = selectedMarcaText !== 'Seleccionar Marca' ? selectedMarcaText : '-';
    });

    selectTipoMaterial.addEventListener('change', () => {
        const selectedTipoText = selectTipoMaterial.options[selectTipoMaterial.selectedIndex].text;
        tipoSeleccionada.textContent = selectedTipoText !== 'Seleccionar Tipo' ? selectedTipoText : '-';
    });
   
    

    formulario.addEventListener('submit',validardistrito);

    async function validardistrito(e) {
        e.preventDefault();
        const codMaterial = document.querySelector('#codMaterial').value || '';
        const material = document.querySelector('#material').value || '';
        const codMarca = selectMarca.value || ''; 
        const codTipoMaterial = selectTipoMaterial.value || '';        
        const descripcion = document.querySelector('#descripcion').value || '';
        const precio_Compra = parseFloat(document.querySelector('#precio_Compra').value || 0).toFixed(2);
        const unimed = document.querySelector('#unimed').value || '';
        const ancho = parseFloat(document.querySelector('#ancho').value || 0).toFixed(2);
        const alto = parseFloat(document.querySelector('#alto').value || 0).toFixed(2);
        const espesor = parseFloat(document.querySelector('#espesor').value || 0).toFixed(2);
        const stock = parseInt(document.querySelector('#stock').value,10) || '';
        const estado_Material = document.querySelector('#estado_Material').value || '';
        
    
        if (!codMarca || !codTipoMaterial ) {
            mostrarAlerta("Seleccione Marca y Tipo Material correctamente.");
            return;
        }
       
        const materiales= {
            codMaterial,
            material,
            codMarca,
            codTipoMaterial,
            descripcion,
            precio_Compra,
            unimed,
            ancho,
            alto,
            espesor,
            stock,
            estado_Material 
        }
        

        // Validación de campos y contraseña
        if (codMaterial === '' || material === '', codMarca === '' || codTipoMaterial === ''|| descripcion === '', precio_Compra === '' || unimed === ''
            || ancho === '', alto === '' || espesor === ''|| stock === '', estado_Material === '' 
        ) {
            mostrarAlerta('Tiene que llenar los campos son obligatorios');
        }  else {
            nuevoMaterial(materiales);
        }
    } 
   
})();