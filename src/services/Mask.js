
function getOnlyNumber(value) {
    return value.replace(/\D/g, '')
}


export function Phone(state) {
    let value = getOnlyNumber(state);
    const len = value.length;

    if (len > 11) value = value.substring(0, 11);
    if (len > 6) { value = value.replace(/(\d{2})(\d{5})(\d{1,4})/, '($1) $2-$3') }
    else if (len > 2) { value = value.replace(/(\d{2})(\d{1,5})/, '($1) $2') }
    
    return value
}

export function Cep(state) {
    let value = getOnlyNumber(state);
    const len = value.length;

    if (len > 8) { value = value.substring(0, 8) }
    if (len > 5) { value = value.replace(/(\d{5})(\d{1,3})/, '$1-$2') }

    return value;
}


export function Cpf(state) {
    let value = getOnlyNumber(state);

    const len = value.length;

    if (len > 11) value = value.substring(0, 11);

    if (len > 9) { value = value.replace(/(\d{3})(\d{3})(\d{3})(\d{1,2})/, '$1.$2.$3-$4') }
    else if (len > 6) { value = value.replace(/(\d{3})(\d{3})(\d{1,3})/, '$1.$2.$3') }
    else if (len > 3) { value = value.replace(/(\d{3})(\d{1,3})/, '$1.$2') }

    return value;
}


export function CredNumberCard(state) {
    let value = getOnlyNumber(state);
    const len = value.length;

    if (len >= 16) { value = value.replace(/(\d{4})(\d{4})(\d{4})(\d{4})/, '$1 $2 $3 $4') }
    if (len > 12) { value = value.replace(/(\d{4})(\d{4})(\d{4})/, '$1 $2 $3') }
    if (len > 8) { value = value.replace(/(\d{4})(\d{4})/, '$1 $2') }
    if (len > 4) { value = value.replace(/(\d{4})/, '$1') }

    return value
}

export function CredDateValidate(state) {
    let value = getOnlyNumber(state);
    const len = value.length;

    if (len > 2) { value = value.replace(/(\d{2})(\d{2})/, '$1/$2') }
    if (len >= 4) { value = value.replace(/(\d{2})\/(\d{2})(.*)/, '$1/$2') }

    return value
}

export function CredCvv(state) {
    let value = getOnlyNumber(state);
    const len = value.length;

    if (len < 3)  return value

    return value.replace(/(\d{3})/, '$1')
}