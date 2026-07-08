import { obtenerArea1, editarArea } from "./API.js";
(function(){

    //campos del formulario
        const areainput = document.querySelector('#area');
        const idInput = document.querySelector('#id');


    document.addEventListener('DOMContentLoaded',async ()=>{

    const parametrosURL = new URLSearchParams(window.location.search)
    const idMarca = parametrosURL.get('id') //este codigo metra el id

    const areas = await obtenerArea1(idMarca)
    mostrarMarca1(areas)

    //submit al formulario
    const formulario = document.querySelector('#formulario2')
    formulario.addEventListener('submit',validarMarca)
})
function mostrarMarca1(areas){
    const  {area,codArea} = areas 
  
	areainput.value = area;
    idInput.value = codArea
}
function validarMarca(e){
    e.preventDefault()
    const areat ={
        area:areainput.value,
       
        codArea: idInput.value
    }
    //validamos 
    if(areainput.value === ''){
        mostrarAlerta('Tiene que llenar los campos')
    }
    
    editarArea(areat)
}
})()