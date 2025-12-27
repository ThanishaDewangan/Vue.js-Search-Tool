# Vue.js Search Tool

A modern, responsive search tool UI built with Vue.js 3, featuring modular components, smooth animations, and a clean user interface.

## Features

-  **Dynamic Search**: Real-time search with debouncing to optimize API calls
-  **Modular Components**: Reusable components (SearchBar, SearchResultsItem, SearchResultList, Loader)
-  **Smooth Animations**: Vue transitions for fade-in/fade-out and slide effects
-  **Responsive Design**: Works seamlessly on desktop and mobile devices
-  **Accessible**: Keyboard navigation and ARIA labels for better accessibility
-  **Modern UI**: Clean, minimal design inspired by modern web applications
-  **Dark Mode**: Toggle between light and dark themes with system preference detection
-  **Infinite Scrolling**: Automatically load more results as you scroll
-  **Unsplash API Integration**: Optional real API integration for image search

## Project Structure

```
vue-search-tool/
├── src/
│   ├── components/
│   │   ├── SearchBar.vue          # Search input component with debouncing
│   │   ├── SearchResultsItem.vue  # Individual search result item (expandable)
│   │   ├── SearchResultList.vue   # Container for search results with infinite scroll
│   │   ├── Loader.vue             # Loading spinner component
│   │   └── DarkModeToggle.vue     # Dark mode toggle button
│   ├── composables/
│   │   └── useDarkMode.js         # Dark mode composable with theme management
│   ├── services/
│   │   └── api.js                 # API service (Postman Echo + Unsplash)
│   ├── App.vue                    # Main application component
│   ├── main.js                    # Application entry point
│   └── style.css                  # Global styles with dark mode support
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd vue-search-tool
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Component Architecture

### SearchBar Component
- Handles user input with debouncing (500ms delay)
- Emits search events to parent component
- Includes clear button functionality
- Accessible with keyboard navigation support

### SearchResultsItem Component
- Displays individual search results
- Expandable/collapsible details section
- Smooth expand/collapse animations
- Clickable and keyboard accessible

### SearchResultList Component
- Container for multiple search result items
- Uses Vue TransitionGroup for list animations
- Displays result count
- **Infinite Scrolling**: Automatically loads more results when scrolling near bottom
- **Load More Button**: Fallback button to manually load more results

### Loader Component
- Animated loading spinner
- Shows during API calls
- Fade transitions

### DarkModeToggle Component
- Fixed position toggle button (top-right)
- Smooth icon transitions (sun/moon)
- Persists preference in localStorage
- Respects system theme preference

## API Integration

The application supports multiple API modes:

### Default Mode (Postman Echo + Dummy Data)
- Uses Postman Echo to simulate API calls
- Generates dummy search results based on the query
- Simulates network latency (300-800ms)
- Falls back to dummy data if API fails

### Unsplash API Mode (Real API)
- **Optional**: Toggle "Use Unsplash API" in the UI
- Requires Unsplash API key (free at https://unsplash.com/developers)
- Searches real images from Unsplash
- Returns actual photo data with metadata

#### Setting up Unsplash API:

1. Get a free API key from [Unsplash Developers](https://unsplash.com/developers)
2. Open `src/services/api.js`
3. Replace `YOUR_UNSPLASH_ACCESS_KEY` with your actual API key:
   ```javascript
   const UNSPLASH_ACCESS_KEY = 'your_actual_api_key_here'
   ```
4. Toggle "Use Unsplash API" switch in the UI to enable real API calls

**Note**: Without an API key, the app will automatically fall back to dummy data.

## Key Features Explained

### Debouncing
Search input is debounced with a 500ms delay to prevent excessive API calls while the user is typing.

### Animations
- **Fade transitions**: Used for showing/hiding components
- **Slide transitions**: Used for search result list items
- **Expand animations**: Used for expanding result details

### Responsive Design
- Mobile-first approach
- Flexible layouts using CSS Grid and Flexbox
- Media queries for different screen sizes
- Touch-friendly interface elements

### Accessibility
- ARIA labels for screen readers
- Keyboard navigation support (Enter, Space)
- Focus management
- Semantic HTML structure

### Dark Mode
- Toggle button in top-right corner
- Automatically detects system preference
- Persists user choice in localStorage
- Smooth theme transitions
- Full dark mode styling for all components

### Infinite Scrolling
- Automatically loads more results when scrolling within 200px of bottom
- Shows loading indicator while fetching
- "Load More" button as fallback
- Prevents duplicate requests
- Smooth integration with existing animations

## Scaling Considerations

### For Larger Applications

1. **State Management**
   - Consider using Pinia (Vue's official state management) for complex state
   - Centralize search state and results management
   - Implement caching for search results

2. **Performance Optimization**
   - Implement virtual scrolling for large result sets
   - Add pagination or infinite scrolling
   - Use Vue's `v-memo` directive for expensive renders
   - Implement result caching with expiration

3. **API Improvements**
   - Add request cancellation for outdated searches
   - Implement retry logic with exponential backoff
   - Add request queuing for concurrent searches
   - Use Web Workers for heavy data processing

4. **Component Architecture**
   - Create a composable (`useSearch.js`) for search logic
   - Extract animations into reusable composables
   - Implement a plugin system for extensibility

5. **Testing**
   - Add unit tests for components (Vitest)
   - Add E2E tests (Playwright/Cypress)
   - Test accessibility with automated tools

6. **Additional Features**
   - Search history
   - Recent searches
   - Search suggestions/autocomplete
   - Filtering and sorting options
   - Export search results

### Performance Enhancements

```javascript
// Example: Virtual scrolling implementation
import { VirtualList } from '@tanstack/vue-virtual'

// Example: Search composable
import { useSearch } from '@/composables/useSearch'

// Example: Caching with expiration
import { useSearchCache } from '@/composables/useSearchCache'
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Technologies Used

- **Vue.js 3**: Progressive JavaScript framework with Composition API
- **Vite**: Next-generation frontend build tool
- **Postman Echo**: API simulation service
- **Unsplash API**: Real image search API (optional)
- **CSS Custom Properties**: For theme management and dark mode

## License

MIT License

## Author

Built as a Vue.js Frontend Developer Assignment

## Drive Video Link 

https://drive.google.com/file/d/10GaCNYS2NtnbHH9u9juz0AOB01fszue9/view?usp=sharing

