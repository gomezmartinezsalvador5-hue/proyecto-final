import {nuevoClienteweb} from './API.js';
import {mostrarAlerta} from './funcionesusuario.js';
import { obtenerDistrito4web} from './API.js';
(function(){
    const formulario = document.querySelector('#formularioCliente1')
    const selectDistrito = document.querySelector('#cpostal');
    const distritoSeleccionada = document.querySelector('#distritoSeleccionada');

    document.addEventListener('DOMContentLoaded', async () => {
       
        const distritos = await obtenerDistrito4web();
        const selectDistritos = document.querySelector('#cpostal');
        distritos.forEach(distritot => {
            const option = document.createElement('option');
            option.value = distritot.cpostal;
            option.textContent = distritot.distrito;
            selectDistritos.appendChild(option);
        });

      
    });
    // Event listeners para actualizar la tabla en tiempo real
    selectDistrito.addEventListener('change', () => {
        const selectedDistritoText = selectDistrito.options[selectDistrito.selectedIndex].text;
        distritoSeleccionada.textContent = selectedDistritoText !== 'Seleccionar Distrito' ? selectedDistritoText : '-';
    });

   

    formulario.addEventListener('submit',validardistrito);

    async function validardistrito(e) {
        e.preventDefault();
       
        const nombres = document.querySelector('#nombres').value || '';
        const apellidos = document.querySelector('#apellidos').value || '';
        const telefono = document.querySelector('#telefono').value || '';
        const email = document.querySelector('#email').value || '';
        const fec_Registro = document.querySelector('#fec_Registro').value || '';
        const cpostal = selectDistrito.value || '';  
        const fec_Nac = document.querySelector('#fec_Nac').value || '';
        const dni = document.querySelector('#dni').value || '';
        const sexo = document.querySelector('#sexo').value || '';
        const estado_Cliente = document.querySelector('#estado_Cliente').value || '';
        const direccion = document.querySelector('#direccion').value || '';
        
    
        if (!cpostal ) {
            mostrarAlerta("Seleccione Distrito correctamente.");
            return;
        }
     
        const clientes= {
           
            nombres,
            apellidos,
            telefono,
            email,
            fec_Registro,
            cpostal,
            fec_Nac,
            dni,
            sexo,
            estado_Cliente, 
            direccion
        }
        

        // Validación de campos y contraseña
        if ( nombres === '', apellidos === '' || telefono === ''|| fec_Registro === '', cpostal === '' ||  fec_Nac === '' || dni === ''
            || sexo === '', direccion === '' || estado_Cliente === ''
        ) {
            mostrarAlerta('Tiene que llenar los campos son obligatorios');
        }  else {
            nuevoClienteweb(clientes);
        }
    } 

   
    
})();