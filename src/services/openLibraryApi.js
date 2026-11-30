import axios from 'axios'

const BASE_URL = 'https://openlibrary.org/search.json'

export const searchOpenLibrary = async (query) => {
  const response = await axios.get(BASE_URL, {
    params: {
      q: query,
      limit: 20,
      fields: 'key,title,author_name,first_publish_year,cover_i',
    },
  })

  return response.data.docs.map((book) => ({
    id: book.key,
    volumeInfo: {
      title: book.title,
      authors: book.author_name || ['Unknown Author'],
      publishedDate: book.first_publish_year?.toString() || '',
      imageLinks: book.cover_i
        ? {
            thumbnail: `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`,
          }
        : undefined,
    },
  }))
}