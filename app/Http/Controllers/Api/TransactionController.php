<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Transaction;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class TransactionController extends Controller
{
    /**
     * Create a new transaction
     */
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'sender' => 'required|string|max:255',
            'receiver' => 'required|string|max:255|different:sender',
            'amount' => 'required|numeric|min:0.01',
        ], [
            'receiver.different' => 'Sender and receiver must be different',
            'amount.min' => 'Amount must be greater than 0',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'errors' => $validator->errors()
            ], 422);
        }

        $transaction = Transaction::create([
            'sender' => $request->sender,
            'receiver' => $request->receiver,
            'amount' => $request->amount,
            'transaction_timestamp' => now(),
            'status' => 'pending'
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Transaction created successfully',
            'data' => $transaction
        ], 201);
    }

    /**
     * Get all pending transactions
     */
    public function getPending()
    {
        $pendingTransactions = Transaction::pending()
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json([
            'success' => true,
            'data' => $pendingTransactions
        ]);
    }

    /**
     * Get all transactions
     */
    public function index()
    {
        $transactions = Transaction::orderBy('created_at', 'desc')->get();

        return response()->json([
            'success' => true,
            'data' => $transactions
        ]);
    }
}