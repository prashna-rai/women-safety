<?php

use Illuminate\Support\Facades\Route;

Route::inertia('/', 'welcome')->name('home');

Route::get('/manifest.webmanifest', function () {
    $contents = file_get_contents(public_path('manifest.webmanifest'));

    abort_unless(is_string($contents), 404);

    return response($contents, 200, [
        'Content-Type' => 'application/manifest+json; charset=utf-8',
        'Cache-Control' => 'public, max-age=3600',
    ]);
})->name('pwa.manifest');

Route::get('/sw.js', function () {
    $contents = file_get_contents(public_path('sw.js'));

    abort_unless(is_string($contents), 404);

    return response($contents, 200, [
        'Content-Type' => 'application/javascript; charset=utf-8',
        'Service-Worker-Allowed' => '/',
        'Cache-Control' => 'no-cache',
    ]);
})->name('pwa.service-worker');

Route::get('/offline.html', function () {
    $contents = file_get_contents(public_path('offline.html'));

    abort_unless(is_string($contents), 404);

    return response($contents, 200, [
        'Content-Type' => 'text/html; charset=utf-8',
    ]);
})->name('pwa.offline');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');
    Route::inertia('sos', 'sos')->name('sos');
    Route::inertia('map', 'map')->name('map');
    Route::inertia('contacts', 'contacts')->name('contacts');
    Route::inertia('reports', 'reports')->name('reports');
    Route::inertia('safety', 'safety')->name('safety');
    Route::inertia('admin', 'admin/dashboard')->name('admin.dashboard');
    Route::inertia('admin/reports', 'admin/reports')->name('admin.reports');
    Route::inertia('admin/users', 'admin/users')->name('admin.users');
});

require __DIR__.'/settings.php';
