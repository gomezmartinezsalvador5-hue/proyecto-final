import {nuevoTipoMaterial} from './API.js';
import {mostrarAlerta} from './funcionesusuario.js';

(function(){
    const formulario = document.querySelector('#formularioTipoMaterial')
    formulario.addEventListener('submit',validarTipo);

    async function validarTipo(e) {
        e.preventDefault();
        const codTipoMaterial = document.querySelector('#codTipoMaterial').value;
        const tipoMaterial = document.querySelector('#tipoMaterial').value;
    
        const tipo= {
            codTipoMaterial,
            tipoMaterial
        }
        

        // Validación de campos y contraseña
        if (tipoMaterial === '' || codTipoMaterial === '') {
            mostrarAlerta('Tiene que llenar los campos son obligatorios');
        }  else {
            nuevoTipoMaterial(tipo);
        }
    } 
})();