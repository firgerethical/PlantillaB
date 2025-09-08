// combinaciones posibles de p, q, r, t
export function generarCombinacionesPQRT() {
    const combinaciones = [];
    for (let i = 15; i >= 0; i--) {
        const p = Boolean((i >> 3) & 1);
        const q = Boolean((i >> 2) & 1);
        const r = Boolean((i >> 1) & 1);
        const t = Boolean(i & 1);
        combinaciones.push({p, q, r, t});
    }
    return combinaciones;
}
