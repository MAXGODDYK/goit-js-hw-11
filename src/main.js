import iziToast from 'izitoast';
import 'izitoast/dist/css/iziToast.min.css';
import './css/styles.css';
import { getApiKey } from './js/api-key.js';
import { demoControl, getDemoImages } from './js/demo.js';
import { getImagesByQuery } from './js/pixabay-api.js';
import {
  createGallery,
  clearGallery,
  showLoader,
  hideLoader,
} from './js/render-functions.js';

const form = document.querySelector('.form');
const searchField = form.elements.namedItem('search-text');
const apiSettings = document.querySelector('.api-settings');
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
  if (!demoControl.checked && !getApiKey()) {
    apiSettings.open = true;
    apiSettings.querySelector('input').focus();
    iziToast.warning({
      message: 'Enter your Pixabay API key to search.',
      position: 'bottomRight',
      timeout: 3500,
    });
    return;
  }

  const current = ++requestId;
  clearGallery();
  showLoader();
  const response = demoControl.checked
    ? getDemoImages(query)
    : getImagesByQuery(query);
  response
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
          message: 'Search failed. Check your API key or try again.',
          position: 'bottomRight',
          timeout: 3500,
        });
      }
    })
    .finally(() => {
      if (current === requestId) hideLoader();
    });
});

demoControl.addEventListener('change', () => {
  requestId++;
  clearGallery();
  hideLoader();
});

// Keep native form navigation disabled until the submit handler is ready.
form.querySelector('button[type="submit"]').disabled = false;
