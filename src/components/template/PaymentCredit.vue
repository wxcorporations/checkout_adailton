<template>
    <div>
        <figure class="mb-4">
            <img src="/card.png" alt="">
        </figure>

        <div class="mb-3 input-field" :class="{ 'is-invalid': error.numberCard }">
            <label for="cred-number" class="form-label">Número do cartão</label>
            <input type="text" class="form-control" id="cred-number" placeholder="1234 1234 1234 1234"
                @blur="() => rule(isNumberCredCardValid, 'numberCard', 'numberCard')" @input="maskCredNumber"
                v-model="state.numberCard" maxlength="20">
            <div class="notify-error form-text">{{ error.numberCard }}</div>
        </div>

        <div class="mb-3 ">
            <div class="row">
                <div class="col-6 input-field" :class="{ 'is-invalid': error.validateCard }">
                    <label for="cred-val" class="form-label">Validade</label>
                    <input type="email" class="form-control" id="cred-val" placeholder="MM/AA"
                        @blur="() => rule(isCredCardDateValid, 'validateCard', 'validateCard')"
                        @input="maskCredDateValid" v-model="state.validateCard">
                    <div class="notify-error form-text">{{ error.validateCard }}</div>
                </div>

                <div class="col-6 input-field" :class="{ 'is-invalid': error.cvv }">
                    <label for="cred-cod" class="form-label">Cód. Seg. (cvv)</label>
                    <input type="email" class="form-control" id="cred-cod" placeholder="CVV"
                        @blur="() => rule(isCvvCardValid, 'cvv', 'cvv')" @input="maskCredCvv" v-model="state.cvv"
                        maxlength="3">
                    <div class="notify-error form-text">{{ error.cvv }}</div>
                </div>
            </div>
        </div>

        <div class="mb-3 input-field" :class="{ 'is-invalid': error.fullName }">
            <label for="cred-name" class="form-label">Nome impresso no cartão</label>
            <input type="email" class="form-control" id="cred-name" placeholder="ex: Jão Vicente"
                @blur="() => rule(isNameValid, 'fullName', 'fullName')" v-model="state.fullName">
            <div class="notify-error form-text">{{ error.fullName }}</div>
        </div>

        <div class="mb-3 input-field" :class="{ 'is-invalid': error.cpf }">
            <label for="cred-cpf" class="form-label">Cpf</label>
            <input type="email" class="form-control" id="cred-cpf" placeholder="ex: Jão Vicente"
                @blur="() => rule(isCpfValid, 'cpf', 'cpf')" @input="maskCpf" v-model="state.cpf">
            <div class="notify-error form-text">{{ error.cpf }}</div>
        </div>

        <div class="mb-3 input-field">
            <label for="cred-parcelas" class="form-label">Parcelas</label>
            <select class="form-select" id="cred-parcelas" aria-label="Default select example" v-model="form.parcelas">
                <option selected>Escolha suas parcelas</option>
                <option value="1">One</option>
                <option value="2">Two</option>
                <option value="3">Three</option>
            </select>
        </div>

        <transition  leave-to-class="animate__animated animate__fadeIn">
            <button v-if="form.activeBotton" type="button"
                class="d-flex justify-content-center gap-3 mt-4 col-12 p-3 btn btn-primary">
                <i class="bi bi-coin"></i>
                <span>Finalizar Compra</span>
            </button>
        </transition>
    </div>
</template>

<script setup>
import { isNumberCredCardValid, isCredCardDateValid, isCpfValid, isNameValid, isCvvCardValid } from '@/services/Validate'
import { defineProps, onMounted, reactive, ref, watch, onUpdated } from 'vue';
import * as mask from '@/services/Mask'

// components
// -----------------------------------------------------------

// constantes
// -----------------------------------------------------------
const title = "Pagamento"
const description = 'Escolha uma forma de pagamento.'
const step = 3

// props
// -----------------------------------------------------------
defineProps({
    edit: {
        default: false
    },
})

const form = reactive({
    activeBotton: false,
    parcelas: 0
})

const state = reactive({
    validateCard: '',
    numberCard: '',
    parcelas: '',
    fullName: '',
    cvv: '',
    cpf: '',
})

const error = reactive({
    validateCard: '',
    numberCard: '',
    parcelas: '',
    fullName: '',
    cvv: '',
    cpf: '',
})

// get
// -----------------------------------------------------------


// methos
// -----------------------------------------------------------
const rule = (validador, stateName, errorName) => {
    const result = validador(state[stateName])
    error[errorName] = result.status === 'error' ? result.message : ''
}

const handleActiveButton = () => {
    form.activeBotton = !error.validateCard &&
        !error.fullName &&
        !error.cvv &&
        !error.cpf &&
        state.validateCard &&
        state.fullName &&
        state.cvv &&
        state.cpf
}

onMounted(() => {
    handleActiveButton()
})


watch(error, (novo) => {
    handleActiveButton()
}, {deep: true})

const maskCpf = () => state.cpf = mask.Cpf(state.cpf)
const maskCredDateValid = () => state.validateCard = mask.CredDateValidate(state.validateCard)
const maskCredCvv = () => state.cvv = mask.CredCvv(state.cvv)
const maskCredNumber = () => state.numberCard = mask.CredNumberCard(state.numberCard)

const submitPayment = () => {

}

</script>

<style lang="scss" scoped>
figure {
    border-radius: 16px;
    overflow: hidden;
}
</style>