<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
{
    Schema::create('imoveis', function (Blueprint $table) {
        $table->id();

        $table->string('titulo');
        $table->string('tipo');
        $table->string('finalidade');
        $table->decimal('preco', 12, 2);

        $table->string('cidade');
        $table->string('bairro');
        $table->string('endereco')->nullable();

        $table->unsignedInteger('quartos')->default(0);
        $table->unsignedInteger('banheiros')->default(0);
        $table->unsignedInteger('vagas')->default(0);

        $table->decimal('area', 10, 2)->nullable();
        $table->text('descricao')->nullable();

        $table->timestamps();
    });
}

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('imoveis');
    }
};
