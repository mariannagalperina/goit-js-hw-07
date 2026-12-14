const nameInput = document.querySelector('#name-input');
const nameOutput = document.querySelector('#name-output');

nameInput.addEventListener('input', () => {
  nameOutput.textContent = nameInput.value;
  // console.log(nameInput.value);
  const value = nameInput.value.trim();
  if (value === '') {
    nameOutput.textContent = 'Anonymous';
  } else {
    nameOutput.textContent = value;
  }
});
