<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class CountryController extends Controller
{
    public function store(Request $request)
    {
        $country = $request->input('country');
        // Log the received data
        // \Log::info('Received country: ' . $country);
        // Process as needed (e.g., save to DB)
        return response()->json(['message' => 'Country received: ' . $country], 200);
    }
}
