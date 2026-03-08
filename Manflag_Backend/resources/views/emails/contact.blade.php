<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>New Contact Message — ManFlag Gym</title>
    <style>
        body { font-family: Arial, sans-serif; background: #f4f4f4; margin: 0; padding: 0; }
        .wrapper { max-width: 600px; margin: 40px auto; background: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
        .header { background: #dc2626; padding: 30px 40px; }
        .header h1 { color: #ffffff; margin: 0; font-size: 22px; letter-spacing: 1px; }
        .header p  { color: rgba(255,255,255,0.8); margin: 6px 0 0; font-size: 13px; }
        .body { padding: 36px 40px; }
        .field { margin-bottom: 24px; }
        .label { font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: #9ca3af; margin-bottom: 4px; }
        .value { font-size: 16px; color: #111827; font-weight: 500; }
        .message-box { background: #f9fafb; border-left: 4px solid #dc2626; padding: 16px 20px; border-radius: 4px; color: #374151; line-height: 1.6; }
        .footer { background: #f9fafb; padding: 20px 40px; text-align: center; font-size: 12px; color: #9ca3af; border-top: 1px solid #e5e7eb; }
    </style>
</head>
<body>
<div class="wrapper">
    <div class="header">
        <h1>💪 New Contact Message</h1>
        <p>ManFlag Gym — {{ now()->format('d M Y, h:i A') }}</p>
    </div>
    <div class="body">
        <div class="field">
            <div class="label">Full Name</div>
            <div class="value">{{ $contact->name }}</div>
        </div>
        <div class="field">
            <div class="label">Email Address</div>
            <div class="value">{{ $contact->email }}</div>
        </div>
        <div class="field">
            <div class="label">Fitness Goal</div>
            <div class="value">{{ $contact->fitness_goal }}</div>
        </div>
        <div class="field">
            <div class="label">Message</div>
            <div class="message-box">{{ $contact->message }}</div>
        </div>
    </div>
    <div class="footer">
        This email was generated automatically by the ManFlag Gym website.
    </div>
</div>
</body>
</html>
