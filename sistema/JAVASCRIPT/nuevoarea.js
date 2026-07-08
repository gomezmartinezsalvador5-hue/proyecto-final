import {nuevaArea} from './API.js';
import {mostrarAlerta} from './funcionesusuario.js';

(function(){
    const formulario = document.querySelector('#formulario1')
    formulario.addEventListener('submit',validararea);

    async function validararea(e) {
        e.preventDefault();
        const codArea = document.querySelector('#codArea').value;
        const area = document.querySelector('#area').value;
    
        const areas= {
            codArea,
            area
        }
        

        // Validación de campos y contraseña
        if (area === '' || codArea === '') {
            mostrarAlerta('Tiene que llenar los campos son obligatorios');
        }  else {
            nuevaArea(areas);
        }
    } 
})();