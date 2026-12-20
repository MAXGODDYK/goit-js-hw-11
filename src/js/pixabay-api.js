import axios from 'axios';
import { getApiKey } from './api-key.js';
import { withSearchCache } from './cache.js';

export function getImagesByQuery(query) {
  return withSearchCache([query, 1, 20], () =>
    axios
      .get('https://pixabay.com/api/', {
        timeout: 15000,
        params: {
          key: getApiKey(),
          q: query,
          image_type: 'photo',
          orientation: 'horizontal',
          safesearch: true,
        },
      })
      .then(({ data }) => data)
  );
}
