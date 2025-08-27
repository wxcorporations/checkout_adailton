<template>
    <div
        v-if="data"
        :id="`produt-item-${id}`"
        class="d-flex gap-3 produt-item item mb-3"
    >
        <div class="produt-item__image p-2">
            <span v-if="data.qtd" class="badge"> {{ data.qtd }}</span>
            <img :src="data.url || ''" alt="product" width="70" height="70" />
        </div>
        <div class="produt-item__infor">
            <p class="produt-item__name mb-3">{{ data.name || "" }}</p>
            <p class="fw-bold prudt-item__amount">{{ data.amount || "" }}</p>
        </div>
    </div>
</template>

<script setup>
import { defineProps } from "vue";

defineProps({
    data: {
        default: () => {},
    },
});
</script>

<style lang="scss" scoped>
.produt-item__image {
    position: relative;
}
.badge {
    top: 3px;
    left: 3px;
    position: absolute;
    background-color: red;
}
</style>
