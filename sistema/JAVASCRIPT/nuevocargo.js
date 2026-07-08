import {nuevoCargo} from './API.js';
import {mostrarAlerta} from './funcionesusuario.js';

(function(){
    const formulario = document.querySelector('#formulario5')
    formulario.addEventListener('submit',validarcargos);

    async function validarcargos(e) {
        e.preventDefault();
        const codCargo = document.querySelector('#codCargo').value;
        const cargo = document.querySelector('#cargo').value;
    
        const cargos= {
            codCargo,
            cargo
        }
        

        // Validación de campos y contraseña
        if (codCargo === '' || cargo === '') {
            mostrarAlerta('Tiene que llenar los campos son obligatorios');
        }  else {
            nuevoCargo(cargos);
        }
    } 
})();