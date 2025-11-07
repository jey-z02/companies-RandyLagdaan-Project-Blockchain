<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Transaction extends Model
{
    use HasFactory;

    protected $fillable = [
        'sender',
        'receiver',
        'amount',
        'transaction_timestamp',
        'status'
    ];

    protected $casts = [
        'amount' => 'decimal:2',
        'transaction_timestamp' => 'datetime',
    ];

    /**
     * Get the blocks that contain this transaction
     */
    public function blocks()
    {
        return $this->belongsToMany(Block::class, 'block_transactions');
    }

    /**
     * Scope to get only pending transactions
     */
    public function scopePending($query)
    {
        return $query->where('status', 'pending');
    }

    /**
     * Scope to get only mined transactions
     */
    public function scopeMined($query)
    {
        return $query->where('status', 'mined');
    }
}