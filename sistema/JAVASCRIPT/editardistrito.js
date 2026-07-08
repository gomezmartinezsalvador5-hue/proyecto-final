import { obtenerDistrito1, editarDistrito } from "./API.js";
(function(){

    //campos del formulario
        const distritoinput = document.querySelector('#distrito');
        const idInput = document.querySelector('#id');


    document.addEventListener('DOMContentLoaded',async ()=>{

    const parametrosURL = new URLSearchParams(window.location.search)
    const idDistrito = parametrosURL.get('id') //este codigo metra el id

    const distritos = await obtenerDistrito1(idDistrito)
    mostrarDistrito1(distritos)

    //submit al formulario
    const formulario = document.querySelector('#formulario4')
    formulario.addEventListener('submit',validarDistrito)
})
function mostrarDistrito1(distritos){
    const  {distrito,cpostal} = distritos 
  
	distritoinput.value = distrito;
    idInput.value = cpostal
}
function validarDistrito(e){
    e.preventDefault()
    const areat ={
        distrito:distritoinput.value,
       
        cpostal: idInput.value
    }
    //validamos 
    if(distritoinput.value === ''){
        mostrarAlerta('Tiene que llenar los campos')
    }
    
    editarDistrito(areat)
}
})()