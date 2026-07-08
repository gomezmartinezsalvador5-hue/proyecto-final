import {nuevoTipoPedido} from './API.js';
import {mostrarAlerta} from './funcionesusuario.js';

(function(){
    const formulario = document.querySelector('#formularioTipoPedido')
    formulario.addEventListener('submit',validararea);

    async function validararea(e) {
        e.preventDefault();
        const codTipoPedido = document.querySelector('#codTipoPedido').value;
        const tipoPedido = document.querySelector('#tipoPedido').value;
    
        const tipos= {
            codTipoPedido,
            tipoPedido
        }
        

        // Validación de campos y contraseña
        if (tipoPedido === '' || codTipoPedido === '') {
            mostrarAlerta('Tiene que llenar los campos son obligatorios');
        }  else {
            nuevoTipoPedido(tipos);
        }
    } 
})();