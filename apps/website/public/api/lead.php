<?php
/**
 * Saqi.ai lead endpoint for Namecheap shared hosting (PHP + mail()).
 * Receives the demo / sales form as application/x-www-form-urlencoded and
 * emails it to the sales inbox. Returns JSON.
 */

// ── Configure ─────────────────────────────────────────────────────────────
$TO_EMAIL   = 'sales@saqi.ai';          // where leads are delivered
$FROM_EMAIL = 'no-reply@saqi.ai';       // must be an address on this domain
$ALLOWED_ORIGINS = ['https://saqi.ai', 'https://www.saqi.ai'];
// ──────────────────────────────────────────────────────────────────────────

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin && !in_array($origin, $ALLOWED_ORIGINS, true)) {
    http_response_code(403);
    echo json_encode(['ok' => false, 'error' => 'origin']);
    exit;
}
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'method']);
    exit;
}

function field(string $k, int $max = 500): string {
    $v = isset($_POST[$k]) ? trim((string) $_POST[$k]) : '';
    $v = str_replace(["\r", "\n"], ' ', $v); // no header injection
    return mb_substr($v, 0, $max);
}

// Honeypot: bots fill it, people never see it. Pretend success.
if (field('bot-field') !== '') {
    echo json_encode(['ok' => true]);
    exit;
}

$name    = field('name', 120);
$email   = field('email', 160);
$company = field('company', 160);
$industry = field('industry', 120);

if (mb_strlen($name) < 2 || !filter_var($email, FILTER_VALIDATE_EMAIL) || mb_strlen($company) < 2 || $industry === '') {
    http_response_code(422);
    echo json_encode(['ok' => false, 'error' => 'validation']);
    exit;
}

$intent = field('intent', 20) === 'sales' ? 'Sales enquiry' : 'Demo request';
$lines = [
    'Type'         => $intent,
    'Name'         => $name,
    'Work email'   => $email,
    'Company'      => $company,
    'Job title'    => field('role', 120),
    'Industry'     => $industry,
    'Company size' => field('companySize', 40),
    'Interests'    => field('interests', 400),
    'Phone'        => field('phone', 40),
    'Message'      => isset($_POST['message']) ? mb_substr(trim((string) $_POST['message']), 0, 4000) : '',
    'Submitted'    => gmdate('Y-m-d H:i:s') . ' UTC',
    'Page'         => field('page', 300),
];
$body = '';
foreach ($lines as $k => $v) {
    if ($v !== '') $body .= str_pad($k . ':', 14) . ' ' . $v . "\n";
}

$subject = "=?UTF-8?B?" . base64_encode("[Saqi.ai] $intent — $company") . "?=";
$headers = implode("\r\n", [
    "From: Saqi.ai Website <$FROM_EMAIL>",
    "Reply-To: $email",
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
]);

$sent = @mail($TO_EMAIL, $subject, $body, $headers, "-f$FROM_EMAIL");
if (!$sent) {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'mail']);
    exit;
}
echo json_encode(['ok' => true]);
