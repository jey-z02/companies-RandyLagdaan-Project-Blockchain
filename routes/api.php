<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\TransactionController;
use App\Http\Controllers\Api\BlockController;
use App\Http\Controllers\Api\BlockchainController;

// Transaction routes
Route::post('/transaction', [TransactionController::class, 'store']);
Route::get('/transactions', [TransactionController::class, 'index']);
Route::get('/transactions/pending', [TransactionController::class, 'getPending']);

// Block routes
Route::post('/block/mine', [BlockController::class, 'mine']);
Route::get('/blocks', [BlockController::class, 'index']);
Route::get('/blocks/{id}', [BlockController::class, 'show']);

// Blockchain validation
Route::get('/blockchain/validate', [BlockchainController::class, 'validate']);