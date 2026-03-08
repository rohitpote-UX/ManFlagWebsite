<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Mail\BookingNotification;
use App\Models\Booking;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;

class BookingController extends Controller
{
    public function storeBooking(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name'           => 'required|string|max:255',
            'email'          => 'required|email|max:255',
            'goal'           => 'required|string|max:255',
            'preferred_date' => 'required|date|after_or_equal:today',
            'preferred_time' => 'required|string|max:10',
        ]);

        $booking = Booking::create($validated);

        // Send email notification to admin
        try {
            Mail::to(config('app.admin_email'))->send(new BookingNotification($booking));
        } catch (\Exception $e) {
            logger()->error('Booking mail failed: ' . $e->getMessage());
        }

        return response()->json([
            'success' => true,
            'message' => 'Your call has been booked! We\'ll confirm your session shortly.',
        ], 201);
    }
}
