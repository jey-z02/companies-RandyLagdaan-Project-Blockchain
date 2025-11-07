<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('blocks', function (Blueprint $table) {
            $table->id();
            $table->integer('index_no')->unique();
            $table->string('previous_hash');
            $table->string('current_hash')->unique();
            $table->string('nonce');
            $table->timestamp('block_timestamp')->nullable();
            $table->timestamps();
            
            $table->index('index_no');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('blocks');
    }
};