<template>
    <div class="card-title mb-4 pb-1">
        <div class="d-flex align-items-center gap-3 py-2 mb-1">
            <span v-if="step" class="card-title-step">{{ step }}</span>
            <h2 class="card-title-text fs-4">{{ title }}</h2>
            <i
                v-if="edit"
                class="icon icon-edit"
                @click="eventBus.emit('edition', { label })"
            ></i>
        </div>

        <p v-if="description" class="card-title-description">
            {{ description }}
        </p>
    </div>
</template>

<script setup>
import { defineProps } from "vue";
import { useEventBus } from "@/services/EventBus";

defineProps({
    edit: {
        default: false,
    },
    title: {
        default: "Sample text",
    },
    description: {
        default:
            "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
    },
    step: {
        default: "",
    },
    label: "",
});

const eventBus = useEventBus();
</script>

<style lang="scss" scoped>
.icon {
    position: absolute;
    right: 0;
    display: block;
    width: 18px;
    height: 18px;
    background-repeat: no-repeat;
    background-size: contain;
    opacity: 0.8;

    &:hover {
        opacity: 0.5;
    }

    &-edit {
        background-image: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-pencil-square" viewBox="0 0 16 16"><path d="M15.502 1.94a.5.5 0 0 1 0 .706L14.459 3.69l-2-2L13.502.646a.5.5 0 0 1 .707 0l1.293 1.293zm-1.75 2.456-2-2L4.939 9.21a.5.5 0 0 0-.121.196l-.805 2.414a.25.25 0 0 0 .316.316l2.414-.805a.5.5 0 0 0 .196-.12l6.813-6.814z"/><path fill-rule="evenodd" d="M1 13.5A1.5 1.5 0 0 0 2.5 15h11a1.5 1.5 0 0 0 1.5-1.5v-6a.5.5 0 0 0-1 0v6a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5v-11a.5.5 0 0 1 .5-.5H9a.5.5 0 0 0 0-1H2.5A1.5 1.5 0 0 0 1 2.5z"/></svg>');
    }
}

.card-title {
    position: relative;

    &-text {
        width: 70%;
        font-weight: 500;
    }

    &-step {
        display: flex;
        justify-content: center;
        align-items: center;
        color: white;
        font-weight: 700;
        font-size: 12px;
        line-height: 0;
        background-color: blue;
        width: 20px;
        height: 20px;
        border-radius: 100%;
    }

    &-description {
        font-size: 1rem;
        line-height: 1.1;
        color: #7b7b7b;
    }
}
</style>
