<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>New Call Booking — ManFlag Gym</title>
    <style>
        body { font-family: Arial, sans-serif; background: #f4f4f4; margin: 0; padding: 0; }
        .wrapper { max-width: 600px; margin: 40px auto; background: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
        .header { background: #111827; padding: 30px 40px; }
        .header h1 { color: #ffffff; margin: 0; font-size: 22px; letter-spacing: 1px; }
        .header p  { color: rgba(255,255,255,0.6); margin: 6px 0 0; font-size: 13px; }
        .body { padding: 36px 40px; }
        .field { margin-bottom: 24px; }
        .label { font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: #9ca3af; margin-bottom: 4px; }
        .value { font-size: 16px; color: #111827; font-weight: 500; }
        .schedule-box { display: flex; gap: 20px; }
        .schedule-card { flex: 1; background: #f9fafb; border: 1px solid #e5e7eb; border-radius: 6px; padding: 16px; text-align: center; }
        .schedule-card .s-label { font-size: 11px; text-transform: uppercase; color: #6b7280; letter-spacing: 1px; margin-bottom: 8px; }
        .schedule-card .s-value { font-size: 18px; font-weight: 700; color: #dc2626; }
        .goal-tag { display: inline-block; background: #dc2626; color: #fff; padding: 4px 14px; border-radius: 20px; font-size: 13px; font-weight: 600; }
        .footer { background: #f9fafb; padding: 20px 40px; text-align: center; font-size: 12px; color: #9ca3af; border-top: 1px solid #e5e7eb; }
    </style>
</head>
<body>
<div class="wrapper">
    <div class="header">
        <h1>📅 New Call Booking Request</h1>
        <p>ManFlag Gym — {{ now()->format('d M Y, h:i A') }}</p>
    </div>
    <div class="body">
        <div class="field">
            <div class="label">Client Name</div>
            <div class="value">{{ $booking->name }}</div>
        </div>
        <div class="field">
            <div class="label">Email Address</div>
            <div class="value">{{ $booking->email }}</div>
        </div>
        <div class="field">
            <div class="label">Fitness Goal</div>
            <div><span class="goal-tag">{{ $booking->goal }}</span></div>
        </div>
        <div class="field">
            <div class="label">Schedule</div>
            <div class="schedule-box">
                <div class="schedule-card">
                    <div class="s-label">📅 Date</div>
                    <div class="s-value">{{ \Carbon\Carbon::parse($booking->preferred_date)->format('d M Y') }}</div>
                </div>
                <div class="schedule-card">
                    <div class="s-label">⏰ Time</div>
                    <div class="s-value">{{ $booking->preferred_time }}</div>
                </div>
            </div>
        </div>
    </div>
    <div class="footer">
        This email was generated automatically by the ManFlag Gym website.
    </div>
</div>
</body>
</html>
