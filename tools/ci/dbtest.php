<?php
// Prueba temporal de conexión a la base de datos (la sube y la borra el CI).
// No muestra credenciales: solo OK/ERROR y códigos.
header('Content-Type: text/plain; charset=utf-8');
header('Cache-Control: no-store');
$c = @include __DIR__ . '/db-config.php';
if (!is_array($c)) { echo "ERROR: falta db-config.php\n"; exit; }
foreach (['host','port','name','user','pass'] as $k) echo "$k: " . (($c[$k] ?? '') !== '' ? 'definido' : 'VACÍO') . "\n";
try {
  $dsn = "mysql:host={$c['host']};port=" . ($c['port'] ?: 3306) . ";dbname={$c['name']};charset=utf8mb4";
  $db = new PDO($dsn, $c['user'], $c['pass'], [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_TIMEOUT => 8]);
  echo "CONEXION: OK (MySQL " . $db->query('SELECT VERSION()')->fetchColumn() . ")\n";
  $db->exec('CREATE TABLE IF NOT EXISTS _prueba_ci (id INT PRIMARY KEY)');
  $db->exec('INSERT INTO _prueba_ci (id) VALUES (1) ON DUPLICATE KEY UPDATE id = 1');
  echo "ESCRIBIR: OK (" . $db->query('SELECT COUNT(*) FROM _prueba_ci')->fetchColumn() . " fila)\n";
  $db->exec('DROP TABLE _prueba_ci');
  echo "BORRAR TABLA: OK\n";
} catch (Throwable $e) {
  $code = $e instanceof PDOException ? ($e->errorInfo[1] ?? $e->getCode()) : get_class($e);
  echo "ERROR: código " . $code . "\n";
}
