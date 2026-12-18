<?php

use App\Http\Controllers\AboutController;
use App\Http\Controllers\GalleryController;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\QuoteController;
use App\Http\Controllers\ServiceController;
use App\Http\Controllers\SitemapController;
use Illuminate\Support\Facades\Route;

Route::get('/', HomeController::class)->name('home');
Route::get('/produtos', [ProductController::class, 'index'])->name('products.index');
Route::get('/produtos/{slug}', [ProductController::class, 'show'])->name('products.show');
Route::get('/galeria', GalleryController::class)->name('gallery');
Route::get('/servicos', ServiceController::class)->name('services');
Route::get('/sobre', AboutController::class)->name('about');
Route::get('/orcamento', [QuoteController::class, 'create'])->name('quote.create');
Route::post('/orcamento', [QuoteController::class, 'store'])->name('quote.store');
Route::get('/sitemap.xml', SitemapController::class)->name('sitemap');
