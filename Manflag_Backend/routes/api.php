<?php

use App\Http\Controllers\Api\BookingController;
use App\Http\Controllers\Api\ContactController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| ManFlag Gym API Routes
|--------------------------------------------------------------------------
*/

// Health check
Route::get('/health', fn () => response()->json(['status' => 'ok', 'service' => 'ManFlag API']));

// Contact form submission
Route::post('/contact', [ContactController::class, 'storeContact'])
    ->middleware('throttle:10,1'); // 10 requests per minute per IP

// Book a call submission
Route::post('/book-call', [BookingController::class, 'storeBooking'])
    ->middleware('throttle:10,1');
