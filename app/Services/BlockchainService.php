<?php

namespace App\Services;

use App\Models\Block;
use App\Models\Transaction;
use Illuminate\Support\Facades\DB;

class BlockchainService
{
    private int $difficulty = 2; // Hash must start with "00"

    /**
     * Generate hash for a block
     */
    public function generateHash(int $indexNo, string $previousHash, string $timestamp, array $transactions, string $nonce): string
    {
        $data = $indexNo . $previousHash . $timestamp . json_encode($transactions) . $nonce;
        return hash('sha256', $data);
    }

    /**
     * Mine a new block with pending transactions
     */
    public function mineBlock(): ?Block
    {
        $pendingTransactions = Transaction::pending()->get();

        if ($pendingTransactions->isEmpty()) {
            return null;
        }

        DB::beginTransaction();

        try {
            // Get the last block or create genesis block
            $lastBlock = Block::orderBy('index_no', 'desc')->first();
            
            if (!$lastBlock) {
                $lastBlock = $this->createGenesisBlock();
            }

            $indexNo = $lastBlock->index_no + 1;
            $previousHash = $lastBlock->current_hash;
            $timestamp = now()->toDateTimeString();
            
            // Prepare transaction data for hashing
            $transactionData = $pendingTransactions->map(function ($tx) {
                return [
                    'sender' => $tx->sender,
                    'receiver' => $tx->receiver,
                    'amount' => $tx->amount,
                ];
            })->toArray();

            // Proof of Work - find valid nonce
            $nonce = 0;
            do {
                $hash = $this->generateHash($indexNo, $previousHash, $timestamp, $transactionData, (string)$nonce);
                $nonce++;
            } while (substr($hash, 0, $this->difficulty) !== str_repeat('0', $this->difficulty));

            // Create the block
            $block = Block::create([
                'index_no' => $indexNo,
                'previous_hash' => $previousHash,
                'current_hash' => $hash,
                'nonce' => (string)($nonce - 1),
                'block_timestamp' => $timestamp,
            ]);

            // Attach transactions to block
            $block->transactions()->attach($pendingTransactions->pluck('id'));

            // Update transaction status to mined
            Transaction::whereIn('id', $pendingTransactions->pluck('id'))->update(['status' => 'mined']);

            DB::commit();

            return $block->load('transactions');

        } catch (\Exception $e) {
            DB::rollBack();
            throw $e;
        }
    }

    /**
     * Create the genesis block (first block in chain)
     */
	 private function createGenesisBlock(): Block
	{
		$timestamp = now()->toDateTimeString();
		
		// Genesis block should also follow proof of work
		$nonce = 0;
		do {
			$hash = $this->generateHash(0, '0', $timestamp, [], (string)$nonce);
			$nonce++;
		} while (substr($hash, 0, $this->difficulty) !== str_repeat('0', $this->difficulty));

		return Block::create([
			'index_no' => 0,
			'previous_hash' => '0',
			'current_hash' => $hash,
			'nonce' => (string)($nonce - 1),
			'block_timestamp' => $timestamp,
		]);
	}

    /**
     * Validate the entire blockchain
     */
    public function validateChain(): array
    {
        $blocks = Block::orderBy('index_no', 'asc')->with('transactions')->get();

        if ($blocks->isEmpty()) {
            return ['valid' => true, 'message' => 'Blockchain is empty'];
        }

        foreach ($blocks as $index => $block) {
            // Skip genesis block previous hash check
            if ($block->index_no > 0) {
                $previousBlock = $blocks[$index - 1];
                
                // Check if previous hash matches
                if ($block->previous_hash !== $previousBlock->current_hash) {
                    return [
                        'valid' => false,
                        'message' => "Invalid chain at block {$block->index_no}: previous hash mismatch",
                        'block_index' => $block->index_no
                    ];
                }
            }

            // Recalculate hash to verify block integrity
            $transactionData = $block->transactions->map(function ($tx) {
                return [
                    'sender' => $tx->sender,
                    'receiver' => $tx->receiver,
                    'amount' => $tx->amount,
                ];
            })->toArray();

            $calculatedHash = $this->generateHash(
                $block->index_no,
                $block->previous_hash,
                $block->block_timestamp,
                $transactionData,
                $block->nonce
            );

            if ($calculatedHash !== $block->current_hash) {
                return [
                    'valid' => false,
                    'message' => "Invalid block at index {$block->index_no}: hash mismatch (block has been tampered)",
                    'block_index' => $block->index_no
                ];
            }

            // Verify proof of work
            if (substr($block->current_hash, 0, $this->difficulty) !== str_repeat('0', $this->difficulty)) {
                return [
                    'valid' => false,
                    'message' => "Invalid proof of work at block {$block->index_no}",
                    'block_index' => $block->index_no
                ];
            }
        }

        return ['valid' => true, 'message' => 'Blockchain is valid and secure'];
    }
}