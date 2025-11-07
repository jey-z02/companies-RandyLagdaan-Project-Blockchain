<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Block extends Model
{
    use HasFactory;

    protected $fillable = [
        'index_no',
        'previous_hash',
        'current_hash',
        'nonce',
        'block_timestamp'
    ];

    protected $casts = [
        'block_timestamp' => 'datetime',
        'index_no' => 'integer',
    ];

    /**
     * Get the transactions in this block
     */
    public function transactions()
    {
        return $this->belongsToMany(Transaction::class, 'block_transactions');
    }

    /**
     * Get the previous block in the chain
     */
    public function previousBlock()
    {
        return $this->where('index_no', $this->index_no - 1)->first();
    }

    /**
     * Get the next block in the chain
     */
    public function nextBlock()
    {
        return $this->where('index_no', $this->index_no + 1)->first();
    }
}