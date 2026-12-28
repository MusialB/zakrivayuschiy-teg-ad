const saveButton = document.querySelector('.save-button');
const saveDialog = document.querySelector('#save-dialog');

// Chrome treats separate file:// SVGs as different origins.
// The same icon is available inline for local review and externally when hosted.
if (location.protocol === 'http:' || location.protocol === 'https:') {
  document.querySelectorAll('use[data-external-href]').forEach((icon) => {
    icon.setAttribute('href', icon.dataset.externalHref);
  });
}

saveButton.addEventListener('click', () => {
  saveDialog.showModal();
});
