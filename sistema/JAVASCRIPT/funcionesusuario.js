export function mostrarAlerta(mensaje) {
    // Buscar si ya existe una alerta
    const alertaExistente = document.querySelector('.bg-red-100');
    if (!alertaExistente) {
        // Crear el nuevo elemento de alerta
        const alertaParrafo = document.createElement('p');
        alertaParrafo.classList.add('bg-red-100', "border-red-400", "text-red-700", "px-4", "py-3", "rounded", "max-w-lg", "mx-auto", "mt-6", "text-center");
        alertaParrafo.innerHTML = `
            <strong class="font-bold">Error!</strong>
            <span class="block sm:inline">${mensaje}</span>
        `;
        // Obtener el formulario para añadir la alerta
        const formulario = document.querySelector('#form-nueva-venta');
        // Añadir la alerta al formulario
        formulario.appendChild(alertaParrafo);
        // Eliminar la alerta después de 3 segundos
        setTimeout(() => {
            alertaParrafo.remove();
        }, 3000);
    }
}
