'use strict';
document.addEventListener('DOMContentLoaded', function () {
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
  nav.querySelectorAll('.nav-link').forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeMenu();
  });
  document.addEventListener('click', function (e) {
    if (nav.classList.contains('is-open') && !nav.contains(e.target) && !burger.contains(e.target)) {
      closeMenu();
    }
  });
  var form = document.getElementById('apply-form');
  var nameInput = document.getElementById('name');
  var emailInput = document.getElementById('email');
  var formatSelect = document.getElementById('format');
  var commentInput = document.getElementById('comment');
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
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
    setError(commentInput, commentErrorEl, '');
    return errors;
  }
  var nameErrorEl = document.getElementById('name-error');
  var emailErrorEl = document.getElementById('email-error');
  var formatErrorEl = document.getElementById('format-error');
  var commentErrorEl = document.getElementById('comment-error');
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
  var submitBtn = form.querySelector('button[type="submit"]');
  if (submitBtn) {
    submitBtn.addEventListener('click', handleSubmit);
  }
  modalCancel.addEventListener('click', function () {
    closeModal(confirmModal);
  });
  var modalCloseConfirm = document.getElementById('modal-close-confirm');
  if (modalCloseConfirm) {
    modalCloseConfirm.addEventListener('click', function () {
      closeModal(confirmModal);
    });
  }
  modalConfirm.addEventListener('click', function () {
    closeModal(confirmModal);
    openModal(successModal);
    modalClose.focus();
  });
  modalClose.addEventListener('click', function () {
    closeModal(successModal);
    form.reset();
  });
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