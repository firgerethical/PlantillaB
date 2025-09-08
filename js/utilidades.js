// Conversión y formateo
export function convertirBooleanoATexto(valor) {
    return valor ? 'V' : 'F';
}

export function generarEtiquetaUnaria(operador, variable) {
    return operador === '¬' ? `¬${variable}` : variable;
}

export function envolver(expresion) {
    return `(${expresion})`;
}
