<?php
/* ============================================================
   config.php — общие настройки сайта «Конференции.РФ»
   Здесь хранятся переменные, которые подключаются в другие
   PHP-файлы через require_once.
   ============================================================ */

// ---------- Параметры подключения к базе данных ----------
$dbHost     = 'localhost';
$dbUser     = 'root';
$dbPassword = '';
$dbName     = 'konferencii_rf';

// ---------- Подключение к базе данных (MySQL через mysqli) ----------
$connection = mysqli_connect($dbHost, $dbUser, $dbPassword, $dbName);

if (!$connection) {
    error_log('Ошибка подключения к БД: ' . mysqli_connect_error());
    die('Ошибка подключения к базе данных. Попробуйте позже.');
}

mysqli_set_charset($connection, 'utf8mb4');

// ---------- Основные переменные сайта ----------
$siteName        = 'Конференции<span>.РФ</span>';
$siteTitle       = 'Конференции.РФ — Идеи, которые меняют будущее';
$siteDescription = 'Конференции.РФ — ежегодная встреча IT-специалистов. Лекции, практические выступления, знакомства. Оставьте заявку на участие.';
$currentYear     = date('Y');

// ---------- Шапка сайта (переменная $header) ----------
$header = <<<HTML
<!-- Шапка сайта -->
  <header class="header">
    <div class="container header-inner">
      <a href="#hero" class="logo">{$siteName}</a>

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
      <a href="#hero" class="logo logo-footer">{$siteName}</a>
      <p class="footer-copy">&copy; {$currentYear} Конференции.РФ. Учебный проект</p>
    </div>
  </footer>
HTML;