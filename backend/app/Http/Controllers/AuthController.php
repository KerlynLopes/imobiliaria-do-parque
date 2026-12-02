<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class AuthController extends Controller
{
    public function login(Request $request)
    {
        $dados = $request->validate([
            'email' => 'required|email',
            'password' => 'required|string',
        ]);

        if (!Auth::attempt($dados)) {
            return response()->json([
                'mensagem' => 'E-mail ou senha incorretos.'
            ], 401);
        }

        $request->session()->regenerate();

        $usuario = Auth::user();

        if (!$usuario->is_admin) {
            Auth::logout();

            return response()->json([
                'mensagem' => 'Acesso não autorizado.'
            ], 403);
        }

        return response()->json([
            'mensagem' => 'Login realizado com sucesso!',
            'usuario' => $usuario
        ]);
    }

    public function logout(Request $request)
{
    Auth::guard('web')->logout();

    $request->session()->invalidate();
    $request->session()->regenerateToken();

    return response()->json([
        'mensagem' => 'Logout realizado com sucesso!'
    ]);
}
}