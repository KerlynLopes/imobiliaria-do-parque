<?php
use App\Http\Controllers\AuthController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ImovelController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group. Make something great!
|
*/
Route::post('/login', [AuthController::class, 'login']);

Route::post('/logout', [AuthController::class, 'logout'])
    ->middleware('auth:sanctum');
    
Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});

Route::get('/imoveis', [ImovelController::class, 'index']);

Route::middleware(['auth:sanctum', 'admin'])->group(function () {

    Route::post('/imoveis', [ImovelController::class, 'store']);

    Route::put('/imoveis/{id}', [ImovelController::class, 'update']);

    Route::delete('/imoveis/{id}', [ImovelController::class, 'destroy']);

    // Lixeira
Route::get('/imoveis/lixeira', [ImovelController::class, 'lixeira']);

Route::post('/imoveis/{id}/restaurar', [ImovelController::class, 'restaurar']);

Route::delete('/imoveis/{id}/permanente', [ImovelController::class, 'excluirPermanentemente']);

});