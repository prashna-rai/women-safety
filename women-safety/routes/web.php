<?php

use Illuminate\Support\Facades\Route;

Route::inertia('/', 'welcome')->name('home');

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
