<template>
    <card :step="step" :title="title" :description="description">
        <payment-credit class="mb-5"></payment-credit>
        <payment-pix></payment-pix>
    </card>
</template>

<script setup>
import { defineProps, ref } from 'vue';

// components
// -----------------------------------------------------------
import Card from '../Card.vue';
import PaymentCredit from './PaymentCredit.vue';
import PaymentPix from './PaymentPix.vue';

// constantes
// -----------------------------------------------------------
const title = "Pagamento"
const description = 'Escolha uma forma de pagamento.'
const step = 4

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