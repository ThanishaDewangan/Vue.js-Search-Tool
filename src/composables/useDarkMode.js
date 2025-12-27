import { ref, onMounted, onUnmounted } from 'vue'

const isDark = ref(false)
let mediaQuery = null
let handleChange = null

// Load theme from localStorage or system preference
const loadTheme = () => {
  if (typeof window === 'undefined') return
  
  const savedTheme = localStorage.getItem('theme')
  if (savedTheme) {
    isDark.value = savedTheme === 'dark'
  } else {
    mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    isDark.value = mediaQuery.matches
  }
  applyTheme()
}

// Apply theme to document
const applyTheme = () => {
  if (typeof document === 'undefined') return
  
  if (isDark.value) {
    document.documentElement.classList.add('dark')
    localStorage.setItem('theme', 'dark')
  } else {
    document.documentElement.classList.remove('dark')
    localStorage.setItem('theme', 'light')
  }
}

// Toggle theme
const toggleTheme = () => {
  isDark.value = !isDark.value
  applyTheme()
}

// Initialize theme on load
if (typeof window !== 'undefined') {
  loadTheme()
  
  // Watch for system theme changes
  mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
  handleChange = (e) => {
    if (!localStorage.getItem('theme')) {
      isDark.value = e.matches
      applyTheme()
    }
  }
  mediaQuery.addEventListener('change', handleChange)
}

export function useDarkMode() {
  onMounted(() => {
    loadTheme()
  })

  return {
    isDark,
    toggleTheme
  }
}


