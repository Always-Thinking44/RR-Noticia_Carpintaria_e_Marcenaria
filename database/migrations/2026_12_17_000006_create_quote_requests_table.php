<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('quote_requests', function (Blueprint $table) {
            $table->id();
            $table->foreignId('product_id')->nullable()->constrained()->nullOnDelete();
            $table->string('service_type');
            $table->string('client_name');
            $table->string('phone_whatsapp');
            $table->string('email')->nullable();
            $table->string('location')->nullable();
            $table->text('details')->nullable();
            $table->string('attachment_path')->nullable();
            $table->string('status')->default('novo');
            $table->text('admin_notes')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('quote_requests');
    }
};
