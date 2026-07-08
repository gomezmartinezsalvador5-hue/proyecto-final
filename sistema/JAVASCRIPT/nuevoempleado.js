import {nuevoEmpleado} from './API.js';
import {mostrarAlerta} from './funcionesusuario.js';
import { obtenerArea3, obtenerDistrito3,obtenerCargo3 } from './API.js';
(function(){
    const formulario = document.querySelector('#formulario7')
    const selectDistrito = document.querySelector('#cpostal');
    const selectArea = document.querySelector('#codArea');
    const selectCargos = document.querySelector('#codCargo');
    const distritoSeleccionada = document.querySelector('#distritoSeleccionada');
    const areaSeleccionada = document.querySelector('#areaSeleccionada');
    const cargoSeleccionada = document.querySelector('#cargoSeleccionada');

    document.addEventListener('DOMContentLoaded', async () => {
       
        const areas = await obtenerArea3();
        const selectareas = document.querySelector('#codArea');
        areas.forEach(areat => {
            const option = document.createElement('option');
            option.value = areat.codArea;
            option.textContent = areat.area;
            selectareas.appendChild(option);
        });

        
        const distritos = await obtenerDistrito3();
        const selectDistritos = document.querySelector('#cpostal');
        distritos.forEach(distritot => {
            const option = document.createElement('option');
            option.value = distritot.cpostal;
            option.textContent = distritot.distrito;
            selectDistritos.appendChild(option);
        });

        const cargos = await obtenerCargo3();
        const selectCargos = document.querySelector('#codCargo');
        cargos.forEach(cargot => {
            const option = document.createElement('option');
            option.value = cargot.codCargo;
            option.textContent = cargot.cargo;
            selectCargos.appendChild(option);
        });
    });
    // Event listeners para actualizar la tabla en tiempo real
    selectDistrito.addEventListener('change', () => {
        const selectedDistritoText = selectDistrito.options[selectDistrito.selectedIndex].text;
        distritoSeleccionada.textContent = selectedDistritoText !== 'Seleccionar Distrito' ? selectedDistritoText : '-';
    });

    selectArea.addEventListener('change', () => {
        const selectedAreaText = selectArea.options[selectArea.selectedIndex].text;
        areaSeleccionada.textContent = selectedAreaText !== 'Seleccionar Area' ? selectedAreaText : '-';
    });
    selectCargos.addEventListener('change', () => {
        const selectedCargosText = selectCargos.options[selectCargos.selectedIndex].text;
        cargoSeleccionada.textContent = selectedCargosText !== 'Seleccionar Cargos' ? selectedCargosText : '-';
    });
    

    formulario.addEventListener('submit',validardistrito);

    async function validardistrito(e) {
        e.preventDefault();
        const codEmpleado = document.querySelector('#codEmpleado').value || '';
        const nombres = document.querySelector('#nombres').value || '';
        const apellidos = document.querySelector('#apellidos').value || '';
        const telefono = document.querySelector('#telefono').value || '';
        const fec_Contrato = document.querySelector('#fec_Contrato').value || '';
        const cpostal = selectDistrito.value || '';  // Agregado para prevenir "undefined"
        const codarea = selectArea.value || '';        // Agregado para prevenir "undefined"
        const codcargo = selectCargos.value || '';       // Agregado para prevenir "undefined"
        const fec_Nac = document.querySelector('#fec_Nac').value || '';
        const dni = document.querySelector('#dni').value || '';
        const sueldo = parseFloat(document.querySelector('#sueldo').value || 0).toFixed(2);
        const estado_Empleado = document.querySelector('#estado_Empleado').value || '';
        const obs_Empleado = document.querySelector('#obs_Empleado').value || '';
        const sexo = document.querySelector('#sexo').value || '';
        const direccion = document.querySelector('#direccion').value || '';
        const email = document.querySelector('#email').value || '';
    
        if (!cpostal || !codarea || !codcargo) {
            mostrarAlerta("Seleccione Distrito, Área y Cargo correctamente.");
            return;
        }
        const fotoInput = document.querySelector('#foto');
        const archivoFoto = fotoInput.files[0];
        let fotoBase64 = '';
    
        // Si hay un archivo de foto seleccionado, convertirlo a Base64
        if (archivoFoto) {
            fotoBase64 = await convertirABase64(archivoFoto);
        }
        console.log("Código de área:", codarea);
console.log("Código de distrito:", cpostal);
console.log("Código de cargo:", codcargo);
        const empleados= {
            codEmpleado,
            nombres,
            apellidos,
            telefono,
            fec_Contrato,
            cpostal,
            codarea,
            codcargo,
            fec_Nac,
            dni,
            sueldo,
            foto: fotoBase64,
            estado_Empleado,
            obs_Empleado,
            sexo,
            direccion,
            email
        }
        

        // Validación de campos y contraseña
        if (codEmpleado === '' || nombres === '', apellidos === '' || telefono === ''|| fec_Contrato === '', cpostal === '' || codarea === ''
            || codcargo === '', fec_Nac === '' || dni === ''|| sueldo === '', estado_Empleado === '' || obs_Empleado === '' || obs_Empleado === ''
            || sexo === '', direccion === '' || email === ''
        ) {
            mostrarAlerta('Tiene que llenar los campos son obligatorios');
        }  else {
            nuevoEmpleado(empleados);
        }
    } 
    function convertirABase64(archivo) {
        return new Promise((resolve, reject) => {
            const lector = new FileReader();
            lector.readAsDataURL(archivo);
            lector.onload = () => resolve(lector.result.split(',')[1]); // Obtiene solo la parte Base64
            lector.onerror = error => reject(error);
        });
    }
})();