<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use App\Models\Imovel;
use Illuminate\Support\Facades\Storage;

class LimparLixeira extends Command
{
    protected $signature = 'lixeira:limpar';

    protected $description = 'Exclui definitivamente imóveis que estão na lixeira há 30 dias ou mais';

    public function handle()
    {
        $imoveis = Imovel::onlyTrashed()
            ->where('deleted_at', '<=', now()->subDays(30))
            ->with('fotos')
            ->get();

        foreach ($imoveis as $imovel) {

            // Excluir arquivos físicos das fotos
            foreach ($imovel->fotos as $foto) {
                Storage::disk('public')->delete($foto->caminho);
            }

            // Excluir registros das fotos
            $imovel->fotos()->delete();

            // Excluir definitivamente o imóvel
            $imovel->forceDelete();
        }

        $quantidade = $imoveis->count();

        $this->info("Limpeza concluída! {$quantidade} imóvel(is) excluído(s).");

        return Command::SUCCESS;
    }
}
