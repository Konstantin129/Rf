<?php
require_once 'config.php';
?>
<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="<?php echo $siteDescription; ?>">
  <title><?php echo $siteTitle; ?></title>
  <link rel="stylesheet" href="css/style.css">
</head>
<body>

  <?php echo $header; ?>

  <main>
    <!-- Первый экран (Hero) -->
    <section class="hero" id="hero">
      <div class="container hero-inner">
        <p class="eyebrow hero-eyebrow">Ежегодная встреча специалистов</p>
        <h1 class="hero-title">Идеи, которые меняют&nbsp;будущее</h1>
        <p class="hero-text">
          Обсуждаем технологии, делимся опытом и знакомимся с людьми,
          которые создают новые цифровые продукты.
        </p>
        <a href="#apply" class="btn btn-light hero-btn">Подать заявку</a>
      </div>
    </section>

    <!-- Секция «О мероприятии» -->
    <section class="section about" id="about">
      <div class="container">
        <p class="eyebrow">О мероприятии</p>
        <h2 class="section-title">Больше, чем конференция</h2>
        <p class="section-subtitle">
          Один день лекций, практических выступлений и знакомств.
          Для начинающих специалистов и тех, кто уже работает в&nbsp;IT.
        </p>

        <div class="cards">
          <article class="card">
            <span class="card-num">01</span>
            <h3 class="card-title">Полезные доклады</h3>
            <p class="card-text">Практические знания от специалистов из индустрии.</p>
          </article>
          <article class="card">
            <span class="card-num">02</span>
            <h3 class="card-title">Новые знакомства</h3>
            <p class="card-text">Возможность найти коллег, команду или наставника.</p>
          </article>
          <article class="card">
            <span class="card-num">03</span>
            <h3 class="card-title">Живое общение</h3>
            <p class="card-text">Обсуждаем идеи и задаём вопросы спикерам.</p>
          </article>
        </div>
      </div>
    </section>

    <!-- Секция «Программа дня» -->
    <section class="section program" id="program">
      <div class="container">
        <p class="eyebrow">Расписание</p>
        <h2 class="section-title">Программа дня</h2>

        <ul class="schedule">
          <li class="schedule-item">
            <time class="schedule-time" datetime="10:00">10:00</time>
            <div class="schedule-info">
              <h3 class="schedule-title">Регистрация участников</h3>
              <p class="schedule-text">Знакомство и приветственный кофе.</p>
            </div>
          </li>
          <li class="schedule-item">
            <time class="schedule-time" datetime="11:00">11:00</time>
            <div class="schedule-info">
              <h3 class="schedule-title">Технологии и люди</h3>
              <p class="schedule-text">Выступления приглашённых специалистов.</p>
            </div>
          </li>
          <li class="schedule-item">
            <time class="schedule-time" datetime="14:00">14:00</time>
            <div class="schedule-info">
              <h3 class="schedule-title">Практические сессии</h3>
              <p class="schedule-text">Разбираем реальные задачи и решения.</p>
            </div>
          </li>
        </ul>
      </div>
    </section>

    <!-- Секция «Заявка» -->
    <section class="section apply" id="apply">
      <div class="container apply-inner">
        <div class="apply-info">
          <p class="eyebrow">Участие</p>
          <h2 class="section-title">Оставить заявку</h2>
          <p class="section-subtitle">
            Заполните форму, чтобы сообщить организаторам о своём желании
            принять участие в конференции.
          </p>
        </div>

        <form class="form-card" id="apply-form" novalidate>
          <div class="field">
            <label class="field-label" for="name">Ваше имя</label>
            <input class="field-input" type="text" id="name" name="name"
                   placeholder="Например, Анна Иванова" autocomplete="name">
            <span class="field-error" id="name-error"></span>
          </div>

          <div class="field">
            <label class="field-label" for="email">Электронная почта</label>
            <input class="field-input" type="email" id="email" name="email"
                   placeholder="name@example.com" autocomplete="email">
            <span class="field-error" id="email-error"></span>
          </div>

          <div class="field">
            <label class="field-label" for="format">Формат участия</label>
            <select class="field-input" id="format" name="format">
              <option value="" selected disabled>Выберите формат</option>
              <option value="online">Онлайн</option>
              <option value="offline">Очно</option>
              <option value="speaker">Спикер</option>
            </select>
            <span class="field-error" id="format-error"></span>
          </div>

          <div class="field">
            <label class="field-label" for="comment">Комментарий</label>
            <textarea class="field-input field-textarea" id="comment" name="comment"
                      placeholder="Что вам интересно узнать?" rows="4"></textarea>
            <span class="field-error" id="comment-error"></span>
          </div>

          <button type="submit" class="btn btn-primary form-btn">Отправить заявку</button>

          <p class="form-note">Учебный пример: данные формы пока никуда не отправляются.</p>
        </form>
      </div>
    </section>
  </main>

  <?php echo $footer; ?>

  <!-- Модальное окно подтверждения отправки заявки (модуль 2) -->
  <div class="modal-overlay" id="confirm-modal" aria-hidden="true">
    <div class="modal" role="dialog" aria-modal="true" aria-labelledby="confirm-title">
      <div class="modal-head">
        <h3 class="modal-title" id="confirm-title">Подтвердите отправку заявки</h3>
        <button type="button" class="modal-close" id="modal-close-confirm" aria-label="Закрыть окно">×</button>
      </div>
      <p class="modal-text">Вы действительно хотите отправить заявку на участие в конференции?</p>
      <p class="modal-text modal-summary" id="confirm-summary"></p>
      <div class="modal-actions">
        <button type="button" class="btn btn-secondary" id="modal-cancel">Отмена</button>
        <button type="button" class="btn btn-danger" id="modal-confirm">Отправить</button>
      </div>
    </div>
  </div>

  <!-- Модальное окно успешной отправки -->
  <div class="modal-overlay" id="success-modal" aria-hidden="true">
    <div class="modal" role="dialog" aria-modal="true" aria-labelledby="success-title">
      <h3 class="modal-title" id="success-title">Заявка отправлена!</h3>
      <p class="modal-text">Спасибо! Мы свяжемся с вами по указанной почте после проверки заявки.</p>
      <div class="modal-actions modal-actions-center">
        <button type="button" class="btn btn-primary" id="modal-close">Закрыть</button>
      </div>
    </div>
  </div>

  <script src="js/script.js"></script>
</body>
</html>