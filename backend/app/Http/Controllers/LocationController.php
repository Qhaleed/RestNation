<?php

namespace App\Http\Controllers;
use Illuminate\Support\Facades\Http;
use Illuminate\Http\Request;

class LocationController extends Controller
{
    public function fetchData(Request $request) {
        $country = $request->input('country');
        $response = Http::withoutVerifying()
                ->get('https://restcountries.com/v3.1/name/', $country);
        if ($response->successful()) {
            $data = $response->json();
            return response()->json($data);
        }
    }
}
