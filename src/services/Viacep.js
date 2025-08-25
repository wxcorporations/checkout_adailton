import Repository from "./Repository"

export default class Viacep {
    static async getApi(cep) {
        try {
            if (!Repository.hasCep(cep)) {
                const endpoint = `https://viacep.com.br/ws/${cep}/json/`
                const response = await fetch(endpoint)
                const data = await response.json()

                Repository.save(cep, JSON.stringify(data))

                return data
            }

            return Repository.get(cep)

        } catch (error) {
            console.error(error)
        }
    }
}
