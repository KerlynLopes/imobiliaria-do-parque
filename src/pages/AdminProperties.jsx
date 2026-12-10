
import { useState } from 'react'
import { Link } from 'react-router-dom'
import AdminPropertyCarousel from '../components/AdminPropertyCarousel'
import './AdminProperties.css'

function AdminProperties() {

    const [busca, setBusca] = useState('')
    const [modalLixeiraAberto, setModalLixeiraAberto] = useState(false)
    const [imoveisLixeira, setImoveisLixeira] = useState([])
    const [carregandoLixeira, setCarregandoLixeira] = useState(false)
    const [restaurandoId, setRestaurandoId] = useState(null)
    const [mensagemLixeira, setMensagemLixeira] = useState('')
    const [imovelParaExcluir, setImovelParaExcluir] = useState(null)
    const [excluindoId, setExcluindoId] = useState(null)

    function abrirLixeira() {
        setModalLixeiraAberto(true)
        setCarregandoLixeira(true)
        setMensagemLixeira('')

        fetch('http://localhost:8000/api/imoveis/lixeira', {
            credentials: 'include',
            headers: {
                'Accept': 'application/json'
            }
        })
            .then(response => {
                if (!response.ok) {
                    throw new Error('Erro ao buscar imóveis da lixeira')
                }

                return response.json()
            })
            .then(dados => {
                setImoveisLixeira(dados)
            })
            .catch(erro => {
                console.error('Erro:', erro)
                setMensagemLixeira('Não foi possível carregar a lixeira.')
            })
            .finally(() => {
                setCarregandoLixeira(false)
            })
    }

    function restaurarImovel(id) {
        setRestaurandoId(id)
        setMensagemLixeira('')

        const cookie = document.cookie
            .split('; ')
            .find(linha => linha.startsWith('XSRF-TOKEN='))

        const token = cookie
            ? decodeURIComponent(cookie.split('=').slice(1).join('='))
            : ''

        fetch(`http://localhost:8000/api/imoveis/${id}/restaurar`, {
            method: 'POST',
            credentials: 'include',
            headers: {
                'Accept': 'application/json',
                'X-XSRF-TOKEN': token
            }
        })
            .then(response => {
                if (!response.ok) {
                    throw new Error('Erro ao restaurar imóvel')
                }

                return response.json()
            })
            .then(() => {
                setImoveisLixeira(imoveis =>
                    imoveis.filter(imovel => imovel.id !== id)
                )

                setMensagemLixeira('Imóvel restaurado com sucesso!')
            })
            .catch(erro => {
                console.error('Erro:', erro)
                setMensagemLixeira('Não foi possível restaurar o imóvel.')
            })
            .finally(() => {
                setRestaurandoId(null)
            })
    }

    function excluirPermanentemente(id) {
        setExcluindoId(id)

        const cookie = document.cookie
            .split('; ')
            .find(linha => linha.startsWith('XSRF-TOKEN='))

        const token = cookie
            ? decodeURIComponent(cookie.split('=').slice(1).join('='))
            : ''

        fetch(`http://localhost:8000/api/imoveis/${id}/permanente`, {
            method: 'DELETE',
            credentials: 'include',
            headers: {
                'Accept': 'application/json',
                'X-XSRF-TOKEN': token
            }
        })
            .then(response => {
                if (!response.ok) {
                    throw new Error('Erro ao excluir imóvel definitivamente')
                }

                return response.json()
            })
            .then(() => {
                setImoveisLixeira(imoveis =>
                    imoveis.filter(imovel => imovel.id !== id)
                )

                setImovelParaExcluir(null)
                setMensagemLixeira('Imóvel excluído definitivamente com sucesso!')
            })
            .catch(erro => {
                console.error('Erro:', erro)
                setMensagemLixeira('Não foi possível excluir o imóvel.')
            })
            .finally(() => {
                setExcluindoId(null)
            })
    }
    return (
        <main className="admin-properties-page">
            <div className="admin-properties-container">

                <h1>Gerenciar imóveis</h1>
                <p>Visualize e gerencie os imóveis cadastrados.</p>

                <section className="admin-properties-actions">
                    <Link to="/admin/imoveis/novo" className="btn-new-property">
                        + Cadastrar imóvel
                    </Link>
                </section>

                <section className="admin-properties-search">
                    <h2>Imóveis cadastrados</h2>

                    <input
                        type="text"
                        placeholder="Pesquisar por título, cidade ou bairro..."
                        value={busca}
                        onChange={(e) => setBusca(e.target.value)}
                    />
                </section>

                <AdminPropertyCarousel busca={busca} />

                <div className="admin-trash-action">
                    <button
                        type="button"
                        className="btn-open-trash"
                        onClick={abrirLixeira}
                    >
                        🗑 Lixeira
                    </button>
                </div>

                {modalLixeiraAberto && (
                    <div className="trash-modal-overlay">
                        <div className="trash-modal">

                            <button
                                type="button"
                                className="btn-close-trash"
                                onClick={() => setModalLixeiraAberto(false)}
                            >
                                ×
                            </button>

                            <h2>Lixeira</h2>
                            <p>Imóveis que foram removidos da listagem.</p>

                            {mensagemLixeira && (
                                <p className="trash-message">
                                    {mensagemLixeira}
                                </p>
                            )}

                            <div className="trash-modal-content">

                                {carregandoLixeira ? (
                                    <p>Carregando imóveis...</p>

                                ) : imoveisLixeira.length > 0 ? (

                                    <div className="trash-property-list">

                                        {imoveisLixeira.map(imovel => (
                                            <article
                                                className="trash-property-card"
                                                key={imovel.id}
                                            >

                                                <img
                                                    src={
                                                        imovel.fotos?.length > 0
                                                            ? `http://localhost:8000/storage/${imovel.fotos[0].caminho}`
                                                            : '/images/sem-imagem.jpg'
                                                    }
                                                    alt={imovel.titulo}
                                                />

                                                <div className="trash-property-info">

                                                    <h3>{imovel.titulo}</h3>

                                                    <p>
                                                        {imovel.bairro}, {imovel.cidade}
                                                    </p>

                                                    <strong>
                                                        {Number(imovel.preco).toLocaleString('pt-BR', {
                                                            style: 'currency',
                                                            currency: 'BRL'
                                                        })}
                                                    </strong>

                                                    <div className="trash-property-actions">

                                                        <button
                                                            type="button"
                                                            className="btn-restore-property"
                                                            onClick={() => restaurarImovel(imovel.id)}
                                                            disabled={restaurandoId !== null}
                                                        >
                                                            {restaurandoId === imovel.id
                                                                ? 'Restaurando...'
                                                                : 'Restaurar'}
                                                        </button>

                                                        <button
                                                            type="button"
                                                            className="btn-delete-permanently"
                                                            onClick={() => setImovelParaExcluir(imovel)}
                                                            disabled={excluindoId !== null}
                                                        >
                                                            Excluir definitivamente
                                                        </button>

                                                    </div>

                                                </div>

                                            </article>
                                        ))}
                                        {imovelParaExcluir && (
                                            <div className="trash-modal-overlay">
                                                <div className="trash-modal delete-permanent-modal">

                                                    <h2>Excluir definitivamente?</h2>

                                                    <p>
                                                        Tem certeza de que deseja excluir permanentemente
                                                        o imóvel <strong>{imovelParaExcluir.titulo}</strong>?
                                                    </p>

                                                    <p>
                                                        Essa ação não poderá ser desfeita e as fotos também
                                                        serão removidas.
                                                    </p>

                                                    <div className="trash-property-actions">

                                                        <button
                                                            type="button"
                                                            className="btn-restore-property"
                                                            onClick={() => setImovelParaExcluir(null)}
                                                        >
                                                            Cancelar
                                                        </button>

                                                        <button
                                                            type="button"
                                                            className="btn-delete-permanently"
                                                            onClick={() => excluirPermanentemente(imovelParaExcluir.id)}
                                                            disabled={excluindoId !== null}
                                                        >
                                                            {excluindoId === imovelParaExcluir.id
                                                                ? 'Excluindo...'
                                                                : 'Confirmar exclusão'}
                                                        </button>

                                                    </div>

                                                </div>
                                            </div>
                                        )}
                                    </div>

                                ) : (
                                    <p>A lixeira está vazia.</p>
                                )}

                            </div>

                        </div>
                    </div>
                )}

            </div>
        </main>
    )
}

export default AdminProperties
