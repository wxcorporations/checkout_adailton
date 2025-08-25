<template>
    <div>
        

        <span class="d-block my-3">Valor no Pix: R$ 132,40</span>

        <div class="card qr-code mb-3">
            <img class="loading-code" src="/qr-code.png" alt="">
        </div>

        <div class="mb-3">
            <label for="pix-cpf" class="form-label">Código</label>
            <input type="email" class="form-control" id="pix-cpf" value="Codigo do pix">
        </div>

        <h2 class="fw-bold mb-3">
            A confirmação do seu pagamento é mais rápida
        </h2>

        <p class="mb-3">
            Após clicar em 'Finalizar compra' voce tera 30 minutos para pagar com PIX usando QR Code ou Código que sera
            exibido. A confirmação é instantânea.
        </p>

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
.loading-spinner {
    border: 4px solid rgba(0, 0, 0, 0.1);
    border-left-color: #636767;
    border-radius: 50%;
    width: 40px;
    height: 40px;
    animation: spin 1s linear infinite;
}

@keyframes spin {
    0% {
        transform: rotate(0deg);
    }

    100% {
        transform: rotate(360deg);
    }
}


.loading-code {
    opacity: 0.5;
    animation: code 1s forwards infinite;
}

@keyframes code {
    0% {
        transform: scale(1);
        opacity: 0.1;
    }

    50% {
        transform: scale(0.9);
        opacity: 0.1;
    }

    100% {
        transform: scale(1);
        opacity: 0.1;
    }
}

figure {
    border-radius: 16px;
    overflow: hidden;
}

.qr-code {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
    height: 180px;
}
</style>