<?php
/* ============================================================
   config.php — общие настройки сайта «Конференции.РФ»
   Шапка и подвал вынесены в переменные $header и $footer,
   подключаются в другие PHP-файлы через require_once.
   ============================================================ */

// ---------- Шапка сайта (переменная $header) ----------
$header = <<<HTML
<!-- Шапка сайта -->
  <header class="header">
    <div class="container header-inner">
      <a href="#hero" class="logo">Конференции<span>.РФ</span></a>

      <nav class="nav" id="nav" aria-label="Основная навигация">
        <ul class="nav-list">
          <li><a href="#about" class="nav-link">О конференции</a></li>
          <li><a href="#program" class="nav-link">Программа</a></li>
          <li><a href="#apply" class="nav-link">Заявка</a></li>
        </ul>
      </nav>

      <!-- Кнопка бургер-меню (для мобильных) -->
      <button class="burger" id="burger" type="button" aria-label="Открыть меню" aria-expanded="false">
        <span class="burger-line"></span>
        <span class="burger-line"></span>
        <span class="burger-line"></span>
      </button>
    </div>
  </header>
HTML;

// ---------- Подвал сайта (переменная $footer) ----------
$footer = <<<HTML
<!-- Футер -->
  <footer class="footer">
    <div class="container footer-inner">
      <a href="#hero" class="logo logo-footer">Конференции<span>.РФ</span></a>
      <p class="footer-copy">&copy; 2026 Конференции.РФ. Учебный проект</p>
    </div>
  </footer>
HTML;