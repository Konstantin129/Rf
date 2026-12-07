/* ============================================================
   Конференции.РФ — скрипт сайта (модуль 2)
   1) Мобильное меню (бургер)
   2) Валидация формы заявки с выводом ошибок
   3) Модальное окно подтверждения отправки заявки
   4) Модальное окно успешной отправки
   ============================================================ */

'use strict';

document.addEventListener('DOMContentLoaded', function () {

  /* ---------- 1. Мобильное меню (бургер) ---------- */
  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');

  function closeMenu() {
    if (burger && nav) {
      burger.classList.remove('is-open');
      nav.classList.remove('is-open');
      burger.setAttribute('aria-expanded', 'false');
      burger.setAttribute('aria-label', 'Открыть меню');
    }
  }

  burger.addEventListener('click', function () {
    var isOpen = nav.classList.toggle('is-open');
    burger.classList.toggle('is-open', isOpen);
    burger.setAttribute('aria-expanded', String(isOpen));
    burger.setAttribute('aria-label', isOpen ? 'Закрыть меню' : 'Открыть меню');
  });

  // Закрываем меню при клике по ссылке в нём
  nav.querySelectorAll('.nav-link').forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });

  // Закрываем меню по Escape и при клике вне меню
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeMenu();
  });

  document.addEventListener('click', function (e) {
    if (nav.classList.contains('is-open') && !nav.contains(e.target) && !burger.contains(e.target)) {
      closeMenu();
    }
  });

  /* ---------- 2. Валидация формы заявки ---------- */
  var form = document.getElementById('apply-form');
  var nameInput = document.getElementById('name');
  var emailInput = document.getElementById('email');
  var formatSelect = document.getElementById('format');
  var commentInput = document.getElementById('comment');

  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  // Функция показа/скрытия ошибки под полем
  function setError(input, errorEl, message) {
    if (!errorEl) return;
    if (message) {
      input.classList.add('invalid');
      errorEl.textContent = message;
    } else {
      input.classList.remove('invalid');
      errorEl.textContent = '';
    }
  }

  // Проверка одного поля: возвращает true, если поле корректно
  function validateField(input, errorEl, rules) {
    var value = input.value.trim();
    var message = '';

    if (rules.required && value === '') {
      message = 'Заполните это поле';
    } else if (value !== '' && rules.regex && !rules.regex.test(value)) {
      message = rules.message;
    }

    setError(input, errorEl, message);
    return message === '';
  }

  // Проверка всей формы: возвращает массив ошибок
  function validateForm() {
    var errors = [];

    if (!validateField(nameInput, nameErrorEl, { required: true })) {
      errors.push('Имя');
    }

    if (!validateField(emailInput, emailErrorEl, {
      required: true,
      regex: EMAIL_RE,
      message: 'Введите корректный e-mail, например name@example.com'
    })) {
      errors.push('E-mail');
    }

    if (!validateField(formatSelect, formatErrorEl, { required: true })) {
      errors.push('Формат участия');
    }

    // Комментарий — необязательное поле, но убираем красную подсветку
    setError(commentInput, commentErrorEl, '');

    return errors;
  }

  // Элементы вывода ошибок
  var nameErrorEl = document.getElementById('name-error');
  var emailErrorEl = document.getElementById('email-error');
  var formatErrorEl = document.getElementById('format-error');
  var commentErrorEl = document.getElementById('comment-error');

  // Убираем ошибку сразу при вводе в поле
  [nameInput, emailInput, formatSelect].forEach(function (input) {
    input.addEventListener('input', function () {
      input.classList.remove('invalid');
      var map = {
        'name': 'name-error',
        'email': 'email-error',
        'format': 'format-error'
      };
      var errorEl = document.getElementById(map[input.id]);
      if (errorEl) errorEl.textContent = '';
    });
  });

  /* ---------- 3. Модальные окна ---------- */
  var confirmModal = document.getElementById('confirm-modal');
  var successModal = document.getElementById('success-modal');
  var modalCancel = document.getElementById('modal-cancel');
  var modalConfirm = document.getElementById('modal-confirm');
  var modalClose = document.getElementById('modal-close');

  function openModal(modal) {
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal(modal) {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  // Возвращает строку с данными заявки для окна подтверждения
  function formSummary() {
    var formatText = '';
    var selected = formatSelect.options[formatSelect.selectedIndex];
    if (selected) {
      formatText = selected.text;
    }
    return 'Имя: ' + nameInput.value.trim() +
      ', e-mail: ' + emailInput.value.trim() +
      ', формат: ' + formatText;
  }

  // Отправка формы: сначала валидация, затем окно подтверждения
  function handleSubmit(event) {
    if (event && event.preventDefault) {
      event.preventDefault();
    }

    var errors = validateForm();

    if (errors.length > 0) {
      return;
    }

    document.getElementById('confirm-summary').textContent = formSummary();
    openModal(confirmModal);
    modalCancel.focus();
  }

  form.addEventListener('submit', handleSubmit);

  // Дублируем логику по клику на кнопке «Отправить заявку»:
  // окно подтверждения открывается и по клику, и по Enter.
  var submitBtn = form.querySelector('button[type="submit"]');
  if (submitBtn) {
    submitBtn.addEventListener('click', handleSubmit);
  }

  // «Отмена» — закрываем окно подтверждения
  modalCancel.addEventListener('click', function () {
    closeModal(confirmModal);
  });

  // Крестик — тоже закрываем окно подтверждения
  var modalCloseConfirm = document.getElementById('modal-close-confirm');
  if (modalCloseConfirm) {
    modalCloseConfirm.addEventListener('click', function () {
      closeModal(confirmModal);
    });
  }

  // «Отправить» — закрываем подтверждение и показываем успех
  modalConfirm.addEventListener('click', function () {
    closeModal(confirmModal);
    openModal(successModal);
    modalClose.focus();
  });

  // «Закрыть» в окне успеха — закрываем и сбрасываем форму
  modalClose.addEventListener('click', function () {
    closeModal(successModal);
    form.reset();
  });

  // Закрытие модалок: Escape или клик по тёмной подложке
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeModal(confirmModal);
      closeModal(successModal);
    }
  });

  [confirmModal, successModal].forEach(function (modal) {
    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeModal(modal);
    });
  });

});