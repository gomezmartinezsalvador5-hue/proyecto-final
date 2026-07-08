const BASE_URL = 'http://192.168.1.37:8098';

export const obtenerArea = async () => {
    try {
        const resultado = await fetch(`${BASE_URL}/Area`);
        const proveedores = await resultado.json();
        return proveedores;
    } catch (error) {
        console.log('Error en obtenerMarca:', error);
    }
};
export const eliminarArea = async id => {
    try {
        const url = `${BASE_URL}/Area/${id}`;
        const response = await fetch(url, {
            method: 'DELETE'
        });
        if (!response.ok) {
            const errorDetails = await response.text();
            throw new Error(`Error en la solicitud: ${response.status} - ${errorDetails}`);
        }
        window.location.href = 'area.html';
    } catch (error) {
        console.log('Error al intentar eliminar la area:', error);
    }
};

export const nuevaArea = async (areas) => {
    try {
        const respuesta = await fetch(`${BASE_URL}/Area`, {
            method: 'POST',
            body: JSON.stringify(areas),
            headers: {
                'Content-Type': 'application/json'
            }
        });

        if (respuesta.ok) {
            window.location.href = 'area.html';
        } else {
            const mensajeError = await respuesta.text();
            alert(`Error al registrar al area: ${mensajeError}`);
        }
    } catch (error) {
        console.error('Error al realizar la solicitud:', error);
    }
};
export const obtenerArea1 = async (id) => {
    try {
        const resultado = await fetch(`${BASE_URL}/Area/${id}`);
        const marcas = await resultado.json();
        return marcas;
    } catch (error) {
        console.log('Error en obtenerMarcas:', error);
    }
};

export const editarArea = async areat => {
    try {
        console.log('Marca a actualizar:', areat);

        if (!areat.codArea || areat.codArea.trim() === '') {
            throw new Error('ID de marca no válido');
        }

        const datosAEnviar = JSON.stringify(areat);
        console.log('Datos a enviar:', datosAEnviar);

        const resultado = await fetch(`${BASE_URL}/Area/${areat.codArea}`, {
            method: 'PUT',
            body: datosAEnviar,
            headers: {
                'Content-Type': 'application/json'
            }
        });

        if (!resultado.ok) {
            const errorResponse = await resultado.text(); // O await resultado.json() si esperas un JSON
            console.error('Respuesta del servidor:', errorResponse);
            throw new Error('Error al actualizar el area');
        }

        window.location.href = 'area.html';  // Redirige si la actualización fue exitosa
    } catch (error) {
        console.error('Error en editarArea:', error);
        throw error;  // Propaga el error para manejarlo en el contexto superior
    }
}
//api de Distritos
export const obtenerDistrito = async () => {
    try {
        const resultado = await fetch(`${BASE_URL}/Distrito`);
        const distritos = await resultado.json();
        return distritos;
    } catch (error) {
        console.log('Error en obtenerDistrito:', error);
    }
};
export const eliminarDistrito = async id => {
    try {
        const url = `${BASE_URL}/Distrito/${id}`;
        const response = await fetch(url, {
            method: 'DELETE'
        });
        if (!response.ok) {
            const errorDetails = await response.text();
            throw new Error(`Error en la solicitud: ${response.status} - ${errorDetails}`);
        }
        window.location.href = 'distrito.html';
    } catch (error) {
        console.log('Error al intentar eliminar el distrito:', error);
    }
};

export const nuevaDistrito = async (distritos) => {
    try {
        const respuesta = await fetch(`${BASE_URL}/Distrito`, {
            method: 'POST',
            body: JSON.stringify(distritos),
            headers: {
                'Content-Type': 'application/json'
            }
        });

        if (respuesta.ok) {
            window.location.href = 'distrito.html';
        } else {
            const mensajeError = await respuesta.text();
            alert(`Error al registrar al distrito: ${mensajeError}`);
        }
    } catch (error) {
        console.error('Error al realizar la solicitud:', error);
    }
};
export const obtenerDistrito1 = async (id) => {
    try {
        const resultado = await fetch(`${BASE_URL}/Distrito/${id}`);
        const distritos = await resultado.json();
        return distritos;
    } catch (error) {
        console.log('Error en obtenerDistritos:', error);
    }
};

export const editarDistrito = async distritot => {
    try {
        console.log('Marca a actualizar:', distritot);

        if (!distritot.cpostal || distritot.cpostal.trim() === '') {
            throw new Error('ID de marca no válido');
        }

        const datosAEnviar = JSON.stringify(distritot);
        console.log('Datos a enviar:', datosAEnviar);

        const resultado = await fetch(`${BASE_URL}/Distrito/${distritot.cpostal}`, {
            method: 'PUT',
            body: datosAEnviar,
            headers: {
                'Content-Type': 'application/json'
            }
        });

        if (!resultado.ok) {
            const errorResponse = await resultado.text(); // O await resultado.json() si esperas un JSON
            console.error('Respuesta del servidor:', errorResponse);
            throw new Error('Error al actualizar el distrito');
        }

        window.location.href = 'distrito.html';  // Redirige si la actualización fue exitosa
    } catch (error) {
        console.error('Error en editarDistrito:', error);
        throw error;  // Propaga el error para manejarlo en el contexto superior
    }
}
//api de cargos Cargo
export const obtenerCargo = async () => {
    try {
        const resultado = await fetch(`${BASE_URL}/Cargo`);
        const distritos = await resultado.json();
        return distritos;
    } catch (error) {
        console.log('Error en obtenerDistrito:', error);
    }
};
export const eliminarCargo = async id => {
    try {
        const url = `${BASE_URL}/Cargo/${id}`;
        const response = await fetch(url, {
            method: 'DELETE'
        });
        if (!response.ok) {
            const errorDetails = await response.text();
            throw new Error(`Error en la solicitud: ${response.status} - ${errorDetails}`);
        }
        window.location.href = 'cargos.html';
    } catch (error) {
        console.log('Error al intentar eliminar el cargo:', error);
    }
};

export const nuevoCargo = async (cargos) => {
    try {
        const respuesta = await fetch(`${BASE_URL}/Cargo`, {
            method: 'POST',
            body: JSON.stringify(cargos),
            headers: {
                'Content-Type': 'application/json'
            }
        });

        if (respuesta.ok) {
            window.location.href = 'cargos.html';
        } else {
            const mensajeError = await respuesta.text();
            alert(`Error al registrar al distrito: ${mensajeError}`);
        }
    } catch (error) {
        console.error('Error al realizar la solicitud:', error);
    }
};
export const obtenerCargo1 = async (id) => {
    try {
        const resultado = await fetch(`${BASE_URL}/Cargo/${id}`);
        const distritos = await resultado.json();
        return distritos;
    } catch (error) {
        console.log('Error en obtenerCargos:', error);
    }
};

export const editarCargo = async cargot => {
    try {
        console.log('Marca a actualizar:', cargot);

        if (!cargot.codCargo || cargot.codCargo.trim() === '') {
            throw new Error('ID de marca no válido');
        }

        const datosAEnviar = JSON.stringify(cargot);
        console.log('Datos a enviar:', datosAEnviar);

        const resultado = await fetch(`${BASE_URL}/Cargo/${cargot.codCargo}`, {
            method: 'PUT',
            body: datosAEnviar,
            headers: {
                'Content-Type': 'application/json'
            }
        });

        if (!resultado.ok) {
            const errorResponse = await resultado.text(); // O await resultado.json() si esperas un JSON
            console.error('Respuesta del servidor:', errorResponse);
            throw new Error('Error al actualizar el cargo');
        }

        window.location.href = 'cargos.html';  // Redirige si la actualización fue exitosa
    } catch (error) {
        console.error('Error en editarDistrito:', error);
        throw error;  // Propaga el error para manejarlo en el contexto superior
    }
}
//empleados
export const obtenerArea3 = async () => {
    try {
        const resultado = await fetch(`${BASE_URL}/Area`);
        const proveedores = await resultado.json();
        return proveedores;
    } catch (error) {
        console.log('Error en obtenerMarca:', error);
    }
};
export const obtenerDistrito3 = async () => {
    try {
        const resultado = await fetch(`${BASE_URL}/Distrito`);
        const distritos = await resultado.json();
        return distritos;
    } catch (error) {
        console.log('Error en obtenerDistrito:', error);
    }
};
export const obtenerCargo3 = async () => {
    try {
        const resultado = await fetch(`${BASE_URL}/Cargo`);
        const distritos = await resultado.json();
        return distritos;
    } catch (error) {
        console.log('Error en obtenerDistrito:', error);
    }
};
export const nuevoEmpleado = async (empleados) => {
    try {
        const respuesta = await fetch(`${BASE_URL}/Empleado`, {
            method: 'POST',
            body: JSON.stringify(empleados),
            headers: {
                'Content-Type': 'application/json'
            }
        });

        if (respuesta.ok) {
            window.location.href = 'empleado.html';
        } else {
            const mensajeError = await respuesta.text();
            alert(`Error al registrar al empleado: ${mensajeError}`);
        }
    } catch (error) {
        console.error('Error al realizar la solicitud:', error);
    }
};

export const obtenerempleado = async () => {
    try {
        const resultado = await fetch(`${BASE_URL}/Empleado`);
        const proveedores = await resultado.json();
        return proveedores;
    } catch (error) {
        console.log('Error en obtenerEmpleado:', error);
    }
};
export const eliminarempleado = async id => {
    try {
        const url = `${BASE_URL}/Empleado/${id}`;
        const response = await fetch(url, {
            method: 'DELETE'
        });
        if (!response.ok) {
            const errorDetails = await response.text();
            throw new Error(`Error en la solicitud: ${response.status} - ${errorDetails}`);
        }
        window.location.href = 'empleado.html';
    } catch (error) {
        console.log('Error al intentar eliminar la empleado:', error);
    }
};

export const obtenerEmpleado1 = async (id) => {
    try {
        const resultado = await fetch(`${BASE_URL}/Empleado/${id}`);
        const empleados = await resultado.json();
        return empleados;
    } catch (error) {
        console.log('Error en obtenerEmpleados:', error);
    }
};

export const editarEmpleado = async empleadot => {
    try {
        console.log('Marca a actualizar:', empleadot);

        if (!empleadot.codEmpleado || empleadot.codEmpleado.trim() === '') {
            throw new Error('ID de empleado no válido');
        }

        const datosAEnviar = JSON.stringify(empleadot);
        console.log('Datos a enviar:', datosAEnviar);

        const resultado = await fetch(`${BASE_URL}/Empleado/${empleadot.codEmpleado}`, {
            method: 'PUT',
            body: datosAEnviar,
            headers: {
                'Content-Type': 'application/json'
            }
        });

        if (!resultado.ok) {
            const errorResponse = await resultado.text(); // O await resultado.json() si esperas un JSON
            console.error('Respuesta del servidor:', errorResponse);
            throw new Error('Error al actualizar el distrito');
        }

        window.location.href = 'empleado.html';  // Redirige si la actualización fue exitosa
    } catch (error) {
        console.error('Error en editarEmpleado:', error);
        throw error;  // Propaga el error para manejarlo en el contexto superior
    }
}
export const obtenerArea2 = async () => {
    try {
        const resultado = await fetch(`${BASE_URL}/Area`);
        const proveedores = await resultado.json();
        return proveedores;
    } catch (error) {
        console.log('Error en obtenerMarca:', error);
    }
};
export const obtenerDistrito2 = async () => {
    try {
        const resultado = await fetch(`${BASE_URL}/Distrito`);
        const distritos = await resultado.json();
        return distritos;
    } catch (error) {
        console.log('Error en obtenerDistrito:', error);
    }
};
export const obtenerCargo2 = async () => {
    try {
        const resultado = await fetch(`${BASE_URL}/Cargo`);
        const distritos = await resultado.json();
        return distritos;
    } catch (error) {
        console.log('Error en obtenerDistrito:', error);
    }
};
//usuario-empleado

export const nuevoUsuarioEmpleado = async (usuarios) => {
    try {
        const respuesta = await fetch(`${BASE_URL}/UsuarioEmpleado`, {
            method: 'POST',
            body: JSON.stringify(usuarios),
            headers: {
                'Content-Type': 'application/json'
            }
        });

        if (respuesta.ok) {
            window.location.href = 'usuarioempleado.html';
        } else {
            const mensajeError = await respuesta.text();
            alert(`Error al registrar al usuario: ${mensajeError}`);
        }
    } catch (error) {
        console.error('Error al realizar la solicitud:', error);
    }
};

export const obtenerUsuarioEmpleado = async () => {
    try {
        const resultado = await fetch(`${BASE_URL}/UsuarioEmpleado`);
        const usauriosempleados = await resultado.json();
        return usauriosempleados;
    } catch (error) {
        console.log('Error en obtenerMarca:', error);
    }
};
export const eliminarUsuarioEmpleado = async id => {
    try {
        const url = `${BASE_URL}/UsuarioEmpleado/${id}`;
        const response = await fetch(url, {
            method: 'DELETE'
        });
        if (!response.ok) {
            const errorDetails = await response.text();
            throw new Error(`Error en la solicitud: ${response.status} - ${errorDetails}`);
        }
        window.location.href = 'usuarioempleado.html';
    } catch (error) {
        console.log('Error al intentar eliminar la usuarios:', error);
    }
};

//ingresar al login 
export const ingresoLogin = async (trabajador) => {
    const { codUsuario, password } = trabajador;
    
    try {
        const response = await fetch(`${BASE_URL}/UsuarioEmpleado/${trabajador.codUsuario}/${trabajador.password}`, {
            method: 'GET', // El método GET no permite cuerpo
            
            headers: {
                'Content-Type': 'application/json'
            }
        });

        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        const usuario = await response.json();
        if (usuario) {
            // Guardar el cargo en el almacenamiento local
            localStorage.setItem('cargo', usuario.empleado.cargos.cargo);
            window.location.href = 'area.html';
        }
        // Suponiendo que quieres redirigir después de una respuesta exitosa
       // window.location.href = 'sistema.html';
    } catch (error) {
        console.log(error);
        
    }
};
//apis de marcas
export const nuevaMarca = async (marcas) => {
    try {
        const respuesta = await fetch(`${BASE_URL}/Marca`, {
            method: 'POST',
            body: JSON.stringify(marcas),
            headers: {
                'Content-Type': 'application/json'
            }
        });

        if (respuesta.ok) {
            window.location.href = 'marca.html';
        } else {
            const mensajeError = await respuesta.text();
            alert(`Error al registrar al marca: ${mensajeError}`);
        }
    } catch (error) {
        console.error('Error al realizar la solicitud:', error);
    }
};
export const obtenerMarca = async () => {
    try {
        const resultado = await fetch(`${BASE_URL}/Marca`);
        const marcas = await resultado.json();
        return marcas;
    } catch (error) {
        console.log('Error en obtenerMarca:', error);
    }
};
export const eliminarMarca = async id => {
    try {
        const url = `${BASE_URL}/Marca/${id}`;
        const response = await fetch(url, {
            method: 'DELETE'
        });
        if (!response.ok) {
            const errorDetails = await response.text();
            throw new Error(`Error en la solicitud: ${response.status} - ${errorDetails}`);
        }
        window.location.href = 'marca.html';
    } catch (error) {
        console.log('Error al intentar eliminar la marca:', error);
    }
};
export const obtenerMarca1 = async (id) => {
    try {
        const resultado = await fetch(`${BASE_URL}/Marca/${id}`);
        const marcas = await resultado.json();
        return marcas;
    } catch (error) {
        console.log('Error en obtenerMarcas:', error);
    }
};

export const editarMarca = async marcat => {
    try {
        console.log('Marca a actualizar:', marcat);

        if (!marcat.codMarca || marcat.codMarca.trim() === '') {
            throw new Error('ID de marca no válido');
        }

        const datosAEnviar = JSON.stringify(marcat);
        console.log('Datos a enviar:', datosAEnviar);

        const resultado = await fetch(`${BASE_URL}/Marca/${marcat.codMarca}`, {
            method: 'PUT',
            body: datosAEnviar,
            headers: {
                'Content-Type': 'application/json'
            }
        });

        if (!resultado.ok) {
            const errorResponse = await resultado.text(); // O await resultado.json() si esperas un JSON
            console.error('Respuesta del servidor:', errorResponse);
            throw new Error('Error al actualizar la marca');
        }

        window.location.href = 'marca.html';  // Redirige si la actualización fue exitosa
    } catch (error) {
        console.error('Error en editarMarca:', error);
        throw error;  // Propaga el error para manejarlo en el contexto superior
    }
}
//tipo de material

export const nuevoTipoMaterial = async (tipo) => {
    try {
        const respuesta = await fetch(`${BASE_URL}/TipoMaterial`, {
            method: 'POST',
            body: JSON.stringify(tipo),
            headers: {
                'Content-Type': 'application/json'
            }
        });

        if (respuesta.ok) {
            window.location.href = 'tipomaterial.html';
        } else {
            const mensajeError = await respuesta.text();
            alert(`Error al registrar al tipomaterial: ${mensajeError}`);
        }
    } catch (error) {
        console.error('Error al realizar la solicitud:', error);
    }
};

export const obtenerTipoMaterial = async () => {
    try {
        const resultado = await fetch(`${BASE_URL}/TipoMaterial`);
        const tipo = await resultado.json();
        return tipo;
    } catch (error) {
        console.log('Error en obtenerMarca:', error);
    }
};
export const eliminarTipoMaterial = async id => {
    try {
        const url = `${BASE_URL}/TipoMaterial/${id}`;
        const response = await fetch(url, {
            method: 'DELETE'
        });
        if (!response.ok) {
            const errorDetails = await response.text();
            throw new Error(`Error en la solicitud: ${response.status} - ${errorDetails}`);
        }
        window.location.href = 'tipomaterial.html';
    } catch (error) {
        console.log('Error al intentar eliminar la area:', error);
    }
};

export const obtenerTipoMaterial1 = async (id) => {
    try {
        const resultado = await fetch(`${BASE_URL}/TipoMaterial/${id}`);
        const tipos = await resultado.json();
        return tipos;
    } catch (error) {
        console.log('Error en obtenerTipo:', error);
    }
};

export const editarTipoMaterial = async tipot => {
    try {
        console.log('Marca a actualizar:', tipot);

        if (!tipot.codTipoMaterial || tipot.codTipoMaterial.trim() === '') {
            throw new Error('ID de marca no válido');
        }

        const datosAEnviar = JSON.stringify(tipot);
        console.log('Datos a enviar:', datosAEnviar);

        const resultado = await fetch(`${BASE_URL}/TipoMaterial/${tipot.codTipoMaterial}`, {
            method: 'PUT',
            body: datosAEnviar,
            headers: {
                'Content-Type': 'application/json'
            }
        });

        if (!resultado.ok) {
            const errorResponse = await resultado.text(); // O await resultado.json() si esperas un JSON
            console.error('Respuesta del servidor:', errorResponse);
            throw new Error('Error al actualizar el area');
        }

        window.location.href = 'tipomaterial.html';  // Redirige si la actualización fue exitosa
    } catch (error) {
        console.error('Error en editarArea:', error);
        throw error;  // Propaga el error para manejarlo en el contexto superior
    }
}

export const obtenerMarca3 = async () => {
    try {
        const resultado = await fetch(`${BASE_URL}/Marca`);
        const proveedores = await resultado.json();
        return proveedores;
    } catch (error) {
        console.log('Error en obtenerMarca:', error);
    }
};
export const obtenerTipoMaterial3 = async () => {
    try {
        const resultado = await fetch(`${BASE_URL}/TipoMaterial`);
        const distritos = await resultado.json();
        return distritos;
    } catch (error) {
        console.log('Error en obtenerDistrito:', error);
    }
};
export const nuevoMaterial = async (materiales) => {
    try {
        const respuesta = await fetch(`${BASE_URL}/Material`, {
            method: 'POST',
            body: JSON.stringify(materiales),
            headers: {
                'Content-Type': 'application/json'
            }
        });

        if (respuesta.ok) {
            window.location.href = 'material.html';
        } else {
            const mensajeError = await respuesta.text();
            alert(`Error al registrar al area: ${mensajeError}`);
        }
    } catch (error) {
        console.error('Error al realizar la solicitud:', error);
    }
};

export const obtenerMaterial = async () => {
    try {
        const resultado = await fetch(`${BASE_URL}/Material`);
        const proveedores = await resultado.json();
        return proveedores;
    } catch (error) {
        console.log('Error en obtenerMaterial:', error);
    }
};
export const eliminarMaterial = async id => {
    try {
        const url = `${BASE_URL}/Material/${id}`;
        const response = await fetch(url, {
            method: 'DELETE'
        });
        if (!response.ok) {
            const errorDetails = await response.text();
            throw new Error(`Error en la solicitud: ${response.status} - ${errorDetails}`);
        }
        window.location.href = 'material.html';
    } catch (error) {
        console.log('Error al intentar eliminar la material:', error);
    }
};
//editar material

export const obtenerMaterial1 = async (id) => {
    try {
        const resultado = await fetch(`${BASE_URL}/Material/${id}`);
        const materiales = await resultado.json();
        return materiales;
    } catch (error) {
        console.log('Error en obtenerMaterial:', error);
    }
};

export const editarMaterial = async materialt => {
    try {
        console.log('Marca a actualizar:', materialt);

        if (!materialt.codMaterial || materialt.codMaterial.trim() === '') {
            throw new Error('ID de empleado no válido');
        }

        const datosAEnviar = JSON.stringify(materialt);
        console.log('Datos a enviar:', datosAEnviar);

        const resultado = await fetch(`${BASE_URL}/Material/${materialt.codMaterial}`, {
            method: 'PUT',
            body: datosAEnviar,
            headers: {
                'Content-Type': 'application/json'
            }
        });

        if (!resultado.ok) {
            const errorResponse = await resultado.text(); // O await resultado.json() si esperas un JSON
            console.error('Respuesta del servidor:', errorResponse);
            throw new Error('Error al actualizar el material');
        }

        window.location.href = 'material.html';  // Redirige si la actualización fue exitosa
    } catch (error) {
        console.error('Error en editarMaterial:', error);
        throw error;  // Propaga el error para manejarlo en el contexto superior
    }
}
export const obtenerMarca2 = async () => {
    try {
        const resultado = await fetch(`${BASE_URL}/Marca`);
        const marcas = await resultado.json();
        return marcas;
    } catch (error) {
        console.log('Error en obtenerMarca:', error);
    }
};
export const obtenerTipoMaterial2 = async () => {
    try {
        const resultado = await fetch(`${BASE_URL}/TipoMaterial`);
        const tipomaterial = await resultado.json();
        return tipomaterial;
    } catch (error) {
        console.log('Error en obtenerTipoMaterial:', error);
    }
};
//producto
export const obtenerMaterial3 = async () => {
    try {
        const resultado = await fetch(`${BASE_URL}/Material`);
        const producto = await resultado.json();
        return producto;
    } catch (error) {
        console.log('Error en obtenerMaterial:', error);
    }
};
export const nuevoProducto = async (productos) => {
    try {
        const respuesta = await fetch(`${BASE_URL}/Producto`, {
            method: 'POST',
            body: JSON.stringify(productos),
            headers: {
                'Content-Type': 'application/json'
            }
        });

        if (respuesta.ok) {
            window.location.href = 'producto.html';
        } else {
            const mensajeError = await respuesta.text();
            alert(`Error al registrar al producto: ${mensajeError}`);
        }
    } catch (error) {
        console.error('Error al realizar la solicitud:', error);
    }
};

export const obtenerproducto = async () => {
    try {
        const resultado = await fetch(`${BASE_URL}/Producto`);
        const productos = await resultado.json();
        return productos;
    } catch (error) {
        console.log('Error en obtenerProducto:', error);
    }
};
export const eliminarproducto = async id => {
    try {
        const url = `${BASE_URL}/Producto/${id}`;
        const response = await fetch(url, {
            method: 'DELETE'
        });
        if (!response.ok) {
            const errorDetails = await response.text();
            throw new Error(`Error en la solicitud: ${response.status} - ${errorDetails}`);
        }
        window.location.href = 'producto.html';
    } catch (error) {
        console.log('Error al intentar eliminar la producto:', error);
    }
};
export const obtenerProducto1 = async (id) => {
    try {
        const resultado = await fetch(`${BASE_URL}/Producto/${id}`);
        const materiales = await resultado.json();
        return materiales;
    } catch (error) {
        console.log('Error en obtenerMaterial:', error);
    }
};

export const editarProducto = async productot => {
    try {
        console.log('Marca a actualizar:', productot);

        if (!productot.codProducto || productot.codProducto.trim() === '') {
            throw new Error('ID de empleado no válido');
        }

        const datosAEnviar = JSON.stringify(productot);
        console.log('Datos a enviar:', datosAEnviar);

        const resultado = await fetch(`${BASE_URL}/Producto/${productot.codProducto}`, {
            method: 'PUT',
            body: datosAEnviar,
            headers: {
                'Content-Type': 'application/json'
            }
        });

        if (!resultado.ok) {
            const errorResponse = await resultado.text(); // O await resultado.json() si esperas un JSON
            console.error('Respuesta del servidor:', errorResponse);
            throw new Error('Error al actualizar el material');
        }

        window.location.href = 'producto.html';  // Redirige si la actualización fue exitosa
    } catch (error) {
        console.error('Error en editarMaterial:', error);
        throw error;  // Propaga el error para manejarlo en el contexto superior
    }
}
export const obtenerMaterial2 = async () => {
    try {
        const resultado = await fetch(`${BASE_URL}/Material`);
        const marcas = await resultado.json();
        return marcas;
    } catch (error) {
        console.log('Error en obtenerMaterial:', error);
    }
};
//api tipo pedido

export const nuevoTipoPedido = async (tipos) => {
    try {
        const respuesta = await fetch(`${BASE_URL}/TipoPedido`, {
            method: 'POST',
            body: JSON.stringify(tipos),
            headers: {
                'Content-Type': 'application/json'
            }
        });

        if (respuesta.ok) {
            window.location.href = 'tipopedido.html';
        } else {
            const mensajeError = await respuesta.text();
            alert(`Error al registrar al tipoPedido: ${mensajeError}`);
        }
    } catch (error) {
        console.error('Error al realizar la solicitud:', error);
    }
};
export const obtenerTipoPedido = async () => {
    try {
        const resultado = await fetch(`${BASE_URL}/TipoPedido`);
        const proveedores = await resultado.json();
        return proveedores;
    } catch (error) {
        console.log('Error en obtenerTipoPedido:', error);
    }
};
export const eliminarTipoPedido = async id => {
    try {
        const url = `${BASE_URL}/TipoPedido/${id}`;
        const response = await fetch(url, {
            method: 'DELETE'
        });
        if (!response.ok) {
            const errorDetails = await response.text();
            throw new Error(`Error en la solicitud: ${response.status} - ${errorDetails}`);
        }
        window.location.href = 'tipopedido.html';
    } catch (error) {
        console.log('Error al intentar eliminar la tipo pedido:', error);
    }
};

export const obtenerTipoPedido1 = async (id) => {
    try {
        const resultado = await fetch(`${BASE_URL}/TipoPedido/${id}`);
        const marcas = await resultado.json();
        return marcas;
    } catch (error) {
        console.log('Error en obtenerTipoPedidos:', error);
    }
};

export const editarTipoPedido = async tipot => {
    try {
        console.log('Marca a actualizar:', tipot);

        if (!tipot.codTipoPedido || tipot.codTipoPedido.trim() === '') {
            throw new Error('ID de tipo pedido no válido');
        }

        const datosAEnviar = JSON.stringify(tipot);
        console.log('Datos a enviar:', datosAEnviar);

        const resultado = await fetch(`${BASE_URL}/TipoPedido/${tipot.codTipoPedido}`, {
            method: 'PUT',
            body: datosAEnviar,
            headers: {
                'Content-Type': 'application/json'
            }
        });

        if (!resultado.ok) {
            const errorResponse = await resultado.text(); // O await resultado.json() si esperas un JSON
            console.error('Respuesta del servidor:', errorResponse);
            throw new Error('Error al actualizar el area');
        }

        window.location.href = 'tipopedido.html';  // Redirige si la actualización fue exitosa
    } catch (error) {
        console.error('Error en editarTipoPedido:', error);
        throw error;  // Propaga el error para manejarlo en el contexto superior
    }
}
//api para clientes
export const obtenerDistrito4 = async () => {
    try {
        const resultado = await fetch(`${BASE_URL}/Distrito`);
        const distritos = await resultado.json();
        return distritos;
    } catch (error) {
        console.log('Error en obtenerDistrito:', error);
    }
};

export const nuevoCliente = async (clientes) => {
    try {
        const respuesta = await fetch(`${BASE_URL}/Cliente`, {
            method: 'POST',
            body: JSON.stringify(clientes),
            headers: {
                'Content-Type': 'application/json'
            }
        });

        if (respuesta.ok) {
            window.location.href = 'cliente.html';
        } else {
            const mensajeError = await respuesta.text();
            alert(`Error al registrar al area: ${mensajeError}`);
        }
    } catch (error) {
        console.error('Error al realizar la solicitud:', error);
    }
};
export const obtenercliente = async () => {
    try {
        const resultado = await fetch(`${BASE_URL}/Cliente`);
        const proveedores = await resultado.json();
        return proveedores;
    } catch (error) {
        console.log('Error en obtenerMarca:', error);
    }
};
export const eliminarcliente = async id => {
    try {
        const url = `${BASE_URL}/Cliente/${id}`;
        const response = await fetch(url, {
            method: 'DELETE'
        });
        if (!response.ok) {
            const errorDetails = await response.text();
            throw new Error(`Error en la solicitud: ${response.status} - ${errorDetails}`);
        }
        window.location.href = 'cliente.html';
    } catch (error) {
        console.log('Error al intentar eliminar la cliente:', error);
    }
};

export const obtenerDistrito5 = async () => {
    try {
        const resultado = await fetch(`${BASE_URL}/Distrito`);
        const distritos = await resultado.json();
        return distritos;
    } catch (error) {
        console.log('Error en obtenerDistrito:', error);
    }
};
export const obtenerCliente1 = async (id) => {
    try {
        const resultado = await fetch(`${BASE_URL}/Cliente/${id}`);
        const marcas = await resultado.json();
        return marcas;
    } catch (error) {
        console.log('Error en obtenerClientes:', error);
    }
};

export const editarCliente = async clientet => {
    try {
        console.log('Cliente a actualizar:', clientet);

        if (!clientet.codCliente || clientet.codCliente.trim() === '') {
            throw new Error('ID de cliente no válido');
        }

        const datosAEnviar = JSON.stringify(clientet);
        console.log('Datos a enviar:', datosAEnviar);

        const resultado = await fetch(`${BASE_URL}/Cliente/${clientet.codCliente}`, {
            method: 'PUT',
            body: datosAEnviar,
            headers: {
                'Content-Type': 'application/json'
            }
        });

        if (!resultado.ok) {
            const errorResponse = await resultado.text(); // O await resultado.json() si esperas un JSON
            console.error('Respuesta del servidor:', errorResponse);
            throw new Error('Error al actualizar el cliente');
        }

        window.location.href = 'cliente.html';  // Redirige si la actualización fue exitosa
    } catch (error) {
        console.error('Error en editarCliente:', error);
        throw error;  // Propaga el error para manejarlo en el contexto superior
    }
}

 export const nuevoPedido = async (pedidos) => {
    try {
        const respuesta = await fetch(`${BASE_URL}/Pedidos`, {
            method: 'POST',
            body: JSON.stringify(pedidos),
            headers: {
                'Content-Type': 'application/json'
            }
        });

        if (respuesta.ok) {
            window.location.href = 'pedido.html';
        } else {
            const mensajeError = await respuesta.text();
            alert(`Error al registrar al pedido: ${mensajeError}`);
        }
    } catch (error) {
        console.error('Error al realizar la solicitud:', error);
    }
};
export const obtenerCliente3 = async () => {
    try {
        const resultado = await fetch(`${BASE_URL}/Cliente`);
        const producto = await resultado.json();
        return producto;
    } catch (error) {
        console.log('Error en obtenerMaterial:', error);
    }
};
export const obtenerEmpleadp3 = async () => {
    try {
        const resultado = await fetch(`${BASE_URL}/Empleado`);
        const producto = await resultado.json();
        return producto;
    } catch (error) {
        console.log('Error en obtenerMaterial:', error);
    }
};
export const obtenerTipoPedido3 = async () => {
    try {
        const resultado = await fetch(`${BASE_URL}/TipoPedido`);
        const producto = await resultado.json();
        return producto;
    } catch (error) {
        console.log('Error en obtenerMaterial:', error);
    }
};

export const obtenerPedido = async () => {
    try {
        const resultado = await fetch(`${BASE_URL}/Pedidos`);
        const proveedores = await resultado.json();
        return proveedores;
    } catch (error) {
        console.log('Error en obtenerMarca:', error);
    }
};
export const eliminarpedido = async id => {
    try {
        const url = `${BASE_URL}/Pedidos/${id}`;
        const response = await fetch(url, {
            method: 'DELETE'
        });
        if (!response.ok) {
            const errorDetails = await response.text();
            throw new Error(`Error en la solicitud: ${response.status} - ${errorDetails}`);
        }
        window.location.href = 'pedido.html';
    } catch (error) {
        console.log('Error al intentar eliminar la area:', error);
    }
};
//api forma de pago
export const obtenerFormaPago = async () => {
    try {
        const resultado = await fetch(`${BASE_URL}/FormaPago`);
        const formas = await resultado.json();
        return formas;
    } catch (error) {
        console.log('Error en obtenerForma:', error);
    }
};
export const eliminarFormaPago = async id => {
    try {
        const url = `${BASE_URL}/FormaPago/${id}`;
        const response = await fetch(url, {
            method: 'DELETE'
        });
        if (!response.ok) {
            const errorDetails = await response.text();
            throw new Error(`Error en la solicitud: ${response.status} - ${errorDetails}`);
        }
        window.location.href = 'formaPago.html';
    } catch (error) {
        console.log('Error al intentar eliminar la forma:', error);
    }
};

export const nuevaFormaPago = async (areas) => {
    try {
        const respuesta = await fetch(`${BASE_URL}/FormaPago`, {
            method: 'POST',
            body: JSON.stringify(areas),
            headers: {
                'Content-Type': 'application/json'
            }
        });

        if (respuesta.ok) {
            window.location.href = 'formaPago.html';
        } else {
            const mensajeError = await respuesta.text();
            alert(`Error al registrar al forma: ${mensajeError}`);
        }
    } catch (error) {
        console.error('Error al realizar la solicitud:', error);
    }
};
//pago venta
export const crearPagoVenta = async (areas) => {
    try {
        const respuesta = await fetch(`${BASE_URL}/PagoVentas`, {
            method: 'POST',
            body: JSON.stringify(areas),
            headers: {
                'Content-Type': 'application/json'
            }
        });

        if (respuesta.ok) {
            window.location.href = 'pagoventa.html';
        } else {
            const mensajeError = await respuesta.text();
            alert(`Error al registrar al area: ${mensajeError}`);
        }
    } catch (error) {
        console.error('Error al realizar la solicitud:', error);
    }
};

export const obtenerProductos7 = async () => {
    try {
        const resultado = await fetch(`${BASE_URL}/Producto`);
        const producto = await resultado.json();
        return producto;
    } catch (error) {
        console.log('Error en obtenerMaterial:', error);
    }
};
export const obtenerClientes7 = async () => {
    try {
        const resultado = await fetch(`${BASE_URL}/Cliente`);
        const cliente = await resultado.json();
        return cliente;
    } catch (error) {
        console.log('Error en obtenerMaterial:', error);
    }
};
export const obtenerPedidos7 = async () => {
    try {
        const resultado = await fetch(`${BASE_URL}/Pedidos`);
        const pedidos = await resultado.json();
        return pedidos;
    } catch (error) {
        console.log('Error en obtenerMaterial:', error);
    }
};
export const obtenerFormasDePago7 = async () => {
    try {
        const resultado = await fetch(`${BASE_URL}/FormaPago`);
        const forma = await resultado.json();
        return forma;
    } catch (error) {
        console.log('Error en obtenerMaterial:', error);
    }
};

export const obtenerpagoventa = async () => {
    try {
        const resultado = await fetch(`${BASE_URL}/PagoVentas`);
        const proveedores = await resultado.json();
        return proveedores;
    } catch (error) {
        console.log('Error en obtenerMarca:', error);
    }
};
export const eliminarpagoventa = async id => {
    try {
        const url = `${BASE_URL}/PagoVentas/${id}`;
        const response = await fetch(url, {
            method: 'DELETE'
        });
        if (!response.ok) {
            const errorDetails = await response.text();
            throw new Error(`Error en la solicitud: ${response.status} - ${errorDetails}`);
        }
        window.location.href = 'pagoventa.html';
    } catch (error) {
        console.log('Error al intentar eliminar la area:', error);
    }
};
//api de detalle venta

export const nuevaDetallePedido = async (detalles) => {
    try {
        const respuesta = await fetch(`${BASE_URL}/DetallesPedido`, {
            method: 'POST',
            body: JSON.stringify(detalles),
            headers: {
                'Content-Type': 'application/json'
            }
        });

        if (respuesta.ok) {
            const data = await respuesta.json();
            console.log('Respuesta del servidor:', data);
            // Puedes manejar la redirección o la lógica de éxito aquí
            window.location.href = 'detallepedido.html';
        } else {
            const errorData = await respuesta.json();
            console.error('Error en la respuesta del servidor:', respuesta.status);
            console.log('Detalles del error:', errorData);
        }
    } catch (error) {
        console.error('Error al realizar la solicitud:', error);
    }
};

export const obtenerDetalle = async () => {
    try {
        const resultado = await fetch(`${BASE_URL}/DetallesPedido`);
        const proveedores = await resultado.json();
        console.log(proveedores);
        return proveedores;
    } catch (error) {
        console.log('Error en obtenerdetallespedido:', error);
    }
};

export const obtenerTipoMaterialPorProducto = async (codProducto) => {
    try {
        const resultado = await fetch(`${BASE_URL}/Producto/${codProducto}/tipo-material`);
        const tipos = await resultado.json();
        return tipos;
    } catch (error) {
        console.log('Error en obtenerTipo:', error);
    }
};
export const obtenerTipoMaterial7 = async () => {
    try {
        const resultado = await fetch(`${BASE_URL}/TipoMaterial`);
        const tipo = await resultado.json();
        return tipo;
    } catch (error) {
        console.log('Error en obtenerMarca:', error);
    }
};
export const eliminarDetalle = async id => {
    try {
        const url = `${BASE_URL}/DetallesPedido/${id}`;
        const response = await fetch(url, {
            method: 'DELETE'
        });
        if (!response.ok) {
            const errorDetails = await response.text();
            throw new Error(`Error en la solicitud: ${response.status} - ${errorDetails}`);
        }
        window.location.href = 'detallepedido.html';
    } catch (error) {
        console.log('Error al intentar eliminar la area:', error);
    }
};

export const obtenerTipoComprobante = async () => {
    try {
        const resultado = await fetch(`${BASE_URL}/TipoComprobante`);
        const proveedores = await resultado.json();
        return proveedores;
    } catch (error) {
        console.log('Error en obtenerMarca:', error);
    }
};
export const eliminarTipoComprobante = async id => {
    try {
        const url = `${BASE_URL}/TipoComprobante/${id}`;
        const response = await fetch(url, {
            method: 'DELETE'
        });
        if (!response.ok) {
            const errorDetails = await response.text();
            throw new Error(`Error en la solicitud: ${response.status} - ${errorDetails}`);
        }
        window.location.href = 'tipoComprobante.html';
    } catch (error) {
        console.log('Error al intentar eliminar la area:', error);
    }
};

export const nuevoTipoComprobante = async (tipos) => {
    try {
        const respuesta = await fetch(`${BASE_URL}/TipoComprobante`, {
            method: 'POST',
            body: JSON.stringify(tipos),
            headers: {
                'Content-Type': 'application/json'
            }
        });

        if (respuesta.ok) {
            window.location.href = 'tipoComprobante.html';
        } else {
            const mensajeError = await respuesta.text();
            alert(`Error al registrar al tipos: ${mensajeError}`);
        }
    } catch (error) {
        console.error('Error al realizar la solicitud:', error);
    }
};

export const crearComprobante = async (tiposc) => {
    try {
        const respuesta = await fetch(`${BASE_URL}/ComprobanteVenta`, {
            method: 'POST',
            body: JSON.stringify(tiposc),
            headers: {
                'Content-Type': 'application/json'
            }
        });

        if (respuesta.ok) {
            window.location.href = 'Comprobante.html';
        } else {
            const mensajeError = await respuesta.text();
            alert(`Error al registrar al comprobante: ${mensajeError}`);
        }
    } catch (error) {
        console.error('Error al realizar la solicitud:', error);
    }
};
export const obtenerEmpleado8 = async () => {
    try {
        const resultado = await fetch(`${BASE_URL}/Empleado`);
        const empleado = await resultado.json();
        return empleado;
    } catch (error) {
        console.log('Error en obtenerempleado:', error);
    }
};
export const obtenerPedidos8 = async () => {
    try {
        const resultado = await fetch(`${BASE_URL}/Pedidos`);
        const pedidos = await resultado.json();
        return pedidos;
    } catch (error) {
        console.log('Error en obtenerpedido:', error);
    }
};
export const obtenerTipoComprobante8 = async () => {
    try {
        const resultado = await fetch(`${BASE_URL}/TipoComprobante`);
        const tipo = await resultado.json();
        return tipo;
    } catch (error) {
        console.log('Error en obtenertipo:', error);
    }
};

export const obtenercomprobante = async () => {
    try {
        const resultado = await fetch(`${BASE_URL}/ComprobanteVenta`);
        const proveedores = await resultado.json();
        return proveedores;
    } catch (error) {
        console.log('Error en obtenerMarca:', error);
    }
};
export const eliminarcomprobante = async id => {
    try {
        const url = `${BASE_URL}/ComprobanteVenta/${id}`;
        const response = await fetch(url, {
            method: 'DELETE'
        });
        if (!response.ok) {
            const errorDetails = await response.text();
            throw new Error(`Error en la solicitud: ${response.status} - ${errorDetails}`);
        }
        window.location.href = 'Comprobante.html';
    } catch (error) {
        console.log('Error al intentar eliminar la area:', error);
    }
};
export const obtenerDetalle2 = async (numPedido) => {
    try {
        const resultado = await fetch(`${BASE_URL}/DetallesPedido/${numPedido}`);
        const proveedores = await resultado.json();
        console.log(proveedores);
        return proveedores;
    } catch (error) {
        console.log('Error en obtenerdetallespedido:', error);
    }
};
//editarpedido
export const obtenercliente5 = async () => {
    try {
        const resultado = await fetch(`${BASE_URL}/Cliente`);
        const cliente = await resultado.json();
        return cliente;
    } catch (error) {
        console.log('Error en obtenerCliente:', error);
    }
};
export const obtenerempleado5 = async () => {
    try {
        const resultado = await fetch(`${BASE_URL}/Empleado`);
        const cliente = await resultado.json();
        return cliente;
    } catch (error) {
        console.log('Error en obtenerEmpleado:', error);
    }
};

export const obtenerTipoPedido5 = async () => {
    try {
        const resultado = await fetch(`${BASE_URL}/TipoPedido`);
        const cliente = await resultado.json();
        return cliente;
    } catch (error) {
        console.log('Error en obtenerEmpleado:', error);
    }
};
export const obtenerpedido2 = async (id) => {
    try {
        const resultado = await fetch(`${BASE_URL}/Pedidos/${id}`);
        const materiales = await resultado.json();
        return materiales;
    } catch (error) {
        console.log('Error en obtenerPedidos:', error);
    }
};
export const editarpedido = async pedidot => {
    try {
        console.log('Marca a actualizar:', pedidot);

        if (!pedidot.numPedido || isNaN(pedidot.numPedido)) {
            throw new Error('ID de empleado no válido');
        }

        const datosAEnviar = JSON.stringify(pedidot);
        console.log('Datos a enviar:', datosAEnviar);

        const resultado = await fetch(`${BASE_URL}/Pedidos/${pedidot.numPedido}`, {
            method: 'PUT',
            body: datosAEnviar,
            headers: {
                'Content-Type': 'application/json'
            }
        });

        if (!resultado.ok) {
            const errorResponse = await resultado.text(); // O await resultado.json() si esperas un JSON
            console.error('Respuesta del servidor:', errorResponse);
            throw new Error('Error al actualizar el distrito');
        }

        window.location.href = 'pedido.html';  // Redirige si la actualización fue exitosa
    } catch (error) {
        console.error('Error en editarEmpleado:', error);
        throw error;  // Propaga el error para manejarlo en el contexto superior
    }
}

//pagoventa editar
export const obtenercliente6 = async () => {
    try {
        const resultado = await fetch(`${BASE_URL}/Cliente`);
        const cliente = await resultado.json();
        return cliente;
    } catch (error) {
        console.log('Error en obtenerCliente:', error);
    }
};
export const obtenerNumpedido6 = async () => {
    try {
        const resultado = await fetch(`${BASE_URL}/Pedidos`);
        const cliente = await resultado.json();
        return cliente;
    } catch (error) {
        console.log('Error en obtenerEmpleado:', error);
    }
};

export const obtenerFormaPago6 = async () => {
    try {
        const resultado = await fetch(`${BASE_URL}/FormaPago`);
        const cliente = await resultado.json();
        return cliente;
    } catch (error) {
        console.log('Error en obtenerEmpleado:', error);
    }
};
export const obtenerpagoventa2 = async (id) => {
    try {
        const resultado = await fetch(`${BASE_URL}/PagoVentas/${id}`);
        const materiales = await resultado.json();
        return materiales;
    } catch (error) {
        console.log('Error en obtenerPagoventas:', error);
    }
};
export const editarpagoventa = async pagot => {
    try {
        console.log('Marca a actualizar:', pagot);

        if (!pagot.codPagoVenta || pagot.codPagoVenta.trim() === '') {
            throw new Error('ID de empleado no válido');
        }

        const datosAEnviar = JSON.stringify(pagot);
        console.log('Datos a enviar:', datosAEnviar);

        const resultado = await fetch(`${BASE_URL}/PagoVentas/${pagot.codPagoVenta}`, {
            method: 'PUT',
            body: datosAEnviar,
            headers: {
                'Content-Type': 'application/json'
            }
        });

        if (!resultado.ok) {
            const errorResponse = await resultado.text(); // O await resultado.json() si esperas un JSON
            console.error('Respuesta del servidor:', errorResponse);
            throw new Error('Error al actualizar el distrito');
        }

        window.location.href = 'pagoventa.html';  // Redirige si la actualización fue exitosa
    } catch (error) {
        console.error('Error en editarEmpleado:', error);
        throw error;  // Propaga el error para manejarlo en el contexto superior
    }
}

//APIS PARA LA PAGINA WEB DEL SISTEMA ROY
//*****************************************************************************************************************************/
export const nuevoClienteweb = async (clientes) => {
    try {
        const respuesta = await fetch(`${BASE_URL}/Cliente`, {
            method: 'POST',
            body: JSON.stringify(clientes),
            headers: {
                'Content-Type': 'application/json'
            }
        });

        if (respuesta.ok) {
            const clienteRegistrado = await respuesta.json(); // Obtener el cliente registrado
            const codigoCliente = clienteRegistrado.codCliente; // Extraer el código
            document.getElementById('codigoClientes').textContent = codigoCliente; // Mostrar el código en el frontend
            alert(`Cliente registrado con éxito. Código  de Verificacion: ${codigoCliente}`);
            //window.location.href = 'registrar.html';
        } else {
            const mensajeError = await respuesta.text();
            alert(`Error al registrar al cliente: ${mensajeError}`);
        }
    } catch (error) {
        console.error('Error al realizar la solicitud:', error);
    }
};
export const obtenerDistrito4web = async () => {
    try {
        const resultado = await fetch(`${BASE_URL}/Distrito`);
        const distritos = await resultado.json();
        return distritos;
    } catch (error) {
        console.log('Error en obtenerDistrito:', error);
    }
};

export const nuevoUsuarioCliente = async (usuarios) => {
    try {
        const respuesta = await fetch(`${BASE_URL}/UsuarioCliente`, {
            method: 'POST',
            body: JSON.stringify(usuarios),
            headers: {
                'Content-Type': 'application/json'
            }
        });

        if (respuesta.ok) {
            window.location.href = 'iniciarsesion.html';
        } else {
            const mensajeError = await respuesta.text();
            alert(`Error al registrar al usuario: ${mensajeError}`);
        }
    } catch (error) {
        console.error('Error al realizar la solicitud:', error);
    }
};

export const ingresoLoginweb = async (trabajador) => {
    const { codUsuario, password } = trabajador;
    
    try {
        const response = await fetch(`${BASE_URL}/UsuarioCliente/${trabajador.codUsuario}/${trabajador.password}`, {
            method: 'GET', // El método GET no permite cuerpo
            
            headers: {
                'Content-Type': 'application/json'
            }
        });

        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        const usuario = await response.json();
        if (usuario) {
            // Guardar el nombre y apellido en el localStorage
            localStorage.setItem('nombre', usuario.cliente.nombres);
            localStorage.setItem('apellido', usuario.cliente.apellidos);
            window.location.href = 'inicio.html';
        }
        // Suponiendo que quieres redirigir después de una respuesta exitosa
       // window.location.href = 'sistema.html';
    } catch (error) {
        console.log(error);
        
    }
};

export const obtenerproductoweb = async () => {
    try {
        const resultado = await fetch(`${BASE_URL}/Producto`);
        const productos = await resultado.json();
        return productos;
    } catch (error) {
        console.log('Error en obtenerProducto:', error);
    }
};