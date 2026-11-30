import axios from 'axios'
import { searchOpenLibrary } from './openLibraryApi'

const BASE_URL = 'https://www.googleapis.com/books/v1/volumes'

export const searchBooks = async (query) => {
  try {
    const response = await axios.get(BASE_URL, {
      params: {
        q: query,
        maxResults: 20,
        printType: 'books',
      },
    })

    return response.data.items || []

  } catch (error) {
    console.error('Google Books API Error:', error.response?.status)

    if (error.response?.status === 429) {
      return await searchOpenLibrary(query)
    }

    throw error
  }
}