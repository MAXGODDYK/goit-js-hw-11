import axios from 'axios';
import { withSearchCache } from './cache.js';

export function getImagesByQuery(query) {
  return withSearchCache([query, 1, 20], () =>
    axios
      .get('https://pixabay.com/api/', {
        timeout: 15000,
        params: {
          key: '59407143-004e752bc7bf7891f239ef87c',
          q: query,
          image_type: 'photo',
          orientation: 'horizontal',
          safesearch: true,
        },
      })
      .then(({ data }) => data)
  );
}
