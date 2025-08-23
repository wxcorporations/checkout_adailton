<template>
    <Card :step="step" :title="title" :description="description" id="checkout">
        <div class="input-field mb-3" :class="{'is-invalid': error.fullName}">
            <label for="checkout-full-name" class="form-label">Nome completo</label>
            <input type="text" class="form-control" id="checkout-full-name" placeholder="Ex: Joao almeida">
            <div class="notify-error form-text"></div>
        </div>

        <div class="input-field mb-3" :class="{'is-invalid': error.email}">
            <label for="checkout-email" class="form-label">E-mail</label>
            <input type="text" class="form-control" id="checkout-email" placeholder="name@example.com">
            <div class="notify-error form-text"></div>
        </div>

        <div class="input-field mb-3" :class="{'is-invalid': error.cpf}">
            <label for="checkout-cpf" class="form-label">CPF</label>
            <input type="text" class="form-control" id="checkout-cpf" placeholder="name@example.com">
            <div class="notify-error form-text">Lorem ipsum dolor sit amet</div>
        </div>

        <div class="input-field mb-3" :class="{'is-valid': error.phone}">
            <label for="checkout-phone" class="form-label">Celular/Whatsapp</label>
            <input type="text" class="form-control" id="checkout-phone" placeholder="name@example.com">
            <div class="notify-error form-text"> Lorem ipsum dolor sit amet </div>
        </div>
        
        <button type="button" class="mt-4 col-12 p-3 btn btn-primary">Continuar</button>
    </Card>
</template>

<script setup>
import { defineProps, ref, reactive } from 'vue';

// components
// -----------------------------------------------------------
import Card from '../Card.vue';

// constantes
// -----------------------------------------------------------
const description = 'Pedimos apenas as informações essenciais para concluir sua compra com segurança.'
const title = "Dados pessoais"
const step = 1

// props
// -----------------------------------------------------------
defineProps({
    edit: {
        default: false
    },
})


// get
// -----------------------------------------------------------

const error = reactive({
    fullName: '',
    email: '',
    phone: '',
    cpf: '',
})

const state = reactive({
    fullName: '',
    email: '',
    phone: '',
    cpf: '',
})

// [] validar campos requiridos
// validar regras especificas de cada campo
// validar evento versao mobile


// methos
// -----------------------------------------------------------

// metodo para setar estilo de erro.

// caso valor seja diferente ao esperado setar class is-invalid no cantainer do field 
// o input deve ficar com fundo rosa
// msg de erro deve ser exibida




</script>

<style lang="scss" scoped>
</style>