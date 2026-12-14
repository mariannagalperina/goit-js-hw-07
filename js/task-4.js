const form = document.querySelector('.login-form');

form.addEventListener('submit', event => {
  event.preventDefault();

  const formData = new FormData(form);
  // const formData = new FormData(event.currentTarget);
  // currentTarget — стандартное свойство объекта события event
  // можно использовать внутри обработчика submit, если он установлен на форме
  // formData.get('название поля');
  // <input type="email" name="email" />
  //   <input type="password" name="password" />;
  const email = formData.get('email').trim();
  const password = formData.get('password').trim();

  if (email === '' || password === '') {
    alert('All form fields must be filled in');
    return;
  }

  console.log({ email: email, password: password });
  form.reset();
});

// форма.reset();
// form — наша переменная со ссылкой на форму
// reset() — стандартный метод сброса полей формы к исходным значениям

// console.log({ ключ: значение, ключ: значение });

// строка.trim(); - убираем пробелы

//  if (условие1 || условие2) {    //   (email === '' || password === '')
//   alert('Сообщение');
//   return;
// }
//
// - if — если.
// - || — или (хотя бы одно условие выполняется).
// - alert() — выводит предупреждение.
// - return — прекращает выполнение функции.
