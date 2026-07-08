import { obtenerTipoMaterial1, editarTipoMaterial } from "./API.js";
(function(){

    //campos del formulario
        const tipoinput = document.querySelector('#tipoMaterial');
        const idInput = document.querySelector('#id');


    document.addEventListener('DOMContentLoaded',async ()=>{

    const parametrosURL = new URLSearchParams(window.location.search)
    const idMarca = parametrosURL.get('id') //este codigo metra el id

    const areas = await obtenerTipoMaterial1(idMarca)
    mostrarMarca1(areas)

    //submit al formulario
    const formulario = document.querySelector('#formularioMarca2')
    formulario.addEventListener('submit',validarMarca)
})
function mostrarMarca1(tipos){
    const  {tipoMaterial,codTipoMaterial} = tipos 
  
	tipoinput.value = tipoMaterial;
    idInput.value = codTipoMaterial
}
function validarMarca(e){
    e.preventDefault()
    const tipot ={
        tipoMaterial:tipoinput.value,
       
        codTipoMaterial: idInput.value
    }
    //validamos 
    if(tipoinput.value === ''){
        mostrarAlerta('Tiene que llenar los campos')
    }
    
    editarTipoMaterial(tipot)
}
})()