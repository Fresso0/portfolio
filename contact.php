<?php
/**
 * contact.php — endpoint du formulaire de contact
 * Reçoit les champs en POST, valide, envoie le mail à Fresnel, répond en JSON.
 */
header('Content-Type: application/json; charset=utf-8');

$TO = 'dossoufres@gmail.com';

function fail($msg){ echo json_encode(['ok'=>false,'error'=>$msg]); exit; }

if ($_SERVER['REQUEST_METHOD'] !== 'POST') fail('method');

// Honeypot anti-bot : champ caché qui doit rester vide
if (!empty($_POST['website'] ?? '')) { echo json_encode(['ok'=>true]); exit; }

$name    = trim(strip_tags($_POST['name'] ?? ''));
$email   = trim($_POST['email'] ?? '');
$subject = trim(strip_tags($_POST['subject'] ?? 'Contact'));
$message = trim(strip_tags($_POST['message'] ?? ''));

// --- Validations serveur (mêmes règles que côté client) ---
if ($name === '' || mb_strlen($name) > 100) fail('name');

// Email complet exigé : partie locale + domaine + TLD (>= 2 lettres)
if (!preg_match('/^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/', $email)
    || !filter_var($email, FILTER_VALIDATE_EMAIL)) fail('email');

// Message : 7 mots minimum
$words = preg_split('/\s+/u', $message, -1, PREG_SPLIT_NO_EMPTY);
if (count($words) < 7) fail('words');
if (mb_strlen($message) > 5000) fail('long');

// --- Construction du mail ---
$mailSubject = '=?UTF-8?B?' . base64_encode('[Portfolio] ' . $subject . ' — ' . $name) . '?=';
$body  = "Nouveau message depuis le portfolio\n";
$body .= "----------------------------------------\n";
$body .= "Nom     : $name\n";
$body .= "Email   : $email\n";
$body .= "Sujet   : $subject\n";
$body .= "Date    : " . date('d/m/Y H:i') . "\n";
$body .= "----------------------------------------\n\n";
$body .= $message . "\n";

// From : une adresse de TON domaine (sinon Gmail rejette souvent).
// Adapte "no-reply@fresnel.host" au domaine réel de ton hébergement.
$headers  = "From: Portfolio Fresnel <no-reply@fresnel.host>\r\n";
$headers .= "Reply-To: $name <$email>\r\n";
$headers .= "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";
$headers .= "X-Mailer: PHP/" . phpversion();

$ok = mail($TO, $mailSubject, $body, $headers);

echo json_encode(['ok' => (bool)$ok, 'error' => $ok ? null : 'send']);
