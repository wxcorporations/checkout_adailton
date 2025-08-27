<template>
    <transition
        mode="out-in"
        :duration="300"
        enter-active-class="animate__animated animate__fadeIn"
        leave-active-class="animate__animated animate__fadeOut"
    >
        <div
            v-if="active"
            class="loading d-flex justify-content-center align-items-center"
        >
            <i class="pulse bi bi-three-dots"></i>
            <div class="backlayer"></div>
        </div>
    </transition>
</template>

<script setup>
import { defineProps, defineOptions } from "vue";

defineOptions({
    name: "card",
});

defineProps({
    active: {
        default: () => {},
    },
});
</script>

<style lang="scss" scoped>
.loading {
    position: absolute;
    width: 100%;
    height: 100%;

    .backlayer {
        width: 100%;
        height: 100%;
        position: absolute;
        background-color: #fff;
        opacity: 0.8;
        z-index: 1;
    }

    & .pulse {
        font-size: 42px;
        animation: pulse 0.6s ease-in-out infinite;
        z-index: 2;
    }

    @keyframes pulse {
        from {
            transform: scale(0.9);
            opacity: 0.5;
        }
        to {
            transform: scale(1);
            opacity: 1;
        }
    }
}
</style>
