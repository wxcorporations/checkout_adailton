<template>
    <Card :title="title" :description="description" id="purchase">
        <p class="btn-collapse d-inline-flex gap-1">
            <i
                v-if="!state.show"
                class="p-1 m-1 bi bi-arrow-down-circle-fill"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target=".multi-collapse"
                aria-expanded="false"
                aria-controls="multiCollapseExample1"
                @click="() => (state.show = !state.show)"
            ></i>
            <i
                v-if="state.show"
                class="p-1 m-1 bi bi-arrow-up-circle-fill"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target=".multi-collapse"
                aria-expanded="false"
                aria-controls="multiCollapseExample2"
                @click="() => (state.show = !state.show)"
            ></i>
        </p>

        <div class="row">
            <div class="col-full">
                <div
                    class="d-flex flex-wrap justify-content-between align-items-end input-field mb-3"
                    :class="{ 'is-invalid': error.cupom }"
                >
                    <label for="purchase-cupom" class="form-label col-12">
                        Tem um cupom?
                    </label>

                    <div class="col-7">
                        <input
                            type="text"
                            class="form-control"
                            id="purchase-cupom"
                            placeholder="Digite o cupom"
                            v-model="state.cupom"
                            @blur="() => rule(isValidCupom, 'cupom', 'cupom')"
                        />
                        <div class="notify-error form-text">
                            {{ error.cupom }}
                        </div>
                    </div>

                    <button
                        type="button"
                        class="col-4 mb-1 btn btn-primary"
                        @click="() => {}"
                    >
                        Salvar
                    </button>
                </div>

                <div class="card p-3 mb-4" style="background: #eee">
                    <div class="d-flex justify-content-between p-2">
                        <span class="purchase-label">Subtotal</span>
                        <span class="fw-bold purchase-value">R$ 100,00</span>
                    </div>
                    <div class="d-flex justify-content-between p-2">
                        <span class="purchase-label">Frete</span>
                        <span class="fw-bold purchase-value">R$ 17,00</span>
                    </div>
                    <div class="d-flex justify-content-between p-2 mb-3">
                        <span class="purchase-label">Descontos</span>
                        <span class="fw-bold purchase-value">-R$ 30,00</span>
                    </div>
                    <div class="d-flex justify-content-between p-2">
                        <span class="purchase-label">Total</span>
                        <span class="fw-bold purchase-value">R$ 87,00</span>
                    </div>
                </div>
            </div>
            <div class="col-full">
                <div class="collapse multi-collapse" id="multiCollapseExample2">
                    <ul class="produtos">
                        <div>
                            <li
                                v-for="(item, index) in listaProduto"
                                :key="`item-${index}`"
                            >
                                <produt-item :id="item" :items="item" />
                            </li>
                        </div>
                    </ul>
                </div>
            </div>
        </div>
    </Card>
</template>

<script setup>
import ProdutItem from "@/components/ProdutItem.vue";
import { defineProps, reactive } from "vue";

// components
// -----------------------------------------------------------
import Card from "./Card.vue";

// constantes
// -----------------------------------------------------------
const title = "Resumo do pedido";
const description = "";

// props
// -----------------------------------------------------------
defineProps({
    produts: {
        default: () => [1, 2, 3],
    },
});

// get
// -----------------------------------------------------------

const error = reactive({
    cupom: "",
});

const state = reactive({
    cupom: "",
    show: false,
});

const listaProduto = [
    {
        qtd: 1,
        url: "https://cdn.shopify.com/s/files/1/0935/1865/9868/files/D_NQ_NP_828314-MLB69981824345_062023-O.webp?v=1755194834",
        name: "Creme para cabelo avanço cabelos molhados.",
        amount: "R$ 30,00",
    },
    {
        qtd: 3,
        url: "https://cdn.shopify.com/s/files/1/0935/1865/9868/files/D_NQ_NP_828314-MLB69981824345_062023-O.webp?v=1755194834",
        name: "Creme para cabelo avanço cabelos molhados.",
        amount: "R$ 30,00",
    },
    {
        qtd: 2,
        url: "https://cdn.shopify.com/s/files/1/0935/1865/9868/files/D_NQ_NP_828314-MLB69981824345_062023-O.webp?v=1755194834",
        name: "Creme para cabelo avanço cabelos molhados.",
        amount: "R$ 30,00",
    },
    {
        qtd: 12,
        url: "https://cdn.shopify.com/s/files/1/0935/1865/9868/files/D_NQ_NP_828314-MLB69981824345_062023-O.webp?v=1755194834",
        name: "Creme para cabelo avanço cabelos molhados.",
        amount: "R$ 30,00",
    },
];

// methos
// -----------------------------------------------------------

const isValidCupom = () => {};
</script>

<style lang="scss" scoped>
.btn-collapse {
    position: absolute;
    top: 24px;
    right: 24px;
    font-size: 22px;
    color: #b3b3b3;
}
</style>
