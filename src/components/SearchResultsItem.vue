<template>
  <div
    class="result-item"
    :class="{ expanded: isExpanded }"
    @click="toggleExpand"
    :aria-expanded="isExpanded"
    role="button"
    tabindex="0"
    @keydown.enter="toggleExpand"
    @keydown.space.prevent="toggleExpand"
  >
    <div class="result-header">
      <h3 class="result-title">{{ result.title }}</h3>
      <svg
        class="expand-icon"
        :class="{ rotated: isExpanded }"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
      >
        <polyline points="6 9 12 15 18 9"></polyline>
      </svg>
    </div>
    
    <div class="result-snippet">
      {{ result.snippet }}
    </div>

    <Transition name="expand">
      <div v-if="isExpanded" class="result-details">
        <div class="detail-section">
          <h4>Additional Information</h4>
          <p>{{ result.details || 'No additional details available.' }}</p>
        </div>
        <div class="detail-section">
          <h4>Metadata</h4>
          <ul class="metadata-list">
            <li><strong>ID:</strong> {{ result.id }}</li>
            <li><strong>Type:</strong> {{ result.type || 'General' }}</li>
            <li><strong>Relevance Score:</strong> {{ result.relevance || 'N/A' }}</li>
          </ul>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
  result: {
    type: Object,
    required: true
  },
  index: {
    type: Number,
    default: 0
  }
})

const isExpanded = ref(false)

const toggleExpand = () => {
  isExpanded.value = !isExpanded.value
}
</script>

<style scoped>
.result-item {
  background: white;
  border: 2px solid var(--border-color);
  border-radius: 16px;
  padding: 24px;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: var(--shadow-sm);
  position: relative;
  overflow: hidden;
}

.result-item::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 4px;
  height: 100%;
  background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
  transform: scaleY(0);
  transform-origin: bottom;
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.result-item:hover {
  border-color: var(--primary-color);
  box-shadow: var(--shadow-md);
  transform: translateY(-4px);
}

.result-item:hover::before {
  transform: scaleY(1);
}

.result-item:active {
  transform: translateY(-2px);
}

.result-item:focus {
  outline: none;
  border-color: var(--primary-color);
  box-shadow: 0 0 0 4px rgba(102, 126, 234, 0.1), var(--shadow-md);
}

.result-item.expanded {
  border-color: var(--primary-color);
  box-shadow: var(--shadow-lg);
  background: linear-gradient(to bottom, white 0%, #fafbff 100%);
}

.result-item.expanded::before {
  transform: scaleY(1);
}

.result-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 20px;
  margin-bottom: 16px;
}

.result-title {
  font-size: 1.3rem;
  color: var(--text-primary);
  font-weight: 700;
  flex: 1;
  line-height: 1.5;
  letter-spacing: -0.01em;
  transition: color 0.2s ease;
}

.result-item:hover .result-title {
  color: var(--primary-color);
}

.expand-icon {
  width: 24px;
  height: 24px;
  color: var(--text-tertiary);
  flex-shrink: 0;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  margin-top: 2px;
  padding: 4px;
  border-radius: 50%;
  background: var(--bg-light);
}

.result-item:hover .expand-icon {
  color: var(--primary-color);
  background: rgba(102, 126, 234, 0.1);
}

.expand-icon.rotated {
  transform: rotate(180deg);
  background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
  color: white;
}

.result-snippet {
  color: var(--text-secondary);
  font-size: 1rem;
  line-height: 1.7;
  margin-bottom: 12px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.result-item.expanded .result-snippet {
  -webkit-line-clamp: unset;
}

.result-details {
  margin-top: 24px;
  padding-top: 24px;
  border-top: 2px solid var(--bg-light);
  animation: fadeInUp 0.4s ease-out;
}

.detail-section {
  margin-bottom: 24px;
}

.detail-section:last-child {
  margin-bottom: 0;
}

.detail-section h4 {
  font-size: 1.05rem;
  color: var(--text-primary);
  margin-bottom: 12px;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 8px;
}

.detail-section h4::before {
  content: '';
  width: 4px;
  height: 16px;
  background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
  border-radius: 2px;
}

.detail-section p {
  color: var(--text-secondary);
  line-height: 1.8;
  font-size: 0.95rem;
}

.metadata-list {
  list-style: none;
  padding: 0;
  background: var(--bg-light);
  border-radius: 12px;
  padding: 12px;
}

.metadata-list li {
  padding: 10px 12px;
  color: var(--text-secondary);
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);
  transition: all 0.2s ease;
  border-radius: 8px;
  margin-bottom: 4px;
}

.metadata-list li:last-child {
  border-bottom: none;
  margin-bottom: 0;
}

.metadata-list li:hover {
  background: white;
  transform: translateX(4px);
}

.metadata-list strong {
  color: var(--text-primary);
  margin-right: 8px;
  font-weight: 600;
}

/* Expand transition */
.expand-enter-active {
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  overflow: hidden;
}

.expand-leave-active {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  overflow: hidden;
}

.expand-enter-from {
  opacity: 0;
  max-height: 0;
  transform: translateY(-15px);
}

.expand-enter-to {
  opacity: 1;
  max-height: 600px;
  transform: translateY(0);
}

.expand-leave-from {
  opacity: 1;
  max-height: 600px;
  transform: translateY(0);
}

.expand-leave-to {
  opacity: 0;
  max-height: 0;
  transform: translateY(-10px);
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 768px) {
  .result-item {
    padding: 20px;
    border-radius: 14px;
  }

  .result-title {
    font-size: 1.15rem;
  }

  .result-snippet {
    font-size: 0.95rem;
  }

  .expand-icon {
    width: 22px;
    height: 22px;
  }
}
</style>

