<template>
    <div class="card p-4">
        <header>
            <CardTitle
                :label="label"
                :edit="true"
                :title="title"
                :description="description"
            ></CardTitle>
        </header>
        <div class="content">
            <div
                class="card-resume"
                v-for="(item, index) in items"
                :key="`item-${index}`"
            >
                <p class="fw-bold mb-1">{{ item }}</p>
            </div>
        </div>
        <div>
            <slot></slot>
        </div>
    </div>
</template>

<script setup>
import { defineProps } from "vue";
import CardTitle from "./CardTitle.vue";

defineProps({
    title: {
        default: "",
    },
    description: {
        default: "",
    },
    items: {
        default: () => [],
    },
    label: {
        default: "",
    },
});
</script>

<style lang="scss" scoped>
.card-resume {
    font-weight: 600;

    b {
        display: inline-block;
        width: 50px;
        padding: 4px;
    }
}
</style>
