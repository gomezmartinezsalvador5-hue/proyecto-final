import { mostrarAlerta } from "./funcionesusuario.js";
import { ingresoLoginweb } from "./API.js";

(function() {
    const formulario = document.querySelector('#formularioUsuario1');
    formulario.addEventListener('submit', loginUsuario);

    function loginUsuario(e) {
        e.preventDefault();
        const codUsuario = document.querySelector('#codUsuario').value;
        const password = document.querySelector('#password').value;

        const trabajador = {
            codUsuario,
            password
        };

        
       if (codUsuario === '' || password === '') {
            mostrarAlerta('Tiene que llenar los campos');
        } else {
            ingresoLoginweb(trabajador);
            
        }
    }
})();