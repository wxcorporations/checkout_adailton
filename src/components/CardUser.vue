<template>
    <transition
        mode="out-in"
        :duration="1000"
        enter-active-class="animate__animated animate__fadeIn"
        leave-active-class="animate__animated animate__fadeOut"
    >
        <CardResume
            :title="title"
            label="card-user"
            v-if="state.activeResume"
            :items="dataResume"
        />

        <Card
            v-else
            :step="step"
            :title="title"
            :description="description"
            id="checkout"
        >
            <div
                class="input-field mb-3"
                :class="{ 'is-invalid': error.fullName }"
            >
                <label for="checkout-full-name" class="form-label"
                    >Nome completo</label
                >
                <input
                    type="text"
                    class="form-control"
                    id="checkout-full-name"
                    placeholder="Ex: Joao almeida"
                    v-model="state.fullName"
                    @blur="() => rule(isNameValid, 'fullName', 'fullName')"
                />
                <div class="notify-error form-text">{{ error.fullName }}</div>
            </div>

            <div
                class="input-field mb-3"
                :class="{ 'is-invalid': error.email }"
            >
                <label for="checkout-email" class="form-label">E-mail</label>
                <input
                    type="text"
                    class="form-control"
                    id="checkout-email"
                    placeholder="name@example.com"
                    v-model="state.email"
                    @blur="() => rule(isEmailValid, 'email', 'email')"
                />
                <div class="notify-error form-text">{{ error.email }}</div>
            </div>

            <div class="input-field mb-3" :class="{ 'is-invalid': error.cpf }">
                <label for="checkout-cpf" class="form-label">CPF</label>
                <input
                    type="text"
                    class="form-control"
                    id="checkout-cpf"
                    placeholder="000.000.000-00"
                    v-model="state.cpf"
                    @blur="() => rule(isCpfValid, 'cpf', 'cpf')"
                    @input="maskCpf"
                />
                <div class="notify-error form-text">{{ error.cpf }}</div>
            </div>

            <div
                class="input-field mb-3"
                :class="{ 'is-invalid': error.phone }"
            >
                <label for="checkout-phone" class="form-label"
                    >Celular/Whatsapp</label
                >
                <input
                    type="text"
                    class="form-control"
                    id="checkout-phone"
                    placeholder="(11) 00000-0000"
                    v-model="state.phone"
                    @blur="rulePhone"
                    @input="maskPhone"
                />
                <div class="notify-error form-text">{{ error.phone }}</div>
            </div>

            <button
                type="button"
                class="mt-4 col-12 p-3 btn btn-primary"
                @click="handleDataUser"
            >
                Continuar
            </button>
        </Card>
    </transition>
</template>

<script setup>
import { defineProps, reactive, defineEmits, computed, onMounted } from "vue";
import {
    isEmailValid,
    isNameValid,
    isCpfValid,
    isPhoneCelValid,
} from "@/services/Validate";
import * as mask from "@/services/Mask";
import { useEventBus } from "@/services/EventBus";

// components
// -----------------------------------------------------------
import Card from "./Card.vue";
import CardResume from "./CardResume.vue";

// getters
// -----------------------------------------------------------
const dataResume = computed(() => [
    state.fullName,
    state.email,
    state.cpf,
    state.phone,
]);

// constantes
// -----------------------------------------------------------
const description =
    "Pedimos apenas as informações essenciais para concluir sua compra com segurança.";
const title = "Dados pessoais";
const step = 1;

const emit = defineEmits(["isvalid"]);
const eventBus = useEventBus();

const handleEditionCard = () => {
    eventBus.on(
        "edition",
        (e) => e.label === "card-user" && (state.activeResume = false),
    );
};

onMounted(() => {
    handleEditionCard();
});

// props
// -----------------------------------------------------------
defineProps({
    edit: {
        default: false,
    },
});

// states
// -----------------------------------------------------------

const error = reactive({
    fullName: "",
    email: "",
    phone: "",
    cpf: "",
});

const state = reactive({
    activeResume: false,
    fullName: "",
    email: "",
    phone: "",
    cpf: "",
});

// methos
// -----------------------------------------------------------

const rule = (validador, stateName, errorName) => {
    const result = validador(state[stateName]);
    error[errorName] = result.status === "error" ? result.message : "";
};

const rulePhone = () => {
    const value = state.phone.replace(/\D/g, "");

    const result = isPhoneCelValid(value);
    error.phone = result.status === "error" ? result.message : "";
};

const maskCpf = () => (state.cpf = mask.Cpf(state.cpf));
const maskPhone = () => (state.phone = mask.Phone(state.phone));

const validateFields = () => {
    rule(isNameValid, "fullName", "fullName");
    rule(isEmailValid, "email", "email");
    rule(isCpfValid, "cpf", "cpf");
    rulePhone();
};

const hasErro = () => {
    return Object.values(error).some((value) => value !== "");
};

const handleDataUser = () => {
    validateFields();
    const error = hasErro();
    emit("isvalid", Object.assign({ error }, state));

    !error && (state.activeResume = true);
};
</script>

<style lang="scss" scoped></style>
