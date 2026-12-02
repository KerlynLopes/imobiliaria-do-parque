<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Imovel;

class ImovelController extends Controller
{
    public function index()
    {
        $imoveis = Imovel::all();

        return response()->json($imoveis);
    }

    public function store(Request $request)
    {
        $dados = $request->validate([
            'titulo' => 'required|string|max:255',
            'tipo' => 'required|string',
            'finalidade' => 'required|in:venda,aluguel',
            'preco' => 'required|numeric|min:0.01',
            'cidade' => 'required|string|max:255',
            'bairro' => 'required|string|max:255',
            'endereco' => 'nullable|string|max:255',
            'quartos' => 'required|integer|min:0',
            'banheiros' => 'required|integer|min:0',
            'vagas' => 'required|integer|min:0',
            'area' => 'nullable|numeric|min:0',
            'descricao' => 'nullable|string',
        ]);

        $imovel = Imovel::create($dados);

        return response()->json($imovel, 201);
    }

    public function update(Request $request, $id)
    {
        $imovel = Imovel::findOrFail($id);

        $dados = $request->validate([
            'titulo' => 'required|string|max:255',
            'tipo' => 'required|string',
            'finalidade' => 'required|in:venda,aluguel',
            'preco' => 'required|numeric|min:0.01',
            'cidade' => 'required|string|max:255',
            'bairro' => 'required|string|max:255',
            'endereco' => 'nullable|string|max:255',
            'quartos' => 'required|integer|min:0',
            'banheiros' => 'required|integer|min:0',
            'vagas' => 'required|integer|min:0',
            'area' => 'nullable|numeric|min:0',
            'descricao' => 'nullable|string',
        ]);

        $imovel->update($dados);

        return response()->json($imovel);
    }
    public function destroy($id)
{
    $imovel = Imovel::findOrFail($id);

    $imovel->delete();

    return response()->json([
        'mensagem' => 'Imóvel excluído com sucesso!'
    ]);
}
}

