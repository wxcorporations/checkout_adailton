<template>
    <main class="mb-5">
        <div class="disclamer bg-primary">
            <div class="container">
                <div class="d-flex justify-content-center p-3">
                    <p class="col-sm-12 col-md-8 col-lg-10 text-light text-center">
                        Preencha corretamente as informações abaixo <b>Código de
                            Rastreio e Nota fiscal em até 24 horas Garantia de 30 dias para troca ou devolução.</b>
                    </p>
                </div>
            </div>
        </div>
        <div class="container pt-5">
            <div class="row">
                <div class="col-sm-12 col-md-6 col-lg-4">
                    <card-user class="mb-3" />
                    <card-delivery class="mb-3" />
                    <card-delivery-services :services="listaDelivers" />
                </div>

                <div class="col-sm-12 col-md-6 col-lg-4">
                    <card-payment ></card-payment>
                </div>

                <div class="col-sm-12 col-md-6 col-lg-4">
                    <CardPurchase :produts="[1,2,3]" />
                </div>
            </div>
        </div>
    </main>
</template>

<script setup>

import CardUser from '@/components/template/CardUser.vue';
import CardDelivery from '@/components/template/CardDelivery.vue';
import CardDeliveryServices from '@/components/template/CardDeliveryServices.vue';
import CardPayment from '@/components/template/CardPayment.vue';
import CardPurchase from '@/components/template/CardPurchase.vue';


const listaDelivers = [
    {
        name: 'Correios PAC - Frete Grátis',
        time: '4 a 4 dias',
        amount: 'Grátis'
    },
    {
        name: 'Jamef',
        time: '2 dias',
        amount: 'R$ 17,00'
    },
        {
        name: 'Correios PAC - Frete Grátis',
        time: '4 a 4 dias',
        amount: ''
    }
]

</script>

<style></style>