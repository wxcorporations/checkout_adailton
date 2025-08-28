<template>
    <div class="card p-4">
        <header>
            <slot name="headerTop"></slot>
            <CardTitle
                v-bind="$props"
                @teste="($event) => console.log($event)"
            />
        </header>
        <div class="content">
            <slot></slot>
        </div>
    </div>
</template>

<script setup>
import { defineProps } from "vue";
import CardTitle from "./CardTitle.vue";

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
});
</script>

<style lang="scss" scoped></style>
