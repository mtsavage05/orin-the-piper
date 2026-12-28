<?php
/**
 * Optional email notification handler for SiteGround (or any PHP host).
 *
 * To use this:
 *   1. Replace $toEmail and $fromEmail below with Orin's real email addresses
 *      (best: $fromEmail uses @orinthepiper.com so SiteGround delivers reliably).
 *   2. In js/config.js, set: notifications.mode = "php"
 */

header('Content-Type: application/json; charset=UTF-8');

$toEmail   = 'orin@orinthepiper.com';
$fromEmail = 'noreply@orinthepiper.com';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Method not allowed']);
    exit;
}

$raw = file_get_contents('php://input');
$data = json_decode($raw, true);

if (!is_array($data)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Invalid request payload']);
    exit;
}

// Honeypot check
if (!empty($data['website'])) {
    echo json_encode(['ok' => true]);
    exit;
}

function clean_line($value): string {
    $value = trim((string)($value ?? ''));
    return str_replace(["\r", "\n"], ' ', $value);
}

$type  = clean_line($data['type'] ?? 'contact');
$name  = clean_line($data['name'] ?? '');
$email = clean_line($data['email'] ?? '');
$phone = clean_line($data['phone'] ?? '');

if ($name === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'error' => 'Please provide a valid name and email address.']);
    exit;
}

if ($type === 'booking') {
    $eventType = clean_line($data['eventType'] ?? '');
    $package   = clean_line($data['package'] ?? '');
    $eventDate = clean_line($data['eventDate'] ?? '');
    $eventTime = clean_line($data['eventTime'] ?? '');
    $duration  = clean_line($data['duration'] ?? '');
    $location  = clean_line($data['location'] ?? '');
    $notes     = trim((string)($data['notes'] ?? ''));

    if ($eventType === '' || $eventDate === '' || $eventTime === '' || $location === '') {
        http_response_code(422);
        echo json_encode(['ok' => false, 'error' => 'Please complete all required booking fields.']);
        exit;
    }

    $subject = "New Booking Request: {$eventType} ({$eventDate})";
    $body = implode("\n", [
        "You have a new booking request on orinthepiper.com:",
        "",
        "Name:     {$name}",
        "Email:    {$email}",
        "Phone:    " . ($phone ?: 'Not provided'),
        "Event:    {$eventType}",
        "Package:  " . ($package ?: 'Not specified'),
        "Date:     {$eventDate}",
        "Time:     {$eventTime}",
        "Duration: " . ($duration ?: 'Not specified'),
        "Location: {$location}",
        "",
        "Notes / Song Requests:",
        $notes ?: 'None provided.',
    ]);
} else {
    $userSubject = clean_line($data['subject'] ?? 'Website Inquiry');
    $message     = trim((string)($data['message'] ?? ''));

    if ($message === '') {
        http_response_code(422);
        echo json_encode(['ok' => false, 'error' => 'Please enter a message.']);
        exit;
    }

    $subject = "New Message: {$userSubject}";
    $body = implode("\n", [
        "You have a new message on orinthepiper.com:",
        "",
        "Name:    {$name}",
        "Email:   {$email}",
        "Phone:   " . ($phone ?: 'Not provided'),
        "Subject: {$userSubject}",
        "",
        "Message:",
        $message,
    ]);
}

$headers = [
    "From: Orin the Piper Website <{$fromEmail}>",
    "Reply-To: {$name} <{$email}>",
    "Content-Type: text/plain; charset=UTF-8",
];

$sent = @mail($toEmail, $subject, $body, implode("\r\n", $headers));

if (!$sent) {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'Mail delivery failed on the server.']);
    exit;
}

echo json_encode(['ok' => true]);
