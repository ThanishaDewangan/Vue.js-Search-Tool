<template>
  <Transition name="fade">
    <div class="search-results-container">
      <div class="results-header">
        <p class="results-count">{{ results.length }} result{{ results.length !== 1 ? 's' : '' }} found</p>
      </div>
      <TransitionGroup name="slide" tag="div" class="results-list" ref="resultsListRef">
        <SearchResultsItem
          v-for="(result, index) in results"
          :key="result.id"
          :result="result"
          :index="index"
        />
      </TransitionGroup>
      
      <!-- Infinite Scroll Loader -->
      <Transition name="fade">
        <div v-if="loadingMore" class="load-more-loader">
          <div class="loader-spinner">
            <div class="spinner-ring"></div>
            <div class="spinner-ring"></div>
            <div class="spinner-ring"></div>
          </div>
          <p>Loading more results...</p>
        </div>
      </Transition>
      
      <!-- Load More Button (fallback if scroll doesn't trigger) -->
      <Transition name="fade">
        <button
          v-if="hasMore && !loadingMore && results.length > 0"
          @click="handleLoadMore"
          class="load-more-button"
        >
          Load More Results
        </button>
      </Transition>
    </div>
  </Transition>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import SearchResultsItem from './SearchResultsItem.vue'

const props = defineProps({
  results: {
    type: Array,
    required: true
  },
  hasMore: {
    type: Boolean,
    default: false
  },
  loadingMore: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['load-more'])
const resultsListRef = ref(null)

const handleLoadMore = () => {
  if (props.hasMore && !props.loadingMore) {
    emit('load-more')
  }
}

// Infinite scroll handler
const handleScroll = () => {
  if (props.loadingMore || !props.hasMore) return

  const scrollPosition = window.innerHeight + window.scrollY
  const documentHeight = document.documentElement.scrollHeight
  
  // Trigger when user is 200px from bottom
  if (scrollPosition >= documentHeight - 200) {
    handleLoadMore()
  }
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<style scoped>
.search-results-container {
  margin-top: 32px;
  animation: fadeInUp 0.5s ease-out;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.results-header {
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 2px solid var(--bg-light);
  display: flex;
  align-items: center;
  gap: 12px;
}

.results-header::before {
  content: '';
  width: 4px;
  height: 24px;
  background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
  border-radius: 2px;
}

.results-count {
  color: var(--text-secondary);
  font-size: 0.95rem;
  font-weight: 600;
  letter-spacing: 0.01em;
}

.results-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.load-more-loader {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
  margin-top: 24px;
}

.loader-spinner {
  display: flex;
  gap: 8px;
  margin-bottom: 12px;
}

.spinner-ring {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
  animation: bounce 1.4s ease-in-out infinite both;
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

.load-more-loader p {
  color: var(--text-secondary);
  font-size: 0.9rem;
  font-weight: 500;
}

@keyframes bounce {
  0%, 80%, 100% {
    transform: scale(0.6);
    opacity: 0.6;
  }
  40% {
    transform: scale(1);
    opacity: 1;
  }
}

.load-more-button {
  width: 100%;
  padding: 16px;
  margin-top: 24px;
  background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: var(--shadow-sm);
}

.load-more-button:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
}

.load-more-button:active {
  transform: translateY(0);
}

.load-more-button:focus {
  outline: none;
  box-shadow: 0 0 0 4px rgba(102, 126, 234, 0.2), var(--shadow-md);
}

/* Transition group item styles */
.slide-move {
  transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

@media (max-width: 768px) {
  .search-results-container {
    margin-top: 24px;
  }

  .results-header {
    margin-bottom: 20px;
    padding-bottom: 12px;
  }

  .results-list {
    gap: 12px;
  }

  .load-more-button {
    padding: 14px;
    font-size: 0.95rem;
  }
}
</style>

