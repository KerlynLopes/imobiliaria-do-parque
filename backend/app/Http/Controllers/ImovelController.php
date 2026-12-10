<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Imovel;
use App\Models\Foto;
use Illuminate\Support\Facades\Storage;

class ImovelController extends Controller
{
    public function index()
    {
        $imoveis = Imovel::with('fotos')->get();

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
        'fotos' => 'nullable|array',
        'fotos.*' => 'image|mimes:jpeg,jpg,png,webp|max:5120',
        'foto_principal' => 'nullable|integer|min:0',
    ]);

    $arquivos = $request->file('fotos', []);

    unset($dados['fotos'], $dados['foto_principal']);

    $imovel = Imovel::create($dados);

    $indicePrincipal = (int) $request->input('foto_principal', 0);

    foreach ($arquivos as $indice => $arquivo) {

        $caminho = $arquivo->store('imoveis', 'public');

        Foto::create([
            'imovel_id' => $imovel->id,
            'caminho' => $caminho,
            'principal' => $indice === $indicePrincipal,
        ]);
    }

    $imovel->load('fotos');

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
        'fotos' => 'nullable|array',
        'fotos.*' => 'image|mimes:jpeg,jpg,png,webp|max:5120',
        'remover_fotos' => 'nullable|array',
        'remover_fotos.*' => 'integer',
        'foto_principal' => 'nullable|integer',
    ]);

    $imovel->update([
        'titulo' => $dados['titulo'],
        'tipo' => $dados['tipo'],
        'finalidade' => $dados['finalidade'],
        'preco' => $dados['preco'],
        'cidade' => $dados['cidade'],
        'bairro' => $dados['bairro'],
        'endereco' => $dados['endereco'] ?? null,
        'quartos' => $dados['quartos'],
        'banheiros' => $dados['banheiros'],
        'vagas' => $dados['vagas'],
        'area' => $dados['area'] ?? null,
        'descricao' => $dados['descricao'] ?? null,
    ]);

    // Remover fotos selecionadas
    foreach ($request->input('remover_fotos', []) as $fotoId) {
        $foto = $imovel->fotos()->find($fotoId);

        if ($foto) {
            \Illuminate\Support\Facades\Storage::disk('public')->delete($foto->caminho);
            $foto->delete();
        }
    }

    // Adicionar novas fotos
    foreach ($request->file('fotos', []) as $arquivo) {
        $caminho = $arquivo->store('imoveis', 'public');

        Foto::create([
            'imovel_id' => $imovel->id,
            'caminho' => $caminho,
        ]);
    }
    // Definir foto principal
if ($request->filled('foto_principal')) {
    $fotoPrincipal = $imovel->fotos()
        ->find($request->foto_principal);

    if ($fotoPrincipal) {
        // Desmarcar todas as fotos
        $imovel->fotos()->update([
            'principal' => false
        ]);

        // Marcar a escolhida
        $fotoPrincipal->update([
            'principal' => true
        ]);
    }
}

    return response()->json($imovel->load('fotos'));
}
    public function destroy($id)
{
    $imovel = Imovel::findOrFail($id);

    $imovel->delete();

    return response()->json([
        'mensagem' => 'Imóvel movido para a lixeira!'
    ]);
}
// Listar imóveis na lixeira
public function lixeira()
{
    $imoveis = Imovel::onlyTrashed()
        ->with('fotos')
        ->get();

    return response()->json($imoveis);
}

// Restaurar imóvel
public function restaurar($id)
{
    $imovel = Imovel::onlyTrashed()->findOrFail($id);

    $imovel->restore();

    return response()->json([
        'mensagem' => 'Imóvel restaurado com sucesso!'
    ]);
}

// Excluir definitivamente
public function excluirPermanentemente($id)
{
    $imovel = Imovel::onlyTrashed()
        ->with('fotos')
        ->findOrFail($id);

    // Excluir os arquivos físicos das fotos
    foreach ($imovel->fotos as $foto) {
        Storage::disk('public')->delete($foto->caminho);
    }

    // Excluir os registros das fotos
    $imovel->fotos()->delete();

    // Excluir definitivamente o imóvel
    $imovel->forceDelete();

    return response()->json([
        'mensagem' => 'Imóvel excluído definitivamente!'
    ]);
}
}

