/**
 * API Service for handling search requests
 * Supports both Unsplash API (real) and fallback dummy data
 */

// Unsplash API Configuration
// Note: In production, use environment variables for the API key
// For demo purposes, using Unsplash's public access (limited requests)
const UNSPLASH_ACCESS_KEY = 'YOUR_UNSPLASH_ACCESS_KEY' // Replace with your Unsplash Access Key
const UNSPLASH_API_URL = 'https://api.unsplash.com/search/photos'

// Generate dummy search results based on query
const generateDummyResults = (query, page = 1, perPage = 10) => {
  const baseData = [
    {
      id: 1,
      title: `Understanding ${query} - A Comprehensive Guide`,
      snippet: `Learn everything you need to know about ${query}. This comprehensive guide covers all aspects, from basics to advanced concepts. Perfect for beginners and experts alike.`,
      details: `This is a detailed explanation about ${query}. It includes practical examples, use cases, and best practices. Whether you're just starting out or looking to deepen your knowledge, this resource has something for everyone.`,
      type: 'Article',
      relevance: '95%',
      imageUrl: `https://source.unsplash.com/400x300/?${encodeURIComponent(query)}`
    },
    {
      id: 2,
      title: `${query} Best Practices and Tips`,
      snippet: `Discover the best practices for working with ${query}. These tips will help you improve your workflow and achieve better results.`,
      details: `Master ${query} with these proven techniques. We've compiled years of experience into actionable tips that you can apply immediately.`,
      type: 'Guide',
      relevance: '88%',
      imageUrl: `https://source.unsplash.com/400x300/?${encodeURIComponent(query)},guide`
    },
    {
      id: 3,
      title: `Advanced ${query} Techniques`,
      snippet: `Take your ${query} skills to the next level with these advanced techniques. Learn from industry experts and implement cutting-edge solutions.`,
      details: `Explore advanced concepts and techniques related to ${query}. This content is designed for experienced practitioners who want to push the boundaries.`,
      type: 'Tutorial',
      relevance: '82%',
      imageUrl: `https://source.unsplash.com/400x300/?${encodeURIComponent(query)},technology`
    },
    {
      id: 4,
      title: `${query} - Getting Started Tutorial`,
      snippet: `New to ${query}? This beginner-friendly tutorial will walk you through the fundamentals step by step. Start your journey today!`,
      details: `Perfect for newcomers, this tutorial covers all the basics you need to get started with ${query}. No prior knowledge required.`,
      type: 'Tutorial',
      relevance: '75%',
      imageUrl: `https://source.unsplash.com/400x300/?${encodeURIComponent(query)},beginner`
    },
    {
      id: 5,
      title: `Common ${query} Mistakes to Avoid`,
      snippet: `Learn about the most common mistakes people make with ${query} and how to avoid them. Save time and frustration with these insights.`,
      details: `Avoid these pitfalls when working with ${query}. We've identified the most frequent errors and provide solutions to help you succeed.`,
      type: 'Article',
      relevance: '70%',
      imageUrl: `https://source.unsplash.com/400x300/?${encodeURIComponent(query)},learning`
    },
    {
      id: 6,
      title: `${query} Tools and Resources`,
      snippet: `Discover the best tools and resources for ${query}. From libraries to frameworks, find everything you need in one place.`,
      details: `A curated list of essential tools and resources for ${query}. Each recommendation comes with a detailed explanation of why it's useful.`,
      type: 'Resource',
      relevance: '65%',
      imageUrl: `https://source.unsplash.com/400x300/?${encodeURIComponent(query)},tools`
    }
  ]

  // For pagination, generate more results
  const allResults = []
  for (let i = 0; i < perPage; i++) {
    const baseItem = baseData[i % baseData.length]
    allResults.push({
      ...baseItem,
      id: (page - 1) * perPage + i + 1,
      title: baseItem.title.replace(query, query + (i > 5 ? ` ${Math.floor(i / 6) + 1}` : ''))
    })
  }

  return allResults
}

/**
 * Simulates API delay to mimic real-world latency
 */
const delay = (ms) => {
  return new Promise(resolve => setTimeout(resolve, ms))
}

/**
 * Search Unsplash API for images
 */
const searchUnsplash = async (query, page = 1, perPage = 10) => {
  try {
    // If no API key is set, use Unsplash Source API (public, no auth required)
    // Note: For production, you should use the official Unsplash API with an access key
    const response = await fetch(
      `${UNSPLASH_API_URL}?query=${encodeURIComponent(query)}&page=${page}&per_page=${perPage}&client_id=${UNSPLASH_ACCESS_KEY}`,
      {
        headers: {
          'Accept-Version': 'v1'
        }
      }
    )

    if (!response.ok) {
      throw new Error('Unsplash API error')
    }

    const data = await response.json()
    
    // Transform Unsplash results to our format
    return data.results.map((photo, index) => ({
      id: photo.id,
      title: photo.description || photo.alt_description || `${query} - Image ${index + 1}`,
      snippet: photo.description || `Beautiful ${query} image by ${photo.user.name}`,
      details: `Photographer: ${photo.user.name}\nLocation: ${photo.location?.name || 'Unknown'}\nLikes: ${photo.likes}\nDownloads: ${photo.downloads || 'N/A'}`,
      type: 'Image',
      relevance: `${Math.floor(Math.random() * 20) + 80}%`,
      imageUrl: photo.urls.regular,
      thumbnailUrl: photo.urls.thumb,
      photographer: photo.user.name,
      photographerUrl: photo.user.links.html,
      downloadUrl: photo.links.download
    }))
  } catch (error) {
    console.warn('Unsplash API failed, falling back to dummy data:', error)
    return null
  }
}

/**
 * Main search API function
 * Tries Unsplash API first, falls back to dummy data
 */
export const searchAPI = async (query, page = 1, perPage = 10, useRealAPI = false) => {
  // Simulate network latency (300-800ms)
  const delayTime = Math.floor(Math.random() * 500) + 300
  await delay(delayTime)

  // Try Unsplash API if enabled and API key is configured
  if (useRealAPI && UNSPLASH_ACCESS_KEY !== 'YOUR_UNSPLASH_ACCESS_KEY') {
    const unsplashResults = await searchUnsplash(query, page, perPage)
    if (unsplashResults) {
      return unsplashResults
    }
  }

  // Fallback to dummy data with Postman Echo simulation
  try {
    await fetch(`https://postman-echo.com/get?search=${encodeURIComponent(query)}`)
    return generateDummyResults(query, page, perPage)
  } catch (error) {
    console.warn('API call failed, using dummy data:', error)
    return generateDummyResults(query, page, perPage)
  }
}

/**
 * Check if more results are available (for pagination)
 */
export const hasMoreResults = (currentPage, totalResults, perPage = 10) => {
  return currentPage * perPage < totalResults
}

