<template>
  <Transition name="fade">
    <div class="loader-container" v-if="visible">
      <div class="loader-wrapper">
        <div class="loader-spinner">
          <div class="spinner-ring"></div>
          <div class="spinner-ring"></div>
          <div class="spinner-ring"></div>
        </div>
        <p class="loader-text">
          <span class="loader-dots">
            <span>Searching</span>
            <span class="dot">.</span>
            <span class="dot">.</span>
            <span class="dot">.</span>
          </span>
        </p>
      </div>
    </div>
  </Transition>
</template>

<script setup>
defineProps({
  visible: {
    type: Boolean,
    default: true
  }
})
</script>

<style scoped>
.loader-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 80px 20px;
  margin-top: 32px;
}

.loader-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
}

.loader-spinner {
  display: flex;
  gap: 10px;
  align-items: center;
  justify-content: center;
}

.spinner-ring {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
  animation: bounce 1.4s ease-in-out infinite both;
  box-shadow: 0 2px 8px rgba(102, 126, 234, 0.3);
}

.spinner-ring:nth-child(1) {
  animation-delay: -0.32s;
}

.spinner-ring:nth-child(2) {
  animation-delay: -0.16s;
}

.spinner-ring:nth-child(3) {
  animation-delay: 0s;
}

.loader-text {
  color: var(--text-secondary);
  font-size: 1rem;
  font-weight: 500;
  display: flex;
  align-items: center;
}

.loader-dots {
  display: inline-flex;
  align-items: baseline;
}

.loader-dots .dot {
  animation: dotPulse 1.4s ease-in-out infinite;
  margin-left: 2px;
}

.loader-dots .dot:nth-child(2) {
  animation-delay: 0.2s;
}

.loader-dots .dot:nth-child(3) {
  animation-delay: 0.4s;
}

.loader-dots .dot:nth-child(4) {
  animation-delay: 0.6s;
}

@keyframes bounce {
  0%, 80%, 100% {
    transform: scale(0.6) translateY(0);
    opacity: 0.6;
  }
  40% {
    transform: scale(1.1) translateY(-8px);
    opacity: 1;
  }
}

@keyframes dotPulse {
  0%, 100% {
    opacity: 0.3;
  }
  50% {
    opacity: 1;
  }
}

@media (max-width: 768px) {
  .loader-container {
    padding: 60px 20px;
  }
}
</style>

