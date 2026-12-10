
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
    const [fotosRemover, setFotosRemover] = useState([])
    const [novasFotos, setNovasFotos] = useState([])
    const [fotoPrincipal, setFotoPrincipal] = useState('')
    const [modalExcluirAberto, setModalExcluirAberto] = useState(false)
    const [excluindo, setExcluindo] = useState(false)
    const [modalSucessoAberto, setModalSucessoAberto] = useState(false)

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

                    const principal = encontrado.fotos?.find(foto => foto.principal)

                    setFotoPrincipal(principal ? String(principal.id) : '')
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

        fotosRemover.forEach(idFoto => {
            formulario.append('remover_fotos[]', idFoto)
        })
        if (fotoPrincipal) {
            formulario.append('foto_principal', fotoPrincipal)
        }

        novasFotos.forEach(arquivo => {
            formulario.append('fotos[]', arquivo)
        })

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
            .then(dados => {
                setImovel(dados)
                setFotosRemover([])
                setNovasFotos([])

                alert('Imóvel atualizado com sucesso!')
            })
            .catch(erro => {
                console.error('Erro:', erro)
                alert('Não foi possível atualizar o imóvel.')
            })
    }



    function excluirImovel() {
        setExcluindo(true)

        const cookie = document.cookie
            .split('; ')
            .find(linha => linha.startsWith('XSRF-TOKEN='))

        const token = cookie
            ? decodeURIComponent(cookie.split('=').slice(1).join('='))
            : ''

        fetch(`http://localhost:8000/api/imoveis/${id}`, {
            method: 'DELETE',
            credentials: 'include',
            headers: {
                'Accept': 'application/json',
                'X-XSRF-TOKEN': token
            }
        })
            .then(response => {
                if (!response.ok) {
                    throw new Error('Erro ao excluir imóvel')
                }

                setModalExcluirAberto(false)
                setModalSucessoAberto(true)
            })
            .catch(erro => {
                console.error('Erro:', erro)
                alert('Não foi possível excluir o imóvel.')
            })
            .finally(() => {
                setExcluindo(false)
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
                                maxLength={100}
                                value={imovel.titulo || ''}
                                onChange={atualizarCampo}
                            />
                            <small className="character-counter">
                                {(imovel.titulo || '').length}/100 caracteres
                            </small>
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
                                <option value="sitio">Sítio</option>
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
                                min="0.01"
                                step="0.01"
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
                                    max="10"
                                    step="1"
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
                                    max="10"
                                    step="1"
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
                                    max="10"
                                    step="1"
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
                                    min="0.01"
                                    step="0.01"
                                    value={imovel.area ?? ''}
                                    onChange={atualizarCampo}
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="descricao">Descrição do imóvel</label>
                                <textarea
                                    id="descricao"
                                    name="descricao"
                                    rows="5"
                                    maxLength={1000}
                                    placeholder="Descreva os detalhes e diferenciais do imóvel..."
                                    value={imovel.descricao || ''}
                                    onChange={atualizarCampo}
                                />
                                <small className="character-counter">
                                    {(imovel.descricao || '').length}/1000 caracteres
                                </small>
                            </div>
                            <div className="form-group">
                                <label>Fotos cadastradas</label>

                                <div className="edit-photos-container">
                                    {imovel.fotos && imovel.fotos.length > 0 ? (
                                        imovel.fotos.map(foto => (
                                            <div className="edit-photo-item" key={foto.id}>
                                                <img
                                                    src={`http://localhost:8000/storage/${foto.caminho}`}
                                                    alt="Foto do imóvel"
                                                />

                                                <label>
                                                    <input
                                                        type="checkbox"
                                                        checked={fotosRemover.includes(foto.id)}
                                                        onChange={() => {
                                                            setFotosRemover(prev =>
                                                                prev.includes(foto.id)
                                                                    ? prev.filter(idFoto => idFoto !== foto.id)
                                                                    : [...prev, foto.id]
                                                            )
                                                        }}
                                                    />
                                                    Remover esta foto
                                                </label>
                                                <label>
                                                    <input
                                                        type="radio"
                                                        name="fotoPrincipal"
                                                        value={foto.id}
                                                        checked={fotoPrincipal === String(foto.id)}
                                                        disabled={fotosRemover.includes(foto.id)}
                                                        onChange={() => setFotoPrincipal(String(foto.id))}
                                                    />
                                                    Foto principal
                                                </label>
                                            </div>
                                        ))
                                    ) : (
                                        <p>Este imóvel ainda não possui fotos cadastradas.</p>
                                    )}
                                </div>
                                <div className="form-group">
                                    <label htmlFor="novas-fotos">Adicionar novas fotos</label>

                                    <input
                                        type="file"
                                        id="novas-fotos"
                                        accept="image/*"
                                        multiple
                                        onChange={e => {
                                            setNovasFotos(Array.from(e.target.files))
                                        }}
                                    />

                                    <small>
                                        Você pode selecionar várias fotos. Máximo de 5 MB por imagem.
                                    </small>
                                </div>
                            </div>
                        </section>
                        <div className="edit-property-actions">

                            <button
                                type="button"
                                className="btn-delete-property"
                                onClick={() => setModalExcluirAberto(true)}
                            >
                                Excluir imóvel
                            </button>

                            <button type="submit" className="btn-save-property">
                                Salvar alterações
                            </button>

                        </div>
                    </form>
                </section>
                {modalExcluirAberto && (
                    <div className="delete-modal-overlay">
                        <div className="delete-modal">

                            <h2>Excluir imóvel?</h2>

                            <p>
                                Tem certeza de que deseja excluir este imóvel?
                            </p>

                            <p>
                                O imóvel será movido para a lixeira e poderá ser
                                restaurado durante 30 dias. Após esse período,
                                será excluído definitivamente.
                            </p>

                            <div className="delete-modal-actions">

                                <button
                                    type="button"
                                    className="btn-cancel-delete"
                                    onClick={() => setModalExcluirAberto(false)}
                                    disabled={excluindo}
                                >
                                    Cancelar
                                </button>

                                <button
                                    type="button"
                                    className="btn-confirm-delete"
                                    onClick={excluirImovel}
                                    disabled={excluindo}
                                >
                                    {excluindo ? 'Excluindo...' : 'Sim, excluir'}
                                </button>

                            </div>

                        </div>
                    </div>
                )}

                {modalSucessoAberto && (
                    <div className="delete-modal-overlay">
                        <div className="delete-modal success-delete-modal">

                            <div className="success-delete-icon">
                                ✓
                            </div>

                            <h2>Imóvel excluído com sucesso!</h2>

                            <p>
                                O imóvel foi movido para a lixeira e poderá ser restaurado.
                            </p>

                            <div className="delete-modal-actions">
                                <button
                                    type="button"
                                    className="btn-confirm-delete"
                                    onClick={() => navigate('/admin/imoveis')}
                                >
                                    Voltar para imóveis
                                </button>
                            </div>

                        </div>
                    </div>
                )}
            </div>
        </main>
    )
}

export default AdminPropertyEdit
