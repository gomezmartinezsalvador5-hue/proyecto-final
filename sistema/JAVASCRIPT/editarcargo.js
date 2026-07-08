import { obtenerCargo1, editarCargo } from "./API.js";
(function(){

    //campos del formulario
        const cargoinput = document.querySelector('#cargo');
        const idInput = document.querySelector('#id');


    document.addEventListener('DOMContentLoaded',async ()=>{

    const parametrosURL = new URLSearchParams(window.location.search)
    const idCargo = parametrosURL.get('id') //este codigo metra el id

    const cargos = await obtenerCargo1(idCargo)
    mostrarCargo1(cargos)

    //submit al formulario
    const formulario = document.querySelector('#formulario6')
    formulario.addEventListener('submit',validarDistrito)
})
function mostrarCargo1(cargos){
    const  {cargo,codCargo} = cargos 
  
	cargoinput.value = cargo;
    idInput.value = codCargo
}
function validarDistrito(e){
    e.preventDefault()
    const cargot ={
        cargo:cargoinput.value,
       
        codCargo: idInput.value
    }
    //validamos 
    if(cargoinput.value === ''){
        mostrarAlerta('Tiene que llenar los campos')
    }
    
    editarCargo(cargot)
}
})()