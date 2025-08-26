<template>
    <Card :step="step" :title="title" :description="description" id="delivery-service">
        <template v-if="services.length">
            <div class="card mb-3" :key="index" v-for="(item, index) in services">
                <div class="card-body">
                    <div class="d-flex align-items-center gap-3">
                        <input class="form-check-input" type="radio" name="radioDefault" :id="`radio-${index}`">
                        <label class="form-check-label col" :for="`radio-${index}`">
                            <span class="d-block service-name fw-bold mb-1">{{ item.name }}</span>
                            <div class="d-flex align-items-center justify-content-between">
                                <span class="d-block fw-light days">{{ item.time }}</span>
                                <span class="d-block amount fw-bold">{{ item.amount }}</span>
                            </div>
                        </label>
                    </div>
                </div>
            </div>
        </template>
        <button type="button" class="col-12 p-3 mt-4 btn btn-primary">Continuar</button>
    </Card>
</template>

<script setup>
import { defineProps, ref } from 'vue';

// components
// -----------------------------------------------------------
import Card from '../Card.vue';

// constantes
// -----------------------------------------------------------
const description = 'Escolha o modo de envio desejado.'
const title = "Forma de envio"
const step = 3

// props
// -----------------------------------------------------------
defineProps({
    id: '',
    edit: {
        default: false
    },
    services: {
        default: () => []
    }
})


// get
// -----------------------------------------------------------


// methos
// -----------------------------------------------------------


</script>

<style lang="scss" scoped>
@use "bootstrap/scss/bootstrap";

.service-name {
    font-size: 14px;
}

.amount,
.days {
    font-size: 14px;
}
</style>