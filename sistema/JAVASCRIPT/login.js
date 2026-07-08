import { mostrarAlerta } from "./funcionesusuario.js";
import { ingresoLogin } from "./API.js";

(function() {
    const formulario = document.querySelector('#formularioUsuario');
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
            ingresoLogin(trabajador);
            
        }
    }
})();