<?php
/* Ranking de las aventuras de Alba (PHP 8.x).
   GET  ranking.php?aventura=bosque-estrellas[&yo=<id>]  -> top 5 (y tu puesto si das tu id)
   GET  ranking.php?nombre=<nombre>                      -> {ok: true/false} si el nombre es válido
   POST ranking.php  {aventura, id, nombre, estrellas}    -> guarda o mejora tu récord
   Cada aventura tiene su propio ranking (columna `aventura`).
   Cada récord va ligado a un id aleatorio guardado en el dispositivo. Si el jugador
   borra su progreso, el juego crea un id nuevo y el récord antiguo se queda para el recuerdo. */
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex');

// Aventuras con ranking y su máximo de estrellas
const AVENTURAS = ['bosque-estrellas' => 72, 'salva-navidad' => 72, 'escuela-numeros' => 72, 'olimpiadas-palabras' => 72,
  'falles-magiques' => 72, 'tesoro-mar' => 72, 'mapa-perdido' => 72, 'siete-vidas-simba' => 72];
const TOP = 5;
const MAX_NOMBRE = 12;

function responder(array $datos, int $code = 200): never {
  http_response_code($code);
  echo json_encode($datos, JSON_UNESCAPED_UNICODE);
  exit;
}

function conectar(): PDO {
  $c = require __DIR__ . '/db-config.php';
  $dsn = sprintf('mysql:host=%s;port=%d;dbname=%s;charset=utf8mb4', $c['host'], (int)($c['port'] ?: 3306), $c['name']);
  $db = new PDO($dsn, $c['user'], $c['pass'], [
    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    PDO::ATTR_EMULATE_PREPARES => false,
    PDO::ATTR_TIMEOUT => 8,
  ]);
  $db->exec("CREATE TABLE IF NOT EXISTS ranking (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    aventura VARCHAR(40) NOT NULL,
    jugador CHAR(32) NOT NULL,
    nombre VARCHAR(40) NOT NULL,
    estrellas SMALLINT UNSIGNED NOT NULL DEFAULT 0,
    creado DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    actualizado DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY aventura_jugador (aventura, jugador),
    KEY aventura_estrellas (aventura, estrellas)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci");
  return $db;
}

// Palabras no permitidas (castellano y valenciano), comparadas sin tildes
const PROHIBIDAS = ['puta', 'puto', 'mierda', 'joder', 'cabron', 'cabrona', 'gilipolla', 'polla', 'coño', 'cono', 'idiota',
  'imbecil', 'subnormal', 'maricon', 'zorra', 'culo', 'caca', 'pedo', 'pis', 'tonto', 'tonta', 'estupido', 'estupida',
  'merda', 'fotre', 'collons', 'cagar', 'caga', 'deputa', 'hijoputa', 'cul', 'sexo', 'sex', 'fuck', 'shit', 'bitch', 'nazi', 'hitler', 'mamon', 'pene', 'teta'];

function sinTildes(string $t): string {
  return strtr(mb_strtolower($t), ['á' => 'a', 'é' => 'e', 'í' => 'i', 'ó' => 'o', 'ú' => 'u', 'ü' => 'u', 'à' => 'a', 'è' => 'e', 'ò' => 'o', 'ï' => 'i', '0' => 'o', '1' => 'i', '3' => 'e', '4' => 'a', '5' => 's']);
}

function nombreValido(string $n): ?string {
  $n = trim(preg_replace('/\s+/u', ' ', $n) ?? '');
  if ($n === '' || mb_strlen($n) > MAX_NOMBRE) return null;
  if (!preg_match("/^[\\p{L}][\\p{L} '·.-]*$/u", $n)) return null;
  $plano = sinTildes($n);
  $junto = preg_replace('/[^a-zñç]/u', '', $plano) ?? '';
  foreach (PROHIBIDAS as $p) {
    if (preg_match('/\b' . preg_quote($p, '/') . '\b/u', $plano) || (mb_strlen($p) >= 5 && str_contains($junto, $p))) return null;
  }
  return $n;
}

try {
  // Comprobar un nombre (lo usa el catálogo al pedir el nombre del jugador): ranking.php?nombre=...
  if ($_SERVER['REQUEST_METHOD'] === 'GET' && isset($_GET['nombre'])) {
    responder(['ok' => nombreValido((string)$_GET['nombre']) !== null]);
  }
  if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $av = (string)($_GET['aventura'] ?? '');
    if (!isset(AVENTURAS[$av])) responder(['ok' => false, 'error' => 'aventura'], 400);
    $db = conectar();
    $st = $db->prepare('SELECT jugador, nombre, estrellas FROM ranking WHERE aventura = ? ORDER BY estrellas DESC, actualizado ASC, id ASC LIMIT ' . TOP);
    $st->execute([$av]);
    $yo = (string)($_GET['yo'] ?? '');
    $top = [];
    $i = 0;
    foreach ($st as $r) {
      $top[] = ['puesto' => ++$i, 'nombre' => $r['nombre'], 'estrellas' => (int)$r['estrellas'], 'yo' => $yo !== '' && hash_equals($r['jugador'], $yo)];
    }
    $mio = null;
    if (preg_match('/^[a-f0-9]{32}$/', $yo)) {
      $st = $db->prepare('SELECT id, nombre, estrellas, actualizado FROM ranking WHERE aventura = ? AND jugador = ?');
      $st->execute([$av, $yo]);
      if ($r = $st->fetch()) {
        $st = $db->prepare('SELECT COUNT(*) FROM ranking WHERE aventura = ? AND (estrellas > ? OR (estrellas = ? AND (actualizado < ? OR (actualizado = ? AND id < ?))))');
        $st->execute([$av, $r['estrellas'], $r['estrellas'], $r['actualizado'], $r['actualizado'], $r['id']]);
        $mio = ['puesto' => (int)$st->fetchColumn() + 1, 'nombre' => $r['nombre'], 'estrellas' => (int)$r['estrellas']];
      }
    }
    $total = $db->prepare('SELECT COUNT(*) FROM ranking WHERE aventura = ?');
    $total->execute([$av]);
    responder(['ok' => true, 'top' => $top, 'yo' => $mio, 'jugadores' => (int)$total->fetchColumn()]);
  }

  if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $d = json_decode((string)file_get_contents('php://input'), true);
    if (!is_array($d)) responder(['ok' => false, 'error' => 'datos'], 400);
    $av = (string)($d['aventura'] ?? '');
    $id = (string)($d['id'] ?? '');
    $estrellas = filter_var($d['estrellas'] ?? null, FILTER_VALIDATE_INT);
    if (!isset(AVENTURAS[$av]) || !preg_match('/^[a-f0-9]{32}$/', $id)) responder(['ok' => false, 'error' => 'datos'], 400);
    if ($estrellas === false || $estrellas < 0 || $estrellas > AVENTURAS[$av]) responder(['ok' => false, 'error' => 'estrellas'], 400);
    $nombre = nombreValido((string)($d['nombre'] ?? ''));
    if ($nombre === null) responder(['ok' => false, 'error' => 'nombre'], 400);
    $db = conectar();
    // Solo mejora: si ya tenía más estrellas, se queda el récord
    $st = $db->prepare('INSERT INTO ranking (aventura, jugador, nombre, estrellas) VALUES (?, ?, ?, ?)
      ON DUPLICATE KEY UPDATE nombre = VALUES(nombre),
        actualizado = IF(VALUES(estrellas) > estrellas, CURRENT_TIMESTAMP, actualizado),
        estrellas = GREATEST(estrellas, VALUES(estrellas))');
    $st->execute([$av, $id, $nombre, $estrellas]);
    responder(['ok' => true]);
  }

  responder(['ok' => false, 'error' => 'metodo'], 405);
} catch (Throwable $e) {
  responder(['ok' => false, 'error' => 'servidor'], 500);
}
