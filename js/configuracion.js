// Trae los elementos del DOM necesarios para la configuración
export const elementosDOM = {
    unario1: document.getElementById('unario1'),
    binario1: document.getElementById('binario1'),
    binario2: document.getElementById('binario2'),
    unario2: document.getElementById('unario2'),
    binario3: document.getElementById('binario3'),
    unario3: document.getElementById('unario3'),
    binario4: document.getElementById('binario4'),
    binario5: document.getElementById('binario5'),
    binario6: document.getElementById('binario6'),
    expresionActual: document.getElementById('expresionActual'),
    etiquetaEstado: document.getElementById('etiquetaEstado'),
    botonGenerar: document.getElementById('botonGenerar'),
    botonEjemplo: document.getElementById('botonEjemplo'),
    mensajeError: document.getElementById('mensajeError'),
    contenedorTabla: document.getElementById('contenedorTabla')
};

export function leerConfiguracionOperadores() {
    return {
        unario1: elementosDOM.unario1.value,
        binario1: elementosDOM.binario1.value,
        binario2: elementosDOM.binario2.value,
        unario2: elementosDOM.unario2.value,
        binario3: elementosDOM.binario3.value,
        unario3: elementosDOM.unario3.value,
        binario4: elementosDOM.binario4.value,
        binario5: elementosDOM.binario5.value,
        binario6: elementosDOM.binario6.value
    };
}
