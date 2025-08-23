export default class Cep {
    static sanitize(cep) {
        return cep.replace(/\D/g, '')
    }
    static validate(cep) {
        const not = [
            '00000000', '11111111', '22222222', '33333333', '44444444', '55555555',
            '66666666', '77777777', '88888888', '99999999'
        ]

        return (cep.length === 8 && !not.includes(cep))
    }
    static format(cep) {
        let value = Cep.sanitize(cep)
        const len = value.length;

        if (len > 8) { value = value.substring(0, 8) }
        if (len > 5) { value = value.replace(/(\d{5})(\d{1,3})/, '$1-$2') }

        return value;
    }
}