
import './FeaturedProperties.css'
import { Link, useSearchParams } from 'react-router-dom'
import { useState, useEffect } from 'react'

function FeaturedProperties() {

    const [imoveis, setImoveis] = useState([])
    const [searchParams] = useSearchParams()

    // Recupera os critérios de busca enviados pela URL
    const finalidade = searchParams.get('finalidade')
    const cidade = searchParams.get('cidade')

    const titulo = finalidade === 'venda'
        ? 'Imóveis à venda'
        : finalidade === 'aluguel'
            ? 'Imóveis para alugar'
            : 'Imóveis em destaque'

    const tituloFinal = cidade
        ? `${titulo} em ${cidade}`
        : titulo

    const bairro = searchParams.get('bairro')
    const tipo = searchParams.get('tipo')
    const precoMinimo = searchParams.get('precoMinimo')
    const precoMaximo = searchParams.get('precoMaximo')
    const quartos = searchParams.get('quartos')
    const banheiros = searchParams.get('banheiros')
    const vagas = searchParams.get('vagas')

    // Filtra os imóveis de acordo com os critérios selecionados pelo usuário
    const imoveisFiltrados = imoveis.filter(imovel => {
        const correspondeFinalidade = !finalidade ||
            imovel.finalidade === finalidade

        const correspondeCidade = !cidade ||
            imovel.cidade.toLowerCase().includes(cidade.toLowerCase())

        const correspondeBairro = !bairro ||
            imovel.bairro.toLowerCase().includes(bairro.toLowerCase())

        const correspondeTipo = !tipo ||
            imovel.tipo.toLowerCase() === tipo.toLowerCase()

        const correspondePrecoMinimo = !precoMinimo ||
            Number(imovel.preco) >= Number(precoMinimo)

        const correspondePrecoMaximo = !precoMaximo ||
            Number(imovel.preco) <= Number(precoMaximo)

        const correspondeQuartos = !quartos ||
            Number(imovel.quartos) >= Number(quartos)

        const correspondeBanheiros = !banheiros ||
            Number(imovel.banheiros) >= Number(banheiros)

        const correspondeVagas = !vagas ||
            Number(imovel.vagas) >= Number(vagas)

        return correspondeFinalidade &&
            correspondeCidade &&
            correspondeBairro &&
            correspondeTipo &&
            correspondePrecoMinimo &&
            correspondePrecoMaximo &&
            correspondeQuartos &&
            correspondeBanheiros &&
            correspondeVagas
    })

    // Busca os imóveis e suas fotos na API do Laravel ao carregar o componente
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

    const [fotosAtuais, setFotosAtuais] = useState({})

    // Atualiza a foto exibida no card, avançando ou voltando na galeria
    function mudarFoto(e, imovelId, direcao, totalFotos) {
        e.preventDefault()
        e.stopPropagation()

        setFotosAtuais(fotos => {
            const indicePrincipal = imoveis
                .find(imovel => imovel.id === imovelId)
                ?.fotos?.findIndex(foto => foto.principal) ?? -1

            const indiceAtual = fotos[imovelId] ??
                (indicePrincipal >= 0 ? indicePrincipal : 0)

            return {
                ...fotos,
                [imovelId]: (indiceAtual + direcao + totalFotos) % totalFotos
            }
        })
    }

    return (
        <section className="featured-properties">
            {imoveisFiltrados.length === 0 && (
                <p className="no-properties">
                    Não encontramos imóveis com esses critérios.
                    Tente ajustar sua busca.
                </p>
            )}

            <h2>{tituloFinal}</h2>

            <div className="properties-list">
                {imoveisFiltrados.map((imovel) => {
                    const fotos = imovel.fotos || []

                    // Define a foto principal como primeira imagem do card
                    const indicePrincipal = fotos.findIndex(foto => foto.principal)

                    const indiceInicial = indicePrincipal >= 0
                        ? indicePrincipal
                        : 0

                    const indiceFoto = fotosAtuais[imovel.id] ?? indiceInicial

                    return (
                        <div className="property-card" key={imovel.id}>

                            <div className="property-card-image">

                                <Link to={`/imovel/${imovel.id}`}>
                                    {fotos.length > 0 && (
                                        <img
                                            src={`http://localhost:8000/storage/${fotos[indiceFoto].caminho}`}
                                            alt={imovel.titulo}
                                            className="property-image"
                                        />
                                    )}
                                </Link>

                                {fotos.length > 1 && (
                                    <>
                                        <button
                                            type="button"
                                            className="card-gallery-arrow card-arrow-left"
                                            onClick={e => mudarFoto(e, imovel.id, -1, fotos.length)}
                                            aria-label="Foto anterior"
                                        >
                                            <span>❮</span>
                                        </button>

                                        <button
                                            type="button"
                                            className="card-gallery-arrow card-arrow-right"
                                            onClick={e => mudarFoto(e, imovel.id, 1, fotos.length)}
                                            aria-label="Próxima foto"
                                        >
                                            <span>❯</span>
                                        </button>
                                    </>
                                )}
                            </div>

                            <Link
                                to={`/imovel/${imovel.id}`}
                                className="property-card-link"
                            >
                                <h3>{imovel.titulo}</h3>
                                <p>{imovel.bairro}, {imovel.cidade}</p>

                                <strong className="property-price">
                                    {Number(imovel.preco).toLocaleString('pt-BR', {
                                        style: 'currency',
                                        currency: 'BRL'
                                    })}

                                    {imovel.finalidade === 'aluguel' && (
                                        <span className="price-period">/mês</span>
                                    )}
                                </strong>
                            </Link>

                        </div>
                    )
                })}
            </div>
        </section>
    )
}

export default FeaturedProperties
