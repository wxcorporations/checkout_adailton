import * as zod from "zod";

function composeError(cb, id) {
    try {
        const result = cb()

        return {
            status: 'ok',
            field: id || '',
            value: result
        }
    } catch (e) {
        return {
            status: 'error',
            field: id || '',
            message: e.issues[0].message
        }
    }
}

const _isInputRequired = zod.string()
    .nonempty('Campo obrigatorio!')

const _isNameValid = zod.string()
    .nonempty('Campo obrigatorio!')
    .max(100, 'Nome muito longo abrevie!')
    .regex(/.*\s.*/g, 'Digite seu sobrenome!')

const _isEmailValid = zod.string()
    .nonempty('Campo obrigatorio!')
    .regex(/.*(@.*.com.br|@.*.com)/, 'Email invalido!')

const _isPhoneCelValid = zod.string()
    .nonempty('Campo obrigatorio!')
    .regex(/^(?!(20|23|25|26|29|30|36|39|40|50|52|56|57|58|59|60|70|72|76|78|80|90))\d{2}9\d{8}$/, 'Numero de celular inválido!')

const _isPhoneFixoValid = zod.string()
    .nonempty('Campo obrigatorio!')
    .regex(/^(?!(20|23|25|26|29|30|36|39|40|50|52|56|57|58|59|60|70|72|76|78|80|90))\d{2}(?!(9|0))\d{1}\d{7}$/, 'Numero de telefone inválido!')

const _isCepValid = zod.string()
    .nonempty('Campo obrigatorio!')
    .min(8, 'Cep invalido!')
    .max(8, 'Cep invalido!')

const _isCpfValid = zod.string()
    .nonempty('Campo obrigatorio!')
    .regex(/^(\d{11}|(\d{3}\.\d{3}\.\d{3}-\d{2}))$/, 'Cpf invalido!')

const _isNumberCredCardValid = zod.string()
    .nonempty("Campo obrigatorio")

const _isCredCardDateValid = zod.string()
    .min(4, 'A data deve ser no formato DDAA')
    .max(5, 'A data deve possui 4 caracters ddaa')

const _isCvvCardValid = zod.string()
    .nonempty('Campo obrigatório!')
    .min(3, 'Campo cvv esta faltando dig!.')
    .max(3, 'Campo cvv deve possuir apenas 3 dig.')


export function getMessageError(error) { return error.issues.length ? error.issues[0] : {} }
export function isInputRequired(value, id) { return composeError(() => _isInputRequired.parse(value), id) }
export function isEmailValid(value, id) { return composeError(() => _isEmailValid.parse(value), id) }
export function isPhoneCelValid(value, id) { return composeError(() => _isPhoneCelValid.parse(value), id) }
export function isPhoneFixoValid(value, id) { return composeError(() => _isPhoneFixoValid.parse(value), id) }
export function isNameValid(value, id) { return composeError(() => _isNameValid.parse(value), id) }
export function isCpfValid(value, id) { return composeError(() => _isCpfValid.parse(value), id) }
export function isCepValid(value, id) { return composeError(() => _isCepValid.parse(value), id) }
export function isNumberCredCardValid(value, id) { return composeError(() => _isNumberCredCardValid.parse(value), id) }
export function isCredCardDateValid(value, id) { return composeError(() => _isCredCardDateValid.parse(value), id) }
export function isCvvCardValid(value, id) { return composeError(() => _isCvvCardValid.parse(value), id) }
