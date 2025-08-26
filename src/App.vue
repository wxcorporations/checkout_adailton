<template>
    <div>
        <header class="container-fluid">
            <div class="container d-flex justify-content-between">
                <img src="/logo.png" alt="">
                <div class="">
                    PAGAMENTO 100% SEGURO
                </div>
            </div>
        </header>

        <checkout></checkout>

        <footer class="bg-dark py-5 ">
            <div class="container">
                <div class="row">
                    <div class="p-3 col-12 col-lg-4">
                        <p class="text-light mb-2 fw-bold">Endereço</p>
                        <p class="text-light">Avenida das Nações Unidas, Bairro Várzea de Baixo</p>
                        <p class="text-light">São Paulo, SP</p>
                        <p class="text-light">CEP: 04730-090</p>
                        <p class="text-light">CNPJ: 07.489.498/0001-47</p>
                    </div>
                    <div class="p-3 text-center col-12 col-lg-4">
                        <p class="text-light mb-2 fw-bold">Contato</p>
                        <p class="text-light">cetaphil@suporte.com</p>
                    </div>
                    <div class="p-3 text-center col-12 col-lg-4">
                        <p class="text-light">logo de compra segura</p>
                    </div>
                </div>
                <div class="row py-2">
                    <p class="text-light text-center">lista de formas de pagamento</p>
                </div>
            </div>
        </footer>
    </div>
</template>

<script setup>

import Checkout from '@/components/page/Checkout.vue';

</script>

<style lang="scss" scoped>
.title {
    &-red {
        color: blue;
    }
}
</style>
