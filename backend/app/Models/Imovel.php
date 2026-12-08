<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class Imovel extends Model
{
    use HasFactory, SoftDeletes;

    protected $table = 'imoveis';

    protected $fillable = [
        
        'titulo',
        'tipo',
        'finalidade',
        'preco',
        'cidade',
        'bairro',
        'endereco',
        'quartos',
        'banheiros',
        'vagas',
        'area',
        'descricao',
    ];
    
    public function fotos(): HasMany
{
    return $this->hasMany(Foto::class);
}
}
