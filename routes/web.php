<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Home', [
        'appName' => config('app.name', 'R.R. Notícia'),
        'message' => 'R.R. Notícia v2 — Laravel + Inertia 3 + React a funcionar!',
    ]);
});
