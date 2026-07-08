import {nuevoUsuarioCliente} from './API.js';
import {mostrarAlerta} from './funcionesusuario.js';

(function(){
    const formulario = document.querySelector('#formularioUsuarioCliente1')
    formulario.addEventListener('submit',validardistrito);

    async function validardistrito(e) {
        e.preventDefault();
        const codCliente = document.querySelector('#codCliente').value;
        const codUsuario = document.querySelector('#codUsuario').value;
        const password = document.querySelector('#password').value;
        const fec_Creacion = document.querySelector('#fec_Creacion').value;
        const estado_Usuario = document.querySelector('#estado_Usuario').value;
    
        const usuarios= {
            codCliente,
            codUsuario,
            password,
            fec_Creacion,
            estado_Usuario,
            cliente: { codCliente }
        }
        
        console.log('Datos enviados:', usuarios);
        // Validación de campos y contraseña
        if (codCliente === '' || codUsuario === ''|| password === ''|| fec_Creacion === ''|| estado_Usuario === '') {
            mostrarAlerta('Tiene que llenar los campos son obligatorios');
        }  else {
            try {
                const respuesta = await nuevoUsuarioCliente(usuarios);
                console.log('Respuesta:', respuesta);
            } catch (error) {
                console.error('Error en validardistrito:', error);
            }
        }
    } 
})();