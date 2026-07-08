import {nuevaMarca} from './API.js';
import {mostrarAlerta} from './funcionesusuario.js';

(function(){
    const formulario = document.querySelector('#formularioMarca')
    formulario.addEventListener('submit',validarMarca);

    async function validarMarca(e) {
        e.preventDefault();
        const codMarca = document.querySelector('#codMarca').value;
        const marca = document.querySelector('#marca').value;
    
        const marcas= {
            codMarca,
            marca
        }
        

        // Validación de campos y contraseña
        if (marca === '' || codMarca === '') {
            mostrarAlerta('Tiene que llenar los campos son obligatorios');
        }  else {
            nuevaMarca(marcas);
        }
    } 
})();