// Operadores lógicos
export const OPERADORES_UNARIOS = {
    '': (valor) => valor,
    '¬': (valor) => !valor,
};

export const OPERADORES_BINARIOS = {
    '': (a, b) => b,
    '∧': (a, b) => a && b,
    '∨': (a, b) => a || b,
    '→': (a, b) => (!a) || b,
    '↔': (a, b) => a === b,
};
