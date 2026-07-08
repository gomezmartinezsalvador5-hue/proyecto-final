import { obtenerMaterial1, editarMaterial,obtenerMarca2,obtenerTipoMaterial2 } from "./API.js";
(function(){

    //campos del formulario
        const materialinput = document.querySelector('#material');
        const codMarcainput =  document.querySelector('#codMarca');
        const codTipoMaterialinput = document.querySelector('#codTipoMaterial'); ;        
        const descripcioninput = document.querySelector('#descripcion');
        const precio_Comprainput = document.querySelector('#precio_Compra');
        const unimedinput = document.querySelector('#unimed');
        const anchoinput = document.querySelector('#ancho');
        const altoinput = document.querySelector('#alto');
        const espesorinput = document.querySelector('#espesor');
        const stockinput =document.querySelector('#stock');
        const estado_Materialinput = document.querySelector('#estado_Material');
        const idInput = document.querySelector('#id');


    document.addEventListener('DOMContentLoaded',async ()=>{

    const parametrosURL = new URLSearchParams(window.location.search)
    const idEmpleado = parametrosURL.get('id') 

    try {
        
        await cargarMarcas(idEmpleado);  
        await cargarTipoMaterial(idEmpleado);  


        const material = await obtenerMaterial1(idEmpleado)
        mostrarEmplado1(material)


     
        const formulario = document.querySelector('#formularioEditarMaterial')
    formulario.addEventListener('submit',validarEmpleado)
    } catch (error) {
        console.error('Error al cargar los datos:', error);
    }
})

async function cargarMarcas(idEmpleado) { 
            
    const areas = await obtenerMarca2();
    areas.forEach(marcat => {
        const option = document.createElement('option');
        option.value = marcat.codMarca;
        option.textContent = marcat.marca;
        codMarcainput.appendChild(option);
    });

    
    const marcas = await obtenerMaterial1(idEmpleado);
    codMarcainput.value = marcas.codMarca;
    
}

async function cargarTipoMaterial(idEmpleado) { 
    const distritos = await obtenerTipoMaterial2();
    distritos.forEach(tipost => {
        const option = document.createElement('option');
        option.value = tipost.codTipoMaterial;
        option.textContent = tipost.tipoMaterial;
        codTipoMaterialinput.appendChild(option);
});


const tipos = await obtenerMaterial1(idEmpleado);
codTipoMaterialinput.value = tipos.codTipoMaterial;
 
} 




function mostrarEmplado1(materiale){
    const  {codMaterial,
        material,
        codMarca,
        codTipoMaterial,
        descripcion,
        precio_Compra,
        unimed,
        ancho,
        alto,
        espesor,
        stock,
        estado_Material } = materiale 
  
        materialinput.value = material;
        codMarcainput.value=codMarca;
        codTipoMaterialinput.value=codTipoMaterial;
        descripcioninput.value=descripcion;
        precio_Comprainput.value=precio_Compra.toFixed(2);
        unimedinput.value=unimed;
        anchoinput.value=ancho.toFixed(2);
        altoinput.value=alto.toFixed(2);
        espesorinput.value=espesor.toFixed(2);
        stockinput.value=stock;
        estado_Materialinput.value=estado_Material;
        idInput.value = codMaterial
}
function validarEmpleado(e){
    e.preventDefault()
    const materialt ={
        material:materialinput.value,
        codMarca:codMarcainput.value,
        codTipoMaterial:codTipoMaterialinput.value,
        descripcion:descripcioninput.value,
        precio_Compra:parseFloat(precio_Comprainput.value).toFixed(2),
        unimed:unimedinput.value,
        ancho:parseFloat(anchoinput.value).toFixed(2),
        alto:parseFloat(altoinput.value).toFixed(2),
        espesor:parseFloat(espesorinput.value).toFixed(2),
        stock: parseInt(stockinput.value),
        estado_Material:estado_Materialinput.value,
        codMaterial: idInput.value
    }
    //validamos 
    if(materialinput === '' || codMarcainput === '', codTipoMaterialinput === '' || descripcioninput === ''|| precio_Comprainput === '', unimedinput === '' || anchoinput === ''
        || altoinput === '', espesorinput === '' || stockinput === ''||  estado_Materialinput === ''){
        mostrarAlerta('Tiene que llenar los campos')
    }
    
    editarMaterial(materialt)
}
})()