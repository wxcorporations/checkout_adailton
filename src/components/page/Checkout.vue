<template>
    <main class="mb-5">
        <div class="disclamer bg-primary">
            <div class="container">
                <div class="d-flex justify-content-center p-3">
                    <p
                        class="col-sm-12 col-md-8 col-lg-10 text-light text-center"
                    >
                        Preencha corretamente as informações abaixo
                        <b
                            >Código de Rastreio e Nota fiscal em até 24 horas
                            Garantia de 30 dias para troca ou devolução.</b
                        >
                    </p>
                </div>
            </div>
        </div>
        <div class="container pt-5">
            <div class="row cards">
                <div class="col-sm-12 col-md-6 col-lg-4">
                    <template v-if="isMobile">
                        <card-purchase class="mb-3" :produts="[1, 2, 3]" />
                    </template>

                    <card-user class="mb-3" :onIsvalid="activeCardDelivery" />
                    <card-delivery
                        class="mb-3"
                        :class="{ block: card.delivery }"
                        :onIsvalid="activeCardDeliverService"
                    />
                    <card-delivery-services
                        class="mb-3"
                        :class="{ block: card.deliveryService }"
                        :services="listaDelivers"
                        :onIsvalid="activeCardPayment"
                    />
                </div>

                <div class="col-sm-12 col-md-6 col-lg-4">
                    <card-payment
                        ref="cardPayment"
                        class="mb-3"
                        :class="{ block: card.payment }"
                        :onIsvalid="(e) => console.log(e)"
                    />
                </div>

                <div v-if="!isMobile" class="col-sm-12 col-md-6 col-lg-4">
                    <card-purchase :produts="[1, 2, 3]" />
                </div>
            </div>
        </div>
    </main>
</template>

<script setup>
import { reactive, computed } from "vue";

// components
// -----------------------------------------------------------
import CardUser from "@/components/CardUser.vue";
import CardPayment from "@/components/CardPayment.vue";
import CardPurchase from "@/components/CardPurchase.vue";
import CardDelivery from "@/components/CardDelivery.vue";
import CardDeliveryServices from "@/components/CardDeliveryServices.vue";

// getters
// -----------------------------------------------------------
const isMobile = computed(() => {
    return document.body.clientWidth < 768;
});

// states
// -----------------------------------------------------------
const listaDelivers = [
    {
        name: "Correios PAC - Frete Grátis",
        time: "4 a 4 dias",
        amount: "Grátis",
    },
    {
        name: "Jamef",
        time: "2 dias",
        amount: "R$ 17,00",
    },
    {
        name: "Braspress",
        time: "2 dias",
        amount: "R$ 25,00",
    },
];

const card = reactive({
    user: false,
    delivery: true,
    deliveryService: true,
    payment: false,
});

const activeCardDelivery = (e) => {
    card.delivery = e.error;
};

const activeCardDeliverService = (e) => {
    card.deliveryService = e.error;
};

const activeCardPayment = (e) => {
    card.payment = e.error;
};
</script>

<style lang="scss">
.cards {
    .block {
        filter: grayscale(1) blur(2px);
        pointer-events: none;
    }
}
</style>
