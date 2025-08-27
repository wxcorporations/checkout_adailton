<template>
    <card :step="step" :title="title" :description="description">
        <header class="d-flex justify-content-center gap-4 mb-3">
            <div class="d-flex align-items-center gap-2">
                <label
                    class="d-flex align-items-center gap-2 form-check-label col p-3"
                    for="payment-select-pix"
                >
                    <input
                        class="form-check-input mt-0"
                        type="radio"
                        name="radioDefault"
                        id="payment-select-pix"
                        value="pix"
                        v-model="radio.ativo"
                    />
                    <span class="service-name fw-bold">Pix</span>
                    <img src="/icon-pix.png" alt="" width="15" height="15" />
                </label>
            </div>
            <div class="d-flex align-items-start gap-2">
                <label
                    class="d-flex align-items-center gap-2 form-check-label col p-3"
                    for="payment-select-card"
                >
                    <img src="/icon-card.png" alt="" width="18" height="18" />
                    <span class="service-name fw-bold">Cré</span>
                    <input
                        class="form-check-input mt-0"
                        type="radio"
                        name="radioDefault"
                        id="payment-select-card"
                        value="credit"
                        v-model="radio.ativo"
                    />
                </label>
            </div>
        </header>

        <transition
            mode="out-in"
            :duration="300"
            enter-active-class="animate__animated animate__fadeIn"
            leave-active-class="animate__animated animate__fadeOut"
        >
            <template v-if="radio.ativo === 'credit'">
                <payment-credit key="1" class="mb-5"></payment-credit>
            </template>
            <template v-else>
                <payment-pix key="2"></payment-pix>
            </template>
        </transition>
    </card>
</template>

<script setup>
import { defineProps, reactive, provide, ref } from "vue";

// components
// -----------------------------------------------------------
import Card from "./Card.vue";
import PaymentCredit from "./PaymentCredit.vue";
import PaymentPix from "./PaymentPix.vue";

// constantes
// -----------------------------------------------------------
const title = "Pagamento";
const description = "Escolha uma forma de pagamento.";
const step = 4;

// props
// -----------------------------------------------------------
defineProps({
    edit: {
        default: false,
    },
});

// get
// -----------------------------------------------------------

const radio = reactive({
    pix: true,
    credit: false,
    ativo: "credit",
});

const payment = ref({});
provide("payment", payment);

// methos
// -----------------------------------------------------------
</script>

<style lang="scss" scoped>
figure {
    border-radius: 16px;
    overflow: hidden;
}

.fade-enter-active,
.fade-leave-active {
    transition: opacity 0.8s;
}

.fade-enter-from,
.fade-leave-to {
    opacity: 0;
}

.fade-enter-to,
.fade-leave-from {
    opacity: 1;
}
</style>
