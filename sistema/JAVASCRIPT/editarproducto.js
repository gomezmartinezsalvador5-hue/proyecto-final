import { obtenerProducto1, editarProducto,obtenerMaterial2} from "./API.js";
(function(){

    //campos del formulario
    const productoinput = document.querySelector('#producto');
    const codMaterialinput = document.querySelector('#codMaterial');
    const unimedinput = document.querySelector('#unimed');
    const anchoinput = document.querySelector('#ancho');
    const largoinput = document.querySelector('#largo');
    const altoinput = document.querySelector('#alto');
    const espesorinput = document.querySelector('#espesor');
    const precio_Ventainput = document.querySelector('#precio_Venta');
    const stockinput = document.querySelector('#stock');
    const estado_Productoinput = document.querySelector('#estado_Producto');
    const descripcioninput = document.querySelector('#descripcion');
    const idInput = document.querySelector('#id');


    document.addEventListener('DOMContentLoaded',async ()=>{

    const parametrosURL = new URLSearchParams(window.location.search)
    const idEmpleado = parametrosURL.get('id') 

    try {
        
        await cargarMaterial(idEmpleado);  
       
        const productos = await obtenerProducto1(idEmpleado)
        mostrarproducto1(productos)


     
        const formulario = document.querySelector('#formularioEditarProducto')
    formulario.addEventListener('submit',validarEmpleado)
    } catch (error) {
        console.error('Error al cargar los datos:', error);
    }
})

async function cargarMaterial(idEmpleado) { 
            
    const materiales = await obtenerMaterial2();
    materiales.forEach(materialt => {
        const option = document.createElement('option');
            option.value = materialt.codMaterial;
            option.textContent = materialt.material;
            codMaterialinput.appendChild(option);
    });

    
    const producto = await obtenerProducto1(idEmpleado);
    codMaterialinput.value = producto.codMaterial;
    
}

function mostrarproducto1(productos){
    const  {codProducto,
        producto,
        codMaterial,
        descripcion,
        unimed,
        ancho,
        largo,
        alto,
        espesor,
        precio_Venta,
        stock,
        estado_Producto} = productos 
  
        productoinput.value = producto;
        codMaterialinput.value=codMaterial;
        descripcioninput.value=descripcion;
        unimedinput.value=unimed;
        anchoinput.value=ancho.toFixed(2);
        largoinput.value=largo.toFixed(2);
        altoinput.value=alto.toFixed(2);
        espesorinput.value=espesor.toFixed(2);
        precio_Ventainput.value=precio_Venta.toFixed(2);
        stockinput.value=stock;
        estado_Productoinput.value=estado_Producto;
        idInput.value = codProducto
}
function validarEmpleado(e){
    e.preventDefault()
    const productot ={
        producto:productoinput.value,
        codMaterial:codMaterialinput.value,
        descripcion:descripcioninput.value,
        unimed:unimedinput.value,
        ancho:parseFloat(anchoinput.value).toFixed(2),
        largo:parseFloat(largoinput.value).toFixed(2),
        alto:parseFloat(altoinput.value).toFixed(2),
        espesor:parseFloat(espesorinput.value).toFixed(2),
        precio_Venta:parseFloat(precio_Ventainput.value).toFixed(2),
        stock: parseInt(stockinput.value),
        estado_Producto:estado_Productoinput.value,
        codProducto: idInput.value
    }
    //validamos 
    if(productoinput === '' || codMaterialinput === '', descripcioninput === '' || unimedinput === ''|| anchoinput === '', largoinput === '' || altoinput === ''
        || espesorinput === '', precio_Ventainput === '' || stockinput === ''||  estado_Productoinput === '' ){
        mostrarAlerta('Tiene que llenar los campos')
    }
    
    editarProducto(productot)
}
})()