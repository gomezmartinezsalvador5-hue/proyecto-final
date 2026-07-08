import { obtenerMarca1, editarMarca } from "./API.js";
(function(){

    //campos del formulario
        const marcainput = document.querySelector('#marca');
        const idInput = document.querySelector('#id');


    document.addEventListener('DOMContentLoaded',async ()=>{

    const parametrosURL = new URLSearchParams(window.location.search)
    const idMarca = parametrosURL.get('id') //este codigo metra el id

    const areas = await obtenerMarca1(idMarca)
    mostrarMarca1(areas)

    //submit al formulario
    const formulario = document.querySelector('#formularioMarca2')
    formulario.addEventListener('submit',validarMarca)
})
function mostrarMarca1(marcas){
    const  {marca,codMarca} = marcas 
  
	marcainput.value = marca;
    idInput.value = codMarca
}
function validarMarca(e){
    e.preventDefault()
    const marcat ={
        marca:marcainput.value,
       
        codMarca: idInput.value
    }
    //validamos 
    if(marcainput.value === ''){
        mostrarAlerta('Tiene que llenar los campos')
    }
    
    editarMarca(marcat)
}
})()