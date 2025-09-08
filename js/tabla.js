import { convertirBooleanoATexto } from './utilidades.js';
import { construirPasosEvaluacion } from './pasos.js';
import { generarCombinacionesPQRT } from './combinaciones.js';
import { elementosDOM } from './configuracion.js';

// Construcción de tabla de verdad
export function generarTablaVerdad(cfg) {
    const pasos = construirPasosEvaluacion(cfg);
    const columnas = ['p','q','r','t', ...pasos.map(p => p.etiqueta)];
    const combinaciones = generarCombinacionesPQRT();

    const datosTabla = combinaciones.map(c => {
        const valoresIntermedios = {};
        const fila = [c.p, c.q, c.r, c.t].map(convertirBooleanoATexto);
        for (const paso of pasos) {
            const valor = paso.funcionEvaluacion({ ...c, valoresIntermedios });
            valoresIntermedios[paso.clave] = valor;
            fila.push(convertirBooleanoATexto(valor));
        }
        return fila;
    });

    renderizarTablaHTML(columnas, datosTabla);
}

function renderizarTablaHTML(columnas, datos) {
    const tabla = document.createElement('table');
    const thead = document.createElement('thead');
    const tbody = document.createElement('tbody');

    const filaEnc = document.createElement('tr');
    columnas.forEach(c => {
        const th = document.createElement('th');
        th.textContent = c;
        filaEnc.appendChild(th);
    });
    thead.appendChild(filaEnc);

    datos.forEach(filaDatos => {
        const tr = document.createElement('tr');
        filaDatos.forEach(v => {
            const td = document.createElement('td');
            td.textContent = v;
            td.style.color = v === 'V' ? '#22c55e' : '#ef4444';
            td.style.fontWeight = 'bold';
            tr.appendChild(td);
        });
        tbody.appendChild(tr);
    });

    tabla.appendChild(thead);
    tabla.appendChild(tbody);
    elementosDOM.contenedorTabla.innerHTML = '';
    elementosDOM.contenedorTabla.appendChild(tabla);
}
