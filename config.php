<?php
$dbHost = 'localhost';
$dbUser = 'root';
$dbPass = '';
$dbName = 'konferencii_rf';

$connection = mysqli_connect($dbHost, $dbUser, $dbPass, $dbName);

if (!$connection) {
    die('Ошибка подключения к базе данных: ' . mysqli_connect_error());
}

mysqli_set_charset($connection, 'utf8mb4');

$header = <<<HTML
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

      <button class="burger" id="burger" type="button" aria-label="Открыть меню" aria-expanded="false">
        <span class="burger-line"></span>
        <span class="burger-line"></span>
        <span class="burger-line"></span>
      </button>
    </div>
  </header>
HTML;

$footer = <<<HTML
  <footer class="footer">
    <div class="container footer-inner">
      <a href="#hero" class="logo logo-footer">Конференции<span>.РФ</span></a>
      <p class="footer-copy">&copy; 2026 Конференции.РФ. Учебный проект</p>
    </div>
  </footer>
HTML;