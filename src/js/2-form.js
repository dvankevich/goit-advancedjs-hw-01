'use strict';

let formData = JSON.parse('{"email":"","message":""}');

const form = document.querySelector('.feedback-form');
const email = form.elements.email;
const message = form.elements.message;
const localStorageKey = 'feedback-form-state';

if (Object.is(localStorage.getItem(localStorageKey), null)) {
  formData = JSON.parse('{"email":"","message":""}');
} else {
  formData = JSON.parse(localStorage.getItem(localStorageKey));
}

email.value = formData.email;
message.value = formData.message;

form.addEventListener('input', evt => {
  switch (evt.target.attributes.name.value) {
    case 'email':
      formData.email = evt.target.value.trim();
      break;
    case 'message':
      formData.message = evt.target.value.trim();
      break;
  }
  localStorage.setItem(localStorageKey, JSON.stringify(formData));
});

form.addEventListener('submit', evt => {
  evt.preventDefault();
  if (
    evt.target.elements.message.value === '' ||
    evt.target.elements.email.value === ''
  ) {
    alert('Fill please all fields');
  } else {
    console.log(formData);
    localStorage.removeItem(localStorageKey);
    form.reset();
    formData = JSON.parse('{"email":"","message":""}');
  }
});
