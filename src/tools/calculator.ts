export function add(a: number, b: number): number {
    if(typeof a !== 'number' || typeof b !== 'number') {
        throw new TypeError("Ambos os numeros precisam ser do tipo number, não string (texto)")
    }

    if(!Number.isFinite(a) || !Number.isFinite(b)) {
        throw new RangeError("Os números devem ser finitos e válidos")
    }

    const resultado = a+b

    if(!Number.isFinite(resultado)) {
        throw new RangeError("O resultado excedeu o limite numérico")
    }
  
    return resultado
}

export function subtraction(a: number, b: number): number {
    if(typeof a !== 'number' || typeof b !== 'number') {
        throw new TypeError("Ambos os numeros precisam ser do tipo number, não string (texto)")
    }

    if(!Number.isFinite(a) || !Number.isFinite(b)) {
        throw new RangeError("Os números devem ser finitos e válidos")
    }

    const resultado = a-b

    if(!Number.isFinite(resultado)) {
        throw new RangeError("O resultado excedeu o limite numérico")
    }

    return resultado
}

export function multiply(a: number, b: number): number {
    if(typeof a !== 'number' || typeof b !== 'number') {
        throw new TypeError("Ambos os numeros precisam ser do tipo number, não string (texto)")
    }

    if(!Number.isFinite(a) || !Number.isFinite(b)) {
        throw new RangeError("Os números devem ser finitos e válidos")
    }

    const resultado = a*b

    if(!Number.isFinite(resultado)) {
        throw new RangeError("O resultado excedeu o limite numérico")
    }

    return resultado
}

export function divide(a: number, b: number): number {
    if(typeof a !== 'number' || typeof b !== 'number') {
        throw new TypeError("Ambos os numeros precisam ser do tipo number, não string (texto)")
    }

    if(!Number.isFinite(a) || !Number.isFinite(b)) {
        throw new RangeError("Os números devem ser finitos e válidos")
    }

    if (b === 0) {
        throw new Error("Não é possivel dividir por 0")
    }

    const resultado = a/b

    if(!Number.isFinite(resultado)) {
        throw new RangeError("O resultado excedeu o limite numérico")
    }

    return resultado
}