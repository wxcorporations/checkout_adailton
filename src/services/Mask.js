
function keypressPreventDefault(inputElement) {
    inputElement.addEventListener('keypress', function (e) {
        if (!/[0-9]/.test(String.fromCharCode(e.which)) && e.which !== 8) {
            e.preventDefault();
        }
    });
}


export function Cpf(inputElement) {
    inputElement.addEventListener('input', (e) => {
        let value = getOnlyNumber(e.target.value);

        const len = value.length;

        if (len > 11) value = value.substring(0, 11);

        if (len > 9) { value = value.replace(/(\d{3})(\d{3})(\d{3})(\d{1,2})/, '$1.$2.$3-$4') }
        else if (len > 6) { value = value.replace(/(\d{3})(\d{3})(\d{1,3})/, '$1.$2.$3') }
        else if (len > 3) { value = value.replace(/(\d{3})(\d{1,3})/, '$1.$2') }

        e.target.value = value;
    })
    keypressPreventDefault(inputElement);
}


export function Phone(inputElement) {
    inputElement.addEventListener('input', function (e) {
        let value = getOnlyNumber(e.target.value);
        const len = value.length;

        if (len > 11) value = value.substring(0, 11);
        if (len > 6) { value = value.replace(/(\d{2})(\d{5})(\d{1,4})/, '($1) $2-$3') }
        else if (len > 2) { value = value.replace(/(\d{2})(\d{1,5})/, '($1) $2') }

        e.target.value = value;
    });

    keypressPreventDefault(inputElement);
}

export function Cep(inputElement) {
    inputElement.addEventListener('input', function (e) {
        let value = getOnlyNumber(e.target.value);
        const len = value.length;

        if (len > 8) { value = value.substring(0, 8) }
        if (len > 5) { value = value.replace(/(\d{5})(\d{1,3})/, '$1-$2') }

        e.target.value = value;
    });

    keypressPreventDefault(inputElement);
}