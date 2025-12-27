<template>
  <div class="app-container">
    <DarkModeToggle />
    
    <header class="app-header">
      <div class="header-icon">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="11" cy="11" r="8"></circle>
          <path d="m21 21-4.35-4.35"></path>
        </svg>
      </div>
      <h1>Search Tool</h1>
      <p class="subtitle">Find what you're looking for</p>
      <div class="api-toggle">
        <label class="toggle-label">
          <input type="checkbox" v-model="useRealAPI" @change="handleAPIToggle" />
          <span class="toggle-slider"></span>
          <span class="toggle-text">Use Unsplash API</span>
        </label>
      </div>
    </header>

    <SearchBar 
      @search="handleSearch" 
      @clear="handleClear"
    />

    <Loader v-if="isLoading" />

    <SearchResultList 
      v-if="results.length > 0 && !isLoading"
      :results="results"
      :has-more="hasMore"
      :loading-more="loadingMore"
      @load-more="loadMoreResults"
    />

    <Transition name="fade">
      <div v-if="!isLoading && results.length === 0 && hasSearched" class="no-results">
        <div class="empty-state-icon">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <circle cx="11" cy="11" r="8"></circle>
            <path d="m21 21-4.35-4.35"></path>
            <line x1="8" y1="8" x2="14" y2="14"></line>
            <line x1="14" y1="8" x2="8" y2="14"></line>
          </svg>
        </div>
        <h3>No results found</h3>
        <p>Try a different search term or check your spelling.</p>
      </div>
    </Transition>

    <Transition name="fade">
      <div v-if="!hasSearched && !isLoading" class="welcome-message">
        <div class="welcome-icon">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <circle cx="11" cy="11" r="8"></circle>
            <path d="m21 21-4.35-4.35"></path>
          </svg>
        </div>
        <h3>Start exploring</h3>
        <p>Type in the search bar above to find what you're looking for</p>
        <div class="suggestions">
          <span class="suggestion-tag" @click="handleSuggestionClick('nature')">Try: nature</span>
          <span class="suggestion-tag" @click="handleSuggestionClick('technology')">Try: technology</span>
          <span class="suggestion-tag" @click="handleSuggestionClick('architecture')">Try: architecture</span>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import SearchBar from './components/SearchBar.vue'
import SearchResultList from './components/SearchResultList.vue'
import Loader from './components/Loader.vue'
import DarkModeToggle from './components/DarkModeToggle.vue'
import { searchAPI } from './services/api'

const results = ref([])
const isLoading = ref(false)
const hasSearched = ref(false)
const currentPage = ref(1)
const currentQuery = ref('')
const useRealAPI = ref(false)
const hasMore = ref(true)
const loadingMore = ref(false)
const perPage = 10

const handleSearch = async (query, page = 1) => {
  if (!query.trim()) {
    results.value = []
    hasSearched.value = false
    currentPage.value = 1
    currentQuery.value = ''
    hasMore.value = true
    return
  }

  if (page === 1) {
    isLoading.value = true
    hasSearched.value = true
    results.value = []
  } else {
    loadingMore.value = true
  }

  currentQuery.value = query
  currentPage.value = page

  try {
    const data = await searchAPI(query, page, perPage, useRealAPI.value)
    
    if (page === 1) {
      results.value = data
    } else {
      results.value = [...results.value, ...data]
    }
    
    // Check if there are more results
    hasMore.value = data.length === perPage
  } catch (error) {
    console.error('Search error:', error)
    if (page === 1) {
      results.value = []
    }
  } finally {
    isLoading.value = false
    loadingMore.value = false
  }
}

const loadMoreResults = () => {
  if (!loadingMore.value && hasMore.value && currentQuery.value) {
    handleSearch(currentQuery.value, currentPage.value + 1)
  }
}

const handleClear = () => {
  results.value = []
  hasSearched.value = false
  currentPage.value = 1
  currentQuery.value = ''
  hasMore.value = true
}

const handleAPIToggle = () => {
  // Reset search when switching API
  if (hasSearched.value && currentQuery.value) {
    handleSearch(currentQuery.value, 1)
  }
}

const handleSuggestionClick = (suggestion) => {
  handleSearch(suggestion, 1)
}
</script>

<style scoped>
.app-container {
  background: white;
  border-radius: 24px;
  box-shadow: var(--shadow-xl);
  padding: 48px;
  margin-top: 40px;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.app-container:hover {
  transform: translateY(-2px);
  box-shadow: 0 24px 72px rgba(0, 0, 0, 0.35);
}

.app-header {
  text-align: center;
  margin-bottom: 48px;
}

.header-icon {
  width: 64px;
  height: 64px;
  margin: 0 auto 20px;
  background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  box-shadow: var(--shadow-md);
  animation: pulse 2s ease-in-out infinite;
}

.header-icon svg {
  width: 32px;
  height: 32px;
}

@keyframes pulse {
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
}

.app-header h1 {
  font-size: 2.75rem;
  background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 12px;
  font-weight: 800;
  letter-spacing: -0.02em;
}

.subtitle {
  color: var(--text-secondary);
  font-size: 1.1rem;
  font-weight: 400;
}

.no-results,
.welcome-message {
  text-align: center;
  padding: 80px 20px;
  color: var(--text-secondary);
}

.empty-state-icon,
.welcome-icon {
  width: 80px;
  height: 80px;
  margin: 0 auto 24px;
  color: var(--text-tertiary);
  opacity: 0.6;
}

.empty-state-icon svg,
.welcome-icon svg {
  width: 100%;
  height: 100%;
}

.no-results h3,
.welcome-message h3 {
  font-size: 1.5rem;
  color: var(--text-primary);
  margin-bottom: 12px;
  font-weight: 600;
}

.no-results p,
.welcome-message p {
  font-size: 1rem;
  color: var(--text-secondary);
  margin-bottom: 24px;
  line-height: 1.6;
}

.suggestions {
  display: flex;
  gap: 12px;
  justify-content: center;
  flex-wrap: wrap;
  margin-top: 24px;
}

.suggestion-tag {
  padding: 8px 16px;
  background: var(--bg-light);
  border-radius: 20px;
  font-size: 0.875rem;
  color: var(--text-secondary);
  border: 1px solid var(--border-color);
  transition: all 0.2s ease;
  cursor: default;
}

.suggestion-tag {
  cursor: pointer;
}

.suggestion-tag:hover {
  background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
  color: white;
  transform: translateY(-2px);
  box-shadow: var(--shadow-sm);
  border-color: transparent;
}

.api-toggle {
  margin-top: 20px;
  display: flex;
  justify-content: center;
}

.toggle-label {
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  user-select: none;
}

.toggle-label input {
  display: none;
}

.toggle-slider {
  position: relative;
  width: 50px;
  height: 26px;
  background: var(--bg-light);
  border-radius: 26px;
  border: 2px solid var(--border-color);
  transition: all 0.3s ease;
}

.toggle-slider::before {
  content: '';
  position: absolute;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: white;
  top: 2px;
  left: 2px;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
}

.toggle-label input:checked + .toggle-slider {
  background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
  border-color: var(--primary-color);
}

.toggle-label input:checked + .toggle-slider::before {
  transform: translateX(24px);
}

.toggle-text {
  font-size: 0.875rem;
  color: var(--text-secondary);
  font-weight: 500;
}

.dark .toggle-slider {
  background: var(--bg-dark);
  border-color: var(--border-dark);
}

.dark .toggle-label input:checked + .toggle-slider {
  background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
}

@media (max-width: 768px) {
  .app-container {
    padding: 32px 24px;
    margin-top: 20px;
    border-radius: 20px;
  }

  .app-header {
    margin-bottom: 32px;
  }

  .header-icon {
    width: 56px;
    height: 56px;
    margin-bottom: 16px;
  }

  .header-icon svg {
    width: 28px;
    height: 28px;
  }

  .app-header h1 {
    font-size: 2rem;
  }

  .subtitle {
    font-size: 0.95rem;
  }

  .no-results,
  .welcome-message {
    padding: 60px 20px;
  }

  .empty-state-icon,
  .welcome-icon {
    width: 64px;
    height: 64px;
    margin-bottom: 20px;
  }
}
</style>

