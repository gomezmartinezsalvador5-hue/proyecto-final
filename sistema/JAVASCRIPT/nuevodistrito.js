import {nuevaDistrito} from './API.js';
import {mostrarAlerta} from './funcionesusuario.js';

(function(){
    const formulario = document.querySelector('#formulario3')
    formulario.addEventListener('submit',validardistrito);

    async function validardistrito(e) {
        e.preventDefault();
        const cpostal = document.querySelector('#cpostal').value;
        const distrito = document.querySelector('#distrito').value;
    
        const distritos= {
            cpostal,
            distrito
        }
        

        // Validación de campos y contraseña
        if (cpostal === '' || distrito === '') {
            mostrarAlerta('Tiene que llenar los campos son obligatorios');
        }  else {
            nuevaDistrito(distritos);
        }
    } 
})();