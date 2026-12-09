
import './AdminPropertyForm.css'
import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
function AdminPropertyEdit() {
    const navigate = useNavigate()
    const { id } = useParams()

    const [imovel, setImovel] = useState({
        titulo: '',
        tipo: '',
        finalidade: '',
        preco: '',
        cidade: '',
        bairro: '',
        endereco: '',
        quartos: '',
        banheiros: '',
        vagas: '',
        area: '',
        descricao: ''
    })

    const [carregando, setCarregando] = useState(true)

    useEffect(() => {
        fetch('http://localhost:8000/api/imoveis')
            .then(response => {
                if (!response.ok) {
                    throw new Error('Erro ao buscar imóvel')
                }
                return response.json()
            })
            .then(dados => {
                const encontrado = dados.find(
                    item => Number(item.id) === Number(id)
                )

                if (encontrado) {
                    setImovel(encontrado)
                }
            })
            .catch(erro => console.error('Erro:', erro))
            .finally(() => setCarregando(false))
    }, [id])

    function atualizarCampo(e) {
        setImovel({
            ...imovel,
            [e.target.name]: e.target.value
        })
    }

    function salvarAlteracoes(e) {
        e.preventDefault()

        const formulario = new FormData()

        Object.entries(imovel).forEach(([chave, valor]) => {
            if (chave !== 'fotos') {
                formulario.append(chave, valor ?? '')
            }
        })

        formulario.append('_method', 'PUT')

        const cookie = document.cookie
            .split('; ')
            .find(linha => linha.startsWith('XSRF-TOKEN='))

        const token = cookie
            ? decodeURIComponent(cookie.split('=').slice(1).join('='))
            : ''

        fetch(`http://localhost:8000/api/imoveis/${id}`, {
            method: 'POST',
            credentials: 'include',
            headers: {
                'Accept': 'application/json',
                'X-XSRF-TOKEN': token
            },
            body: formulario
        })
            .then(response => {
                if (!response.ok) {
                    return response.json().then(erro => {
                        console.error('Erros:', erro)
                        throw new Error('Erro ao atualizar imóvel')
                    })
                }

                return response.json()
            })
            .then(() => {
                alert('Imóvel atualizado com sucesso!')
            })
            .catch(erro => {
                console.error('Erro:', erro)
                alert('Não foi possível atualizar o imóvel.')
            })
    }

    if (carregando) {
        return <p>Carregando imóvel...</p>
    }

    return (
        <main className="admin-property-page">
            <div className="admin-property-container">
                <button
                    type="button"
                    className="btn-voltar"
                    onClick={() => navigate('/admin/imoveis')}
                    aria-label="Voltar para a listagem"
                >
                        <span className="seta-voltar">←</span>

                </button>
                <p>Atualize as informações do imóvel cadastrado.</p>

                <section className="property-form-section">
                    <h2>Informações do imóvel</h2>

                    <form onSubmit={salvarAlteracoes}>
                        <div className="form-group">
                            <label htmlFor="titulo">Título do anúncio</label>
                            <input
                                type="text"
                                id="titulo"
                                name="titulo"
                                value={imovel.titulo || ''}
                                onChange={atualizarCampo}
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="tipo">Tipo de imóvel</label>
                            <select
                                id="tipo"
                                name="tipo"
                                value={imovel.tipo || ''}
                                onChange={atualizarCampo}
                            >
                                <option value="">Selecione o tipo</option>
                                <option value="casa">Casa</option>
                                <option value="apartamento">Apartamento</option>
                                <option value="terreno">Terreno</option>
                                <option value="comercial">Comercial</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label htmlFor="finalidade">Finalidade</label>
                            <select
                                id="finalidade"
                                name="finalidade"
                                value={imovel.finalidade || ''}
                                onChange={atualizarCampo}
                            >
                                <option value="">Selecione a finalidade</option>
                                <option value="venda">Venda</option>
                                <option value="aluguel">Aluguel</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label htmlFor="preco">Preço (R$)</label>
                            <input
                                type="number"
                                id="preco"
                                name="preco"
                                min="0"
                                value={imovel.preco || ''}
                                onChange={atualizarCampo}
                            />
                        </div>

                        <section className="property-form-section">
                            <h2>Localização</h2>

                            <div className="form-group">
                                <label htmlFor="cidade">Cidade</label>
                                <input
                                    type="text"
                                    id="cidade"
                                    name="cidade"
                                    value={imovel.cidade || ''}
                                    onChange={atualizarCampo}
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="bairro">Bairro</label>
                                <input
                                    type="text"
                                    id="bairro"
                                    name="bairro"
                                    value={imovel.bairro || ''}
                                    onChange={atualizarCampo}
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="endereco">Endereço</label>
                                <input
                                    type="text"
                                    id="endereco"
                                    name="endereco"
                                    value={imovel.endereco || ''}
                                    onChange={atualizarCampo}
                                />
                            </div>
                        </section>

                        <section className="property-form-section">
                            <h2>Características</h2>

                            <div className="form-group">
                                <label htmlFor="quartos">Quartos</label>
                                <input
                                    type="number"
                                    id="quartos"
                                    name="quartos"
                                    min="0"
                                    value={imovel.quartos ?? ''}
                                    onChange={atualizarCampo}
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="banheiros">Banheiros</label>
                                <input
                                    type="number"
                                    id="banheiros"
                                    name="banheiros"
                                    min="0"
                                    value={imovel.banheiros ?? ''}
                                    onChange={atualizarCampo}
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="vagas">Vagas de garagem</label>
                                <input
                                    type="number"
                                    id="vagas"
                                    name="vagas"
                                    min="0"
                                    value={imovel.vagas ?? ''}
                                    onChange={atualizarCampo}
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="area">Área (m²)</label>
                                <input
                                    type="number"
                                    id="area"
                                    name="area"
                                    min="0"
                                    value={imovel.area ?? ''}
                                    onChange={atualizarCampo}
                                />
                            </div>
                        </section>
                        <button type="submit" className="btn-save-property">
                            Salvar alterações
                        </button>
                    </form>
                </section>
            </div>
        </main>
    )
}

export default AdminPropertyEdit
