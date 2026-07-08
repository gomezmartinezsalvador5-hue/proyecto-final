import { obtenerCliente1, editarCliente,obtenerDistrito5 } from "./API.js";
(function(){

    //campos del formulario
    const nombresinput = document.querySelector('#nombres');
    const apellidosinput = document.querySelector('#apellidos');
    const telefonoinput = document.querySelector('#telefono');
    const emailinput = document.querySelector('#email');
    const fec_Registroinput = document.querySelector('#fec_Registro');
    const cpostalinput = document.querySelector('#cpostal');
    const fec_Nacinput = document.querySelector('#fec_Nac');
    const dniinput = document.querySelector('#dni');
    const sexoinput = document.querySelector('#sexo');
    const estado_Clienteinput = document.querySelector('#estado_Cliente');
    const direccioninput = document.querySelector('#direccion');
    const idInput = document.querySelector('#id');


    document.addEventListener('DOMContentLoaded',async ()=>{

    const parametrosURL = new URLSearchParams(window.location.search)
    const idEmpleado = parametrosURL.get('id') 

    try {
          
        await cargarDistritos(idEmpleado);  

        const clientes = await obtenerCliente1(idEmpleado)
        mostrarEmplado1(clientes)


     
        const formulario = document.querySelector('#formularioEditarCliente')
    formulario.addEventListener('submit',validarEmpleado)
    } catch (error) {
        console.error('Error al cargar los datos:', error);
    }
})

async function cargarDistritos(idEmpleado) { 
    const distritos = await obtenerDistrito5();
    distritos.forEach(distritot => {
    const option = document.createElement('option');
    option.value = distritot.cpostal;
    option.textContent = distritot.distrito;
    cpostalinput.appendChild(option);
});


const distrito = await obtenerCliente1(idEmpleado);
cpostalinput.value = distrito.cpostal;
 
} 

function mostrarEmplado1(clientes){
    const  {codCliente,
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
        direccion} = clientes 
  
        nombresinput.value = nombres;
        apellidosinput.value=apellidos;
        telefonoinput.value=telefono;
        emailinput.value=email;
        fec_Registroinput.value=fec_Registro;
        cpostalinput.value=cpostal;
        fec_Nacinput.value=fec_Nac;
        dniinput.value=dni;
        sexoinput.value=sexo;
        estado_Clienteinput.value=estado_Cliente;
        direccioninput.value=direccion;
        idInput.value = codCliente
}
function validarEmpleado(e){
    e.preventDefault()
    const clientet ={
        nombres:nombresinput.value,
        apellidos:apellidosinput.value,
        telefono:telefonoinput.value,
        email:emailinput.value,
        fec_Registro:fec_Registroinput.value,
        cpostal:cpostalinput.value,
        fec_Nac:fec_Nacinput.value,
        dni:dniinput.value,
        sexo:sexoinput.value,
        estado_Cliente:estado_Clienteinput.value,
        direccion:direccioninput.value,
        
        codCliente: idInput.value
    }
    //validamos 
    if(nombresinput === '' || apellidosinput === '', telefonoinput === '' || fec_Registroinput === ''|| cpostalinput === '', 
        fec_Nacinput === '', dniinput === '' ||  estado_Clienteinput === ''  || sexoinput === ''
        || direccioninput === '', emailinput === '' ){
        mostrarAlerta('Tiene que llenar los campos')
    }
    
    editarCliente(clientet)
}
})()