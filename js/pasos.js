import { OPERADORES_UNARIOS, OPERADORES_BINARIOS } from './operadores.js';
import { generarEtiquetaUnaria, envolver } from './utilidades.js';

// evaluación de pasos intermedios
export function construirPasosEvaluacion(cfg) {
    return [
        {
            clave: 'paso1',
            etiqueta: envolver(`${generarEtiquetaUnaria(cfg.unario1, 'p')} ${cfg.binario1} q`),
            funcionEvaluacion: ({p, q}) =>
                OPERADORES_BINARIOS[cfg.binario1](OPERADORES_UNARIOS[cfg.unario1](p), q)
        },
        {
            clave: 'ladoIzquierdo',
            etiqueta: `[(${generarEtiquetaUnaria(cfg.unario1, 'p')} ${cfg.binario1} q) ${cfg.binario2} ${generarEtiquetaUnaria(cfg.unario2, 'r')}]`,
            funcionEvaluacion: ({r, valoresIntermedios}) =>
                OPERADORES_BINARIOS[cfg.binario2](valoresIntermedios.paso1, OPERADORES_UNARIOS[cfg.unario2](r))
        },
        {
            clave: 'subgrupoIzquierdo',
            etiqueta: envolver(`${generarEtiquetaUnaria(cfg.unario2, 'r')} ${cfg.binario3} ${generarEtiquetaUnaria(cfg.unario3, 't')}`),
            funcionEvaluacion: ({r, t}) =>
                OPERADORES_BINARIOS[cfg.binario3](OPERADORES_UNARIOS[cfg.unario2](r), OPERADORES_UNARIOS[cfg.unario3](t))
        },
        {
            clave: 'subgrupoDerecho',
            etiqueta: envolver(`q ${cfg.binario5} t`),
            funcionEvaluacion: ({q, t}) => OPERADORES_BINARIOS[cfg.binario5](q, t)
        },
        {
            clave: 'ladoDerecho',
            etiqueta: `[(${generarEtiquetaUnaria(cfg.unario2, 'r')} ${cfg.binario3} ${generarEtiquetaUnaria(cfg.unario3, 't')}) ${cfg.binario4} (q ${cfg.binario5} t)]`,
            funcionEvaluacion: ({valoresIntermedios}) =>
                OPERADORES_BINARIOS[cfg.binario4](valoresIntermedios.subgrupoIzquierdo, valoresIntermedios.subgrupoDerecho)
        },
        {
            clave: 'resultadoFinal',
            etiqueta: `${envolver(`[${generarEtiquetaUnaria(cfg.unario1, 'p')} ${cfg.binario1} q] ${cfg.binario2} ${generarEtiquetaUnaria(cfg.unario2, 'r')}`)} ${cfg.binario6} ${envolver(`[${generarEtiquetaUnaria(cfg.unario2, 'r')} ${cfg.binario3} ${generarEtiquetaUnaria(cfg.unario3, 't')}] ${cfg.binario4} (q ${cfg.binario5} t)`)}`,
            funcionEvaluacion: ({valoresIntermedios}) =>
                OPERADORES_BINARIOS[cfg.binario6](valoresIntermedios.ladoIzquierdo, valoresIntermedios.ladoDerecho)
        }
    ];
}
