<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\BlockchainService;

class BlockchainController extends Controller
{
    private BlockchainService $blockchainService;

    public function __construct(BlockchainService $blockchainService)
    {
        $this->blockchainService = $blockchainService;
    }

    /**
     * Validate the entire blockchain
     */
    public function validate()
    {
        $result = $this->blockchainService->validateChain();

        return response()->json([
            'success' => true,
            'valid' => $result['valid'],
            'message' => $result['message'],
            'block_index' => $result['block_index'] ?? null
        ]);
    }
}