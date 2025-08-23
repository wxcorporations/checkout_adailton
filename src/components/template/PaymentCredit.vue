<template>
    <div>
        <figure class="mb-4">
            <img src="/card.png" alt="">
        </figure>

        <div class="mb-3">
            <label for="cred-number" class="form-label">Número do cartão</label>
            <input type="text" class="form-control" id="cred-number" placeholder="1234 1234 1234 1234">
            <div class="form-text"></div>
        </div>

        <div class="mb-3 d-flex gap-3">
            <div class="w-auto">
                <label for="cred-val" class="form-label">Validade</label>
                <input type="email" class="form-control" id="cred-val" placeholder="MM/AA">
                <div class="form-text"></div>
            </div>

            <div class="w-auto">
                <label for="cred-cod" class="form-label">Cód. Seg. (cvv)</label>
                <input type="email" class="form-control" id="cred-cod" placeholder="CVV">
                <div class="form-text"></div>
            </div>
        </div>


        <div class="mb-3">
            <label for="cred-name" class="form-label">Nome impresso no cartão</label>
            <input type="email" class="form-control" id="cred-name" placeholder="ex: Jão Vicente">
            <div class="form-text"></div>
        </div>

        <div class="mb-3">
            <label for="cred-cpf" class="form-label">Cpf</label>
            <input type="email" class="form-control" id="cred-cpf" placeholder="ex: Jão Vicente">
            <div class="form-text"></div>
        </div>

        <div class="mb-3">
            <label for="cred-parcelas" class="form-label">Parcelas</label>
            <select class="form-select" id="cred-parcelas" aria-label="Default select example">
                <option selected>Open this select menu</option>
                <option value="1">One</option>
                <option value="2">Two</option>
                <option value="3">Three</option>
            </select>
        </div>
        <button type="button" class="d-flex justify-content-center gap-3 mt-4 col-12 p-3 btn btn-primary">
            <i class="bi bi-coin"></i>
            <span>Finalizar Compra</span>
        </button>
    </div>
</template>

<script setup>
import { defineProps, ref } from 'vue';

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


// get
// -----------------------------------------------------------


// methos
// -----------------------------------------------------------


</script>

<style lang="scss" scoped>

figure {
    border-radius: 16px;
    overflow: hidden;
}
</style>