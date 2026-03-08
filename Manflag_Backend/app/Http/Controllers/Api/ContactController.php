<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Mail\ContactNotification;
use App\Models\Contact;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;

class ContactController extends Controller
{
    public function storeContact(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name'         => 'required|string|max:255',
            'email'        => 'required|email|max:255',
            'fitness_goal' => 'required|string|max:255',
            'message'      => 'required|string|min:10',
        ]);

        $contact = Contact::create($validated);

        // Send email notification to admin
        try {
            Mail::to(config('app.admin_email'))->send(new ContactNotification($contact));
        } catch (\Exception $e) {
            // Log the error but don't fail the request
            logger()->error('Contact mail failed: ' . $e->getMessage());
        }

        return response()->json([
            'success' => true,
            'message' => 'Your message has been sent successfully! We\'ll be in touch soon.',
        ], 201);
    }
}
