import axios from 'axios';
import { withSearchCache } from './cache.js';

export function getImagesByQuery(query) {
  return withSearchCache([query, 1, 20], () =>
    axios
      .get('https://pixabay.com/api/', {
        timeout: 15000,
        params: {
          key: import.meta.env.VITE_PIXABAY_API_KEY,
          q: query,
          image_type: 'photo',
          orientation: 'horizontal',
          safesearch: true,
        },
      })
      .then(({ data }) => data)
  );
}
