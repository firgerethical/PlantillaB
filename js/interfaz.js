import { elementosDOM, leerConfiguracionOperadores } from './configuracion.js';
import { generarTablaVerdad } from './tabla.js';

// Vista previa
export function actualizarVistaPrevia() {
    const cfg = leerConfiguracionOperadores();
    const expresion = `[ ( ${cfg.unario1}p ${cfg.binario1} q ) ${cfg.binario2} ${cfg.unario2}r ] ${cfg.binario6} [ ( ${cfg.unario2}r ${cfg.binario3} ${cfg.unario3}t ) ${cfg.binario4} ( q ${cfg.binario5} t ) ]`;
    elementosDOM.expresionActual.innerHTML = expresion;
    elementosDOM.botonGenerar.disabled = false;
    elementosDOM.mensajeError.textContent = '';
    elementosDOM.etiquetaEstado.textContent = 'Configuración válida. Puede generar la tabla de verdad.';
}

// Caso de us para plantilla B
export function establecerEjemplo() {
    elementosDOM.unario1.value = '¬';
    elementosDOM.binario1.value = '→';
    elementosDOM.binario2.value = '↔';
    elementosDOM.unario2.value = '¬';
    elementosDOM.binario3.value = '∨';
    elementosDOM.unario3.value = '¬';
    elementosDOM.binario4.value = '→';
    elementosDOM.binario5.value = '∨';
    elementosDOM.binario6.value = '∧';
    actualizarVistaPrevia();
}

// Inicialización
export function inicializarInterfaz() {
    [
        elementosDOM.unario1, elementosDOM.binario1, elementosDOM.binario2,
        elementosDOM.unario2, elementosDOM.binario3, elementosDOM.unario3,
        elementosDOM.binario4, elementosDOM.binario5, elementosDOM.binario6
    ].forEach(sel => sel.addEventListener('change', actualizarVistaPrevia));

    elementosDOM.botonGenerar.addEventListener('click', () => {
        generarTablaVerdad(leerConfiguracionOperadores());
    });

    elementosDOM.botonEjemplo.addEventListener('click', establecerEjemplo);
    actualizarVistaPrevia();
}
