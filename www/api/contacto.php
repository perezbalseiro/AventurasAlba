<?php
/* Formulario de contacto de «Las Aventuras de Alba».
   Envía el mensaje al creador con mail() de PHP. El correo no aparece en la web. */
const DESTINO   = 'jorge@perezbalseiro.com';
const REMITENTE = 'no-reply@perezbalseiro.com'; // debe ser del dominio del servidor para no acabar en spam
const ESPERA    = 60;                            // segundos mínimos entre mensajes de la misma IP

header('Content-Type: application/json; charset=utf-8');
header('X-Robots-Tag: noindex');

function responder($ok, $msg, $code = 200) {
  http_response_code($code);
  echo json_encode(['ok' => $ok, 'msg' => $msg], JSON_UNESCAPED_UNICODE);
  exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') responder(false, 'Método no permitido.', 405);

// Trampa para robots: un campo oculto que las personas no rellenan
if (!empty($_POST['web'])) responder(true, '¡Mensaje enviado! Gracias.');

$nombre  = trim((string)($_POST['nombre'] ?? ''));
$correo  = trim((string)($_POST['correo'] ?? ''));
$mensaje = trim((string)($_POST['mensaje'] ?? ''));

if ($nombre === '' || $mensaje === '') responder(false, 'Escribe tu nombre y el mensaje.', 400);
if (mb_strlen($nombre) > 80 || mb_strlen($mensaje) > 2000) responder(false, 'El mensaje es demasiado largo.', 400);
if ($correo !== '' && !filter_var($correo, FILTER_VALIDATE_EMAIL)) responder(false, 'El correo no parece válido.', 400);

// Límite sencillo por IP
$ip = $_SERVER['REMOTE_ADDR'] ?? 'x';
$marca = sys_get_temp_dir() . '/alba_contacto_' . md5($ip);
if (is_file($marca) && time() - filemtime($marca) < ESPERA) responder(false, 'Espera un minuto antes de enviar otro mensaje.', 429);
@touch($marca);

// Evita inyección de cabeceras
$nombre = str_replace(["\r", "\n"], ' ', $nombre);

$asunto = '=?UTF-8?B?' . base64_encode('Las Aventuras de Alba – mensaje de ' . $nombre) . '?=';
$cuerpo = "Nombre: $nombre\n"
        . 'Correo: ' . ($correo !== '' ? $correo : '(no indicado)') . "\n"
        . 'Fecha: ' . date('Y-m-d H:i') . "\n\n"
        . $mensaje . "\n";
$cabeceras = "From: Las Aventuras de Alba <" . REMITENTE . ">\r\n"
           . ($correo !== '' ? "Reply-To: $correo\r\n" : '')
           . "MIME-Version: 1.0\r\n"
           . "Content-Type: text/plain; charset=UTF-8\r\n";

if (@mail(DESTINO, $asunto, $cuerpo, $cabeceras)) responder(true, '¡Mensaje enviado! Gracias por escribir.');
responder(false, 'No se ha podido enviar ahora mismo. Inténtalo más tarde.', 500);
