import { obtenerEmpleado1, editarEmpleado,obtenerArea2,obtenerDistrito2,obtenerCargo2 } from "./API.js";
(function(){

    //campos del formulario
    const nombresinput = document.querySelector('#nombres');
    const apellidosinput = document.querySelector('#apellidos');
    const telefonoinput = document.querySelector('#telefono');
    const fec_Contratoinput = document.querySelector('#fec_Contrato');
    const cpostalinput = document.querySelector('#cpostal');
    const codAreainput = document.querySelector('#codArea');
    const codCargoinput = document.querySelector('#codCargo');
    const fec_Nacinput = document.querySelector('#fec_Nac');
    const dniinput = document.querySelector('#dni');
    const sueldoinput = document.querySelector('#sueldo');
    
    const estado_Empleadoinput = document.querySelector('#estado_Empleado');
    const obs_Empleadoinput = document.querySelector('#obs_Empleado');
    const sexoinput = document.querySelector('#sexo');
    const direccioninput = document.querySelector('#direccion');
    const emailinput = document.querySelector('#email');
    const idInput = document.querySelector('#id');


    document.addEventListener('DOMContentLoaded',async ()=>{

    const parametrosURL = new URLSearchParams(window.location.search)
    const idEmpleado = parametrosURL.get('id') 

    try {
        
        await cargarAreas(idEmpleado);  
        await cargarDistritos(idEmpleado);  
        await cargarCargos(idEmpleado); 

        const empleados = await obtenerEmpleado1(idEmpleado)
        mostrarEmplado1(empleados)


     
        const formulario = document.querySelector('#formulario8')
    formulario.addEventListener('submit',validarEmpleado)
    } catch (error) {
        console.error('Error al cargar los datos:', error);
    }
})

async function cargarAreas(idEmpleado) { 
            
    const areas = await obtenerArea2();
    areas.forEach(areat => {
        const option = document.createElement('option');
            option.value = areat.codArea;
            option.textContent = areat.area;
            codAreainput.appendChild(option);
    });

    
    const empleado = await obtenerEmpleado1(idEmpleado);
    codAreainput.value = empleado.codArea;
    
}

async function cargarDistritos(idEmpleado) { 
    const distritos = await obtenerDistrito2();
    distritos.forEach(distritot => {
    const option = document.createElement('option');
    option.value = distritot.cpostal;
    option.textContent = distritot.distrito;
    cpostalinput.appendChild(option);
});


const distrito = await obtenerEmpleado1(idEmpleado);
cpostalinput.value = distrito.cpostal;
 
} 


async function cargarCargos(idEmpleado) {  
    const cargos = await obtenerCargo2();
    cargos.forEach(cargot => {
        const option = document.createElement('option');
        option.value = cargot.codCargo;
        option.textContent = cargot.cargo;
        codCargoinput.appendChild(option);
});

const cargo = await obtenerEmpleado1(idEmpleado);
codCargoinput.value = cargo.codCargo;
 
} 

function mostrarEmplado1(empleados){
    const  {codEmpleado,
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
        estado_Empleado,
        obs_Empleado,
        sexo,
        direccion,
        email} = empleados 
  
        nombresinput.value = nombres;
        apellidosinput.value=apellidos;
        telefonoinput.value=telefono;
        fec_Contratoinput.value=fec_Contrato;
        cpostalinput.value=cpostal;
        codAreainput.value=codarea;
        codCargoinput.value=codcargo;
        fec_Nacinput.value=fec_Nac;
        dniinput.value=dni;
        sueldoinput.value=sueldo;
        estado_Empleadoinput.value=estado_Empleado;
        obs_Empleadoinput.value=obs_Empleado;
        sexoinput.value=sexo;
        direccioninput.value=direccion;
        emailinput.value=email;

    idInput.value = codEmpleado
}
function validarEmpleado(e){
    e.preventDefault()
    const empleadot ={
        nombres:nombresinput.value,
        apellidos:apellidosinput.value,
        telefono:telefonoinput.value,
        fec_Contrato:fec_Contratoinput.value,
        cpostal:cpostalinput.value,
        codarea:codAreainput.value,
        codcargo:codCargoinput.value,
        fec_Nac:fec_Nacinput.value,
        dni:dniinput.value,
        sueldo: sueldoinput.value,
        estado_Empleado:estado_Empleadoinput.value,
        obs_Empleado:obs_Empleadoinput.value,
        sexo:sexoinput.value,
        direccion:direccioninput.value,
        email:emailinput.value,
        codEmpleado: idInput.value
    }
    //validamos 
    if(nombresinput === '' || apellidosinput === '', telefonoinput === '' || fec_Contratoinput === ''|| cpostalinput === '', codAreainput === '' || codCargoinput === ''
        || fec_Nacinput === '', dniinput === '' || sueldoinput === ''||  estado_Empleadoinput === '' || obs_Empleadoinput === '' || sexoinput === ''
        || direccioninput === '', emailinput === '' ){
        mostrarAlerta('Tiene que llenar los campos')
    }
    
    editarEmpleado(empleadot)
}
})()