<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\LocationController;

Route::get('/country', [LocationController::class, 'fetchData']);
// Route::post('/country', [LocationController::class, 'store']);
Route::get('/', function () {
    return view('welcome');
});
