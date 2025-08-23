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

        <main>
            <div class="disclamer bg-primary">
                <div class="container">
                    <div class="d-flex justify-content-center p-3">
                        <p class="col-4 text-light text-center">Preencha corretamente as informações abaixo <b>Código de
                                Rastreio e Nota fiscal em até 24 horas Garantia de 30 dias para troca ou devolução.</b>
                        </p>
                    </div>
                </div>
            </div>
            <div class="container pt-5">
                <div class="row gap-3">
                    <div class="col-lg-4">
                        <card-user class="mb-3"></card-user>
                        <card-delivery class="mb-3"></card-delivery>
                        <card-delivery-services></card-delivery-services>
                    </div>
                    <div class="col-lg-4">
                        <card-payment></card-payment>
                    </div>
                    <div class="col-lg-4">c</div>
                </div>
            </div>
        </main>

        <footer>
            <div class="container">
                <div class="row gap-3">
                    <div class="col">a</div>
                    <div class="col">b</div>
                    <div class="col">c</div>
                </div>
                <div class="row">s</div>
            </div>
        </footer>
    </div>
</template>

<script setup>

import Card from './components/Card.vue';
import CardTitle from './components/CardTitle.vue';
import CardResume from './components/CardResume.vue';
import CardUser from './components/template/CardUser.vue';
import CardDelivery from './components/template/CardDelivery.vue';
import CardDeliveryServices from './components/template/CardDeliveryServices.vue';
import CardPayment from './components/template/CardPayment.vue';

</script>

<style lang="scss" scoped>
.title {
    &-red {
        color: blue;
    }
}
</style>
