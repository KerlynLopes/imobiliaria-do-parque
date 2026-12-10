
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import './AdminPropertyCarousel.css'

function AdminPropertyCarousel({ busca }) {

    const [imoveis, setImoveis] = useState([])
    const [paginaAtual, setPaginaAtual] = useState(1)

    // Volta para a primeira página quando o termo de busca muda
    useEffect(() => {
        setPaginaAtual(1)
    }, [busca])

    // Busca os imóveis cadastrados na API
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

    // Filtra os imóveis pelo título, cidade ou bairro
    const imoveisFiltrados = imoveis.filter(imovel => {
        const termo = busca.toLowerCase().trim()

        return (
            imovel.titulo?.toLowerCase().includes(termo) ||
            imovel.cidade?.toLowerCase().includes(termo) ||
            imovel.bairro?.toLowerCase().includes(termo)
        )
    })

    // Define a quantidade de imóveis exibidos por página
    const imoveisPorPagina = 9

    const inicio = (paginaAtual - 1) * imoveisPorPagina

    // Separa os imóveis correspondentes à página atual
    const imoveisVisiveis = imoveisFiltrados.slice(
        inicio,
        inicio + imoveisPorPagina
    )

    const totalPaginas = Math.ceil(
        imoveisFiltrados.length / imoveisPorPagina
    )

    return (
        <section className="admin-property-carousel">

            <div className="admin-property-list">

                {imoveisVisiveis.length > 0 ? (
                    imoveisVisiveis.map(imovel => {

                        // Prioriza a foto principal; se não houver, utiliza a primeira disponível
                        const fotoPrincipal =
                            imovel.fotos?.find(foto => foto.principal) ||
                            imovel.fotos?.[0]

                        const imagem = fotoPrincipal
                            ? `http://127.0.0.1:8000/storage/${fotoPrincipal.caminho}`
                            : '/images/sem-imagem.jpg'

                        return (
                            <article
                                className="admin-property-card"
                                key={imovel.id}
                            >

                                <img
                                    src={imagem}
                                    alt={imovel.titulo}
                                />

                                <div className="admin-property-info">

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

                                    <div className="admin-property-buttons">

                                        <Link
                                            to={`/admin/imoveis/editar/${imovel.id}`}
                                            className="btn-edit"
                                        >
                                            Editar
                                        </Link>

                                    </div>

                                </div>

                            </article>
                        )
                    })
                ) : (
                    <p>Nenhum imóvel encontrado.</p>
                )}

            </div>

            {/* Controles de navegação entre as páginas de imóveis */}
            {totalPaginas > 1 && (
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
