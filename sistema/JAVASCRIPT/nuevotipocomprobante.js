import {nuevoTipoComprobante} from './API.js';
import {mostrarAlerta} from './funcionesusuario.js';

(function(){
    const formulario = document.querySelector('#formulariotipoComprobante')
    formulario.addEventListener('submit',validararea);

    async function validararea(e) {
        e.preventDefault();
        const codTipoComprobante = document.querySelector('#codTipoComprobante').value;
        const tipoComprobante = document.querySelector('#tipoComprobante').value;
    
        const tipos= {
            codTipoComprobante,
            tipoComprobante
        }
        

        // Validación de campos y contraseña
        if (tipoComprobante === '' || codTipoComprobante === '') {
            mostrarAlerta('Tiene que llenar los campos son obligatorios');
        }  else {
            nuevoTipoComprobante(tipos);
        }
    } 
})();