
import { useState, useEffect } from 'react'
import './AdminPropertyCarousel.css'

function AdminPropertyCarousel() {

    const [imoveis, setImoveis] = useState([])

    useEffect(() => {
        fetch('http://127.0.0.1:8000/api/imoveis')
            .then(response => {
                if (!response.ok) {
                    throw new Error('Erro ao buscar imóveis')
                }

                return response.json()
            })
            .then(dados => {
                setImoveis(dados)
            })
            .catch(erro => {
                console.error('Erro:', erro)
            })
    }, [])

    const [paginaAtual, setPaginaAtual] = useState(1)

    const imoveisPorPagina = 9

    const inicio = (paginaAtual - 1) * imoveisPorPagina

    const imoveisVisiveis = imoveis.slice(
        inicio,
        inicio + imoveisPorPagina
    )

    const totalPaginas = Math.ceil(
        imoveis.length / imoveisPorPagina
    )

    function excluirImovel(id) {
    const confirmar = window.confirm(
        'Tem certeza que deseja excluir este imóvel?'
    )

    if (confirmar) {
        fetch(`http://127.0.0.1:8000/api/imoveis/${id}`, {
            method: 'DELETE',
            headers: {
                'Accept': 'application/json'
            }
        })
            .then(response => {
                if (!response.ok) {
                    throw new Error('Erro ao excluir imóvel')
                }

                setImoveis(imoveis.filter(imovel => imovel.id !== id))
            })
            .catch(erro => {
                console.error('Erro:', erro)
                alert('Não foi possível excluir o imóvel.')
            })
    }
}

    return (
        <section className="admin-property-carousel">
            <h2>Imóveis cadastrados</h2>

            <div className="admin-property-list">
                {imoveisVisiveis.map((imovel) => (
                    <article className="admin-property-card" key={imovel.id}>
                        <img src={imovel.imagem} alt={imovel.titulo} />

                        <div className="admin-property-info">
                            <h3>{imovel.titulo}</h3>
                            <p>{imovel.bairro}, {imovel.cidade}</p>
                            <strong>
                                {Number(imovel.preco).toLocaleString('pt-BR', {
                                    style: 'currency',
                                    currency: 'BRL'
                                })}
                            </strong>

                            <div className="admin-property-buttons">
                                <button type="button" className="btn-edit">
                                    Editar
                                </button>

                                <button
                                    type="button"
                                    className="btn-delete"
                                    onClick={() => excluirImovel(imovel.id)}
                                >
                                    Excluir
                                </button>
                            </div>
                        </div>
                    </article>
                ))}
            </div>

            {totalPaginas > 0 && (
                <div className="pagination">
                    <button
                        onClick={() => setPaginaAtual(paginaAtual - 1)}
                        disabled={paginaAtual === 1}
                    >
                        Anterior
                    </button>

                    <span>
                        Página {paginaAtual} de {totalPaginas}
                    </span>

                    <button
                        onClick={() => setPaginaAtual(paginaAtual + 1)}
                        disabled={paginaAtual === totalPaginas}
                    >
                        Próxima
                    </button>
                </div>
            )}
        </section>
    )
}

export default AdminPropertyCarousel
