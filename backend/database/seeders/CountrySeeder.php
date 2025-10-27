<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Http;
use App\Models\Country;

class CountrySeeder extends Seeder
{
    public function run(): void
    {
        $response = Http::withoutVerifying()->get('https://restcountries.com/v3.1/all');

        if ($response->successful()) {
            $countries = $response->json();

            foreach ($countries as $country) {
                Country::create(['data' => $country]);
            }

            $this->command->info('✅ All countries have been successfully imported!');
        } else {
            $this->command->error('❌ Failed to fetch country data from API.');
        }
    }
}
