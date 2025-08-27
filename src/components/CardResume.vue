<template>
    <div class="card p-4">
        <header>
            <CardTitle
                :edit="true"
                @teste="($event) => console.log($event)"
            ></CardTitle>
        </header>
        <div class="content">
            <div
                class="card-resume"
                v-for="(item, index) in items"
                :key="`${id}-${index}`"
            >
                <p>{{ item }}</p>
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
    items: {
        default: () => [],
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
