import {nuevoUsuarioEmpleado} from './API.js';
import {mostrarAlerta} from './funcionesusuario.js';

(function(){
    const formulario = document.querySelector('#formulario9')
    formulario.addEventListener('submit',validardistrito);

    async function validardistrito(e) {
        e.preventDefault();
        const codEmpleado = document.querySelector('#codEmpleado').value;
        const codUsuario = document.querySelector('#codUsuario').value;
        const password = document.querySelector('#password').value;
        const fec_Registro = document.querySelector('#fec_Registro').value;
        const estado_Usuario = document.querySelector('#estado_Usuario').value;
    
        const usuarios= {
            codEmpleado,
            codUsuario,
            password,
            fec_Registro,
            estado_Usuario,
            empleado: { codEmpleado }
        }
        
        console.log('Datos enviados:', usuarios);
        // Validación de campos y contraseña
        if (codEmpleado === '' || codUsuario === ''|| password === ''|| fec_Registro === ''|| estado_Usuario === '') {
            mostrarAlerta('Tiene que llenar los campos son obligatorios');
        }  else {
            try {
                const respuesta = await nuevoUsuarioEmpleado(usuarios);
                console.log('Respuesta:', respuesta);
            } catch (error) {
                console.error('Error en validardistrito:', error);
            }
        }
    } 
})();