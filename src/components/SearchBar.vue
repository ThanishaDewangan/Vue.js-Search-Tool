<template>
  <div class="search-bar-container">
    <div class="search-input-wrapper">
      <svg class="search-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="11" cy="11" r="8"></circle>
        <path d="m21 21-4.35-4.35"></path>
      </svg>
      <input
        ref="inputRef"
        v-model="searchQuery"
        type="text"
        class="search-input"
        placeholder="Search for anything..."
        @input="handleInput"
        @keydown.enter="handleSearch"
        @focus="isFocused = true"
        @blur="isFocused = false"
        aria-label="Search input"
      />
      <button
        v-if="searchQuery"
        @click="handleClear"
        class="clear-button"
        aria-label="Clear search"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const emit = defineEmits(['search', 'clear'])

const searchQuery = ref('')
const inputRef = ref(null)
const isFocused = ref(false)
let debounceTimer = null

// Debounce function to limit API calls
const debounce = (func, delay) => {
  return (...args) => {
    clearTimeout(debounceTimer)
    debounceTimer = setTimeout(() => func.apply(null, args), delay)
  }
}

const performSearch = () => {
  if (searchQuery.value.trim()) {
    emit('search', searchQuery.value.trim())
  }
}

const debouncedSearch = debounce(performSearch, 500)

const handleInput = () => {
  debouncedSearch()
}

const handleSearch = () => {
  clearTimeout(debounceTimer)
  performSearch()
}

const handleClear = () => {
  searchQuery.value = ''
  clearTimeout(debounceTimer)
  emit('clear')
  inputRef.value?.focus()
}

// Expose focus method for parent components
defineExpose({
  focus: () => inputRef.value?.focus()
})
</script>

<style scoped>
.search-bar-container {
  margin-bottom: 32px;
}

.search-input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
  background: var(--bg-light);
  border-radius: 16px;
  padding: 0 20px;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  border: 2px solid transparent;
  box-shadow: var(--shadow-sm);
}

.search-input-wrapper:hover {
  box-shadow: var(--shadow-md);
  transform: translateY(-1px);
}

.search-input-wrapper:focus-within {
  background: white;
  border-color: var(--primary-color);
  box-shadow: 0 0 0 4px rgba(102, 126, 234, 0.1), var(--shadow-md);
  transform: translateY(-2px);
}

.search-icon {
  width: 22px;
  height: 22px;
  color: var(--text-tertiary);
  margin-right: 14px;
  flex-shrink: 0;
  transition: all 0.3s ease;
}

.search-input-wrapper:focus-within .search-icon {
  color: var(--primary-color);
  transform: scale(1.1);
}

.search-input {
  flex: 1;
  border: none;
  background: transparent;
  font-size: 1.05rem;
  padding: 18px 0;
  outline: none;
  color: var(--text-primary);
  font-weight: 400;
}

.search-input::placeholder {
  color: var(--text-tertiary);
  font-weight: 400;
}

.clear-button {
  background: none;
  border: none;
  cursor: pointer;
  padding: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-tertiary);
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  margin-left: 8px;
  border-radius: 50%;
  opacity: 0.7;
}

.clear-button:hover {
  color: var(--text-primary);
  background: var(--bg-light);
  opacity: 1;
  transform: scale(1.1) rotate(90deg);
}

.clear-button:active {
  transform: scale(0.95) rotate(90deg);
}

.clear-button svg {
  width: 18px;
  height: 18px;
}

@media (max-width: 768px) {
  .search-input-wrapper {
    padding: 0 16px;
    border-radius: 14px;
  }

  .search-input {
    font-size: 16px; /* Prevents zoom on iOS */
    padding: 16px 0;
  }

  .search-icon {
    width: 20px;
    height: 20px;
    margin-right: 12px;
  }
}
</style>

