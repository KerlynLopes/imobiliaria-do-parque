
import './AdminLogin.css'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function AdminLogin() {

    const navigate = useNavigate()
    const [email, setEmail] = useState('')
    const [senha, setSenha] = useState('')

    async function handleLogin(event) {
        event.preventDefault()

        if (email === '') {
            alert('Por favor, informe seu e-mail.')
            return
        }

        if (senha === '') {
            alert('Por favor, informe sua senha.')
            return
        }

        try {
            // Solicita o cookie CSRF necessário para a autenticação com Sanctum.
            await fetch('http://localhost:8000/sanctum/csrf-cookie', {
                credentials: 'include'
            })

            // Recupera o token CSRF armazenado nos cookies do navegador.
            const cookie = document.cookie
                .split('; ')
                .find(linha => linha.startsWith('XSRF-TOKEN='))

            const token = cookie
                ? decodeURIComponent(cookie.split('=').slice(1).join('='))
                : ''

            // Envia as credenciais e o token de segurança para a API Laravel.
            const response = await fetch('http://localhost:8000/api/login', {
                method: 'POST',
                credentials: 'include',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    'X-XSRF-TOKEN': token
                },
                body: JSON.stringify({
                    email: email,
                    password: senha
                })
            })

            const dados = await response.json()

            if (!response.ok) {
                throw new Error(dados.mensagem || 'Erro ao realizar login.')
            }

            alert('Login realizado com sucesso!')
            navigate('/admin/imoveis')

        } catch (erro) {
            console.error('Erro no login:', erro)
            alert(erro.message || 'Não foi possível conectar ao servidor.')
        }
    }

    return (
        <main className="admin-login-page">
            <div className="admin-login-card">

                <h1>Acesso administrativo</h1>

                <p>Entre com suas credenciais para continuar.</p>

                <form onSubmit={handleLogin}>
                    <label htmlFor="email">E-mail:</label>
                    <input
                        type="email"
                        id="email"
                        placeholder="Digite seu e-mail"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                    />

                    <label htmlFor="senha">Senha:</label>
                    <input
                        type="password"
                        id="senha"
                        placeholder="Digite sua senha"
                        value={senha}
                        onChange={(event) => setSenha(event.target.value)}
                    />

                    <button type="submit">Entrar</button>
                </form>

                <span>Acesso exclusivo para administradores</span>

            </div>
        </main>
    )
}

export default AdminLogin
