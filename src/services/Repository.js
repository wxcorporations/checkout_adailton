export default class Repository {
    static hasCep(cep) {
        return Boolean(localStorage.getItem(cep))
    }

    static save(cep, data) {
        localStorage.setItem(cep, data)
    }

    static get(cep) {
        return JSON.parse(localStorage.getItem(cep))
    }
}