import iziToast from 'izitoast';
import 'izitoast/dist/css/iziToast.min.css';
import './css/styles.css';
import { getImagesByQuery } from './js/pixabay-api.js';
import {
  createGallery,
  clearGallery,
  showLoader,
  hideLoader,
} from './js/render-functions.js';

const form = document.querySelector('.form');
const searchField = form.elements.namedItem('search-text');
let requestId = 0;

form.addEventListener('submit', event => {
  event.preventDefault();
  const query = searchField.value.trim();
  if (!query) {
    iziToast.warning({
      message: 'Please enter a search term.',
      position: 'bottomRight',
      timeout: 3500,
    });
    return;
  }

  const current = ++requestId;
  clearGallery();
  showLoader();
  getImagesByQuery(query)
    .then(({ hits }) => {
      if (current !== requestId) return;
      if (!hits.length) {
        iziToast.error({
          message:
            'Sorry, there are no images matching your search query. Please try again!',
          position: 'bottomRight',
          timeout: 3500,
        });
        return;
      }
      createGallery(hits);
    })
    .catch(() => {
      if (current === requestId) {
        iziToast.error({
          message: 'Search failed. Please try again.',
          position: 'bottomRight',
          timeout: 3500,
        });
      }
    })
    .finally(() => {
      if (current === requestId) hideLoader();
    });
});

// Keep native form navigation disabled until the submit handler is ready.
form.querySelector('button[type="submit"]').disabled = false;
