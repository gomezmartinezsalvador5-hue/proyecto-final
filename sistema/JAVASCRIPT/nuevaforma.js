import {nuevaFormaPago} from './API.js';
import {mostrarAlerta} from './funcionesusuario.js';

(function(){
    const formulario = document.querySelector('#formularioFormapago')
    formulario.addEventListener('submit',validarMarca);

    async function validarMarca(e) {
        e.preventDefault();
        const codFormaPago = document.querySelector('#codFormaPago').value;
        const formaPago = document.querySelector('#formaPago').value;
    
        const formas= {
            codFormaPago,
            formaPago
        }
        

        // Validación de campos y contraseña
        if (formaPago === '' || codFormaPago === '') {
            mostrarAlerta('Tiene que llenar los campos son obligatorios');
        }  else {
            nuevaFormaPago(formas);
        }
    } 
})();