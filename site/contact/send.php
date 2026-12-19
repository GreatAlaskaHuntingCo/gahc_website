<?php
// Contact form handler for greatalaskahuntingcompany.com.
// Emails each message to the address below, straight from InMotion's own mail
// server. No outside service. Spam checks: a hidden field people never see,
// a minimum time on the page, and a limit per visitor per hour.

$TO        = 'info@greatalaskahuntingcompany.com';
$FROM      = 'website@greatalaskahuntingcompany.com';
$FROM_NAME = 'Great Alaska Hunting Company website';
$MAX_PER_HOUR = 5;
$MIN_SECONDS  = 3;

$wantsJson = isset($_SERVER['HTTP_ACCEPT']) && strpos($_SERVER['HTTP_ACCEPT'], 'application/json') !== false;

function finish($ok, $message) {
    global $wantsJson;
    if ($wantsJson) {
        header('Content-Type: application/json; charset=utf-8');
        http_response_code($ok ? 200 : 400);
        echo json_encode(array('ok' => $ok, 'message' => $message));
    } else {
        header('Location: ./?' . ($ok ? 'sent=1' : 'error=1') . '#contact-form');
    }
    exit;
}

function clean_line($s, $max) {
    $s = trim(preg_replace('/[\r\n\t]+/', ' ', (string) $s));
    return function_exists('mb_substr') ? mb_substr($s, 0, $max) : substr($s, 0, $max);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Location: ./');
    exit;
}

$generic = 'Sorry, that didn\'t send. Please email info@greatalaskahuntingcompany.com instead.';

// 1. Hidden field: people never see it, so anything in it is a bot.
//    Pretend it worked so the bot moves on.
if (!empty($_POST['website'])) {
    finish(true, 'Thanks! Your message is on its way.');
}

// 2. Time on the page: the page stamps the time it loaded.
$started = isset($_POST['t']) ? (int) $_POST['t'] : 0;
$elapsed = time() - (int) floor($started / 1000);
if ($started <= 0 || $elapsed < $MIN_SECONDS || $elapsed > 86400) {
    finish(false, $generic);
}

// 3. Limit per visitor per hour (stored as a hashed address, never the address itself).
$ip = isset($_SERVER['REMOTE_ADDR']) ? $_SERVER['REMOTE_ADDR'] : 'unknown';
$limitFile = rtrim(sys_get_temp_dir(), '/') . '/gahc-contact-' . hash('sha256', $ip . __FILE__);
$now = time();
$hits = array();
if (is_readable($limitFile)) {
    foreach (explode(',', (string) @file_get_contents($limitFile)) as $h) {
        if ((int) $h > $now - 3600) { $hits[] = (int) $h; }
    }
}
if (count($hits) >= $MAX_PER_HOUR) {
    finish(false, 'Too many messages from here in the last hour. Please try again later or email info@greatalaskahuntingcompany.com.');
}

// 4. Check the fields.
$name    = clean_line(isset($_POST['name']) ? $_POST['name'] : '', 100);
$email   = clean_line(isset($_POST['email']) ? $_POST['email'] : '', 200);
$subject = clean_line(isset($_POST['subject']) ? $_POST['subject'] : '', 150);
$message = trim((string) (isset($_POST['message']) ? $_POST['message'] : ''));
if (strlen($message) > 5000) { $message = substr($message, 0, 5000); }

if ($name === '' || $subject === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    finish(false, 'Please fill in your name, a valid email and a subject.');
}

// 5. Send it.
$hits[] = $now;
@file_put_contents($limitFile, implode(',', $hits), LOCK_EX);

$encode = function ($s) {
    return function_exists('mb_encode_mimeheader') ? mb_encode_mimeheader($s, 'UTF-8', 'Q') : $s;
};

$body  = "New message from the website contact form\n\n";
$body .= "Name:    $name\n";
$body .= "Email:   $email\n";
$body .= "Subject: $subject\n\n";
$body .= ($message !== '' ? $message : '(no message)') . "\n\n";
$body .= "--\nSent from " . (isset($_SERVER['HTTP_HOST']) ? $_SERVER['HTTP_HOST'] : 'the website') . " on " . gmdate('Y-m-d H:i') . " UTC. Reply to this email to answer $name.\n";

$headers  = 'From: ' . $encode($FROM_NAME) . " <$FROM>\r\n";
$headers .= 'Reply-To: ' . $encode($name) . " <$email>\r\n";
$headers .= "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";
$headers .= "Content-Transfer-Encoding: 8bit\r\n";

$sent = @mail($TO, $encode('Website contact: ' . $subject), $body, $headers, '-f' . $FROM);

if ($sent) {
    finish(true, 'Thanks! Your message is on its way. We\'ll get back to you soon.');
}
finish(false, $generic);
