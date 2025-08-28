<template>
    <transition
        mode="out-in"
        :duration="1000"
        enter-active-class="animate__animated animate__fadeIn"
        leave-active-class="animate__animated animate__fadeOut"
    >
        <CardResume
            v-if="state.activeResume"
            :title="title"
            label="card-delivery"
            :items="dataResume"
        />

        <div v-else style="position: relative">
            <Loading :active="loading" />
            <Card
                :step="step"
                :title="title"
                :description="description"
                id="delivery"
            >
                <div
                    class="input-field mb-3"
                    :class="{ 'is-invalid': error.cep }"
                >
                    <label for="delivery-cep" class="form-label">Cep</label>
                    <div class="d-flex gap-3">
                        <input
                            type="text"
                            class="form-control"
                            id="delivery-cep"
                            placeholder="00000-000"
                            @input="handleCep"
                            @blur="validateCepOnblur"
                            v-model="cep"
                        />
                        <button
                            type="button"
                            class="btn"
                            :class="{
                                'btn-primary': !form.buttonSearchDisabled,
                            }"
                            @click="search()"
                            :disabled="form.buttonSearchDisabled"
                        >
                            Buscar
                        </button>
                    </div>
                    <div v-if="error.cep" class="notify-error form-text">
                        {{ error.cep }}
                    </div>
                </div>

                <div v-if="form.showFields">
                    <div
                        class="input-field mb-3"
                        :class="{ 'is-invalid': error.address }"
                    >
                        <label for="delivery-address" class="form-label"
                            >Endereço/Rua</label
                        >
                        <input
                            v-model="state.address"
                            type="text"
                            class="form-control"
                            id="delivery-address"
                            placeholder="Rua. Rio Jordão"
                        />
                        <div class="notify-error form-text">
                            {{ error.address }}
                        </div>
                    </div>

                    <div class="d-flex gap-4 mb-3">
                        <div
                            class="input-field col-8"
                            :class="{ 'is-invalid': error.neighborhood }"
                        >
                            <label
                                for="delivery-neighborhood"
                                class="form-label"
                                >Bairro</label
                            >
                            <input
                                v-model="state.neighborhood"
                                type="text"
                                class="form-control"
                                id="delivery-neighborhood"
                                placeholder="Bela vista"
                            />
                            <div class="notify-error form-text">
                                {{ error.neighborhood }}
                            </div>
                        </div>

                        <div
                            class="input-field col-3"
                            :class="{ 'is-invalid': error.number }"
                        >
                            <label for="delivery-number" class="form-label"
                                >Número</label
                            >
                            <input
                                ref="inputNumberRef"
                                v-model="state.number"
                                type="text"
                                class="form-control"
                                id="delivery-number"
                                placeholder="12a"
                            />
                            <div class="notify-error form-text">
                                {{ error.number }}
                            </div>
                        </div>
                    </div>

                    <div class="d-flex gap-4 mb-3">
                        <div
                            class="input-field col-8"
                            :class="{ 'is-invalid': error.city }"
                        >
                            <label for="delivery-city" class="form-label"
                                >Cidade</label
                            >
                            <input
                                v-model="state.city"
                                type="text"
                                class="form-control"
                                id="delivery-city"
                                placeholder="Osasco"
                            />
                            <div class="notify-error form-text">
                                {{ error.city }}
                            </div>
                        </div>

                        <div
                            class="input-field col-3"
                            :class="{ 'is-invalid': error.uf }"
                        >
                            <label for="delivery-uf" class="form-label"
                                >UF</label
                            >
                            <input
                                v-model="state.uf"
                                type="text"
                                class="form-control"
                                id="delivery-uf"
                                placeholder="SP"
                            />
                            <div class="notify-error form-text">
                                {{ error.uf }}
                            </div>
                        </div>
                    </div>

                    <div class="mb-3">
                        <label for="delivery-complement" class="form-label"
                            >Complemento (Opcional)</label
                        >
                        <input
                            v-model="state.complement"
                            type="text"
                            class="form-control"
                            id="delivery-complement"
                            placeholder="bloco - casa"
                        />
                    </div>

                    <button
                        type="button"
                        class="col-12 p-3 mt-4 btn btn-primary"
                        @click="handleDataDelivery"
                    >
                        Continuar
                    </button>
                </div>
            </Card>
        </div>
    </transition>
</template>

<script setup>
import {
    defineProps,
    defineEmits,
    reactive,
    ref,
    nextTick,
    computed,
} from "vue";

// components
// -----------------------------------------------------------
import Card from "./Card.vue";
import Loading from "./Loading.vue";
import CardResume from "./CardResume.vue";

// services
// -----------------------------------------------------------
import Cep from "@/services/Cep";
import Viacep from "@/services/Viacep";
import { useEventBus } from "@/services/EventBus";

// constantes
// -----------------------------------------------------------
const description = "Para quem devemos enviar o pedido?";
const title = "Entrega";
const step = 2;

// props
// -----------------------------------------------------------
defineProps({
    edit: {
        default: false,
    },
});

const eventBus = useEventBus();

eventBus.on("edition", (e) => {
    console.log(e);
    e.label === "card-delivery" && (state.activeResume = false);
});

// states
// -----------------------------------------------------------

const form = reactive({
    showField: true,
    buttonSearchDisabled: true,
});

const state = reactive({
    activeResume: false,
    neighborhood: "",
    complement: "",
    cepError: "",
    address: "",
    number: "",
    city: "",
    uf: "",
});

const error = reactive({
    neighborhood: "",
    complement: "",
    address: "",
    number: "",
    city: "",
    cep: "",
    uf: "",
});

const cep = ref("");
let debounce = ref("");
const loading = ref(false);
const inputNumberRef = ref(null);

const emit = defineEmits(["isvalid"]);

// getters
// -----------------------------------------------------------

const dataResume = computed(() => [
    `${state.address} N. ${state.number}`,
    `Compl. ${state.complement}`,
    `Bairro ${state.neighborhood}`,
    `Cidade ${state.city} - ${state.uf}`,
]);

// methos
// -----------------------------------------------------------

const search = async () => {
    clearTimeout(debounce);

    try {
        loading.value = true;

        debounce.value = setTimeout(async () => {
            let result = await Viacep.getApi(Cep.sanitize(cep.value));

            if ("erro" in result) {
                error.cep = "Cep não encontrado!";
                loading.value = false;
                return;
            }

            showField();
            updateForm(result);

            await nextTick();
            inputNumberRef.value.focus();
            loading.value = false;
        }, 1000);
    } catch (error) {
        console.log(error);
        loading.value = false;
    }
};

const updateForm = (data) => {
    state.address = data.logradouro;
    state.neighborhood = data.bairro;
    state.uf = data.uf;
    state.city = data.localidade;
};

const showField = () => {
    form.showFields = true;
};

const maskInputCep = () => {
    cep.value = Cep.format(cep.value);
    return Cep.sanitize(cep.value);
};

const validateCepOnblur = () => {
    const len = Cep.sanitize(cep.value).length;

    if (len === 0) {
        error.cep = "Informe o cep do local de entrega.";
    }
    if (len > 0 && len < 8) {
        error.cep = "Cep deve conter 8 digitos!";
    }
};

const handleCep = () => {
    const _cep = maskInputCep();
    const len = _cep.length;

    if (len < 8) {
        error.cep = false;
        return (form.buttonSearchDisabled = true);
    }

    if (len === 8 && !Cep.validate(_cep)) {
        return (error.cep = "Cep invalido!");
    }

    error.cep = false;
    form.buttonSearchDisabled = false;
};

const handleDataDelivery = async () => {
    if (state.number === "") {
        error.number = "E numero?";
        inputNumberRef.value.focus();

        nextTick();
        emit("isvalid", Object.assign({ error: true }, state));

        return;
    }
    error.number = "";
    state.activeResume = true;
    emit("isvalid", Object.assign({ error: false }, state));
};
</script>

<style lang="scss" scoped></style>
