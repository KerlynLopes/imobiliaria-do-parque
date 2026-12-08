import './FeaturedProperties.css'
import { Link, useSearchParams } from 'react-router-dom'
import { useState, useEffect } from 'react'

function FeaturedProperties() {

    const [imoveis, setImoveis] = useState([])
    const [searchParams] = useSearchParams()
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
                {imoveisFiltrados.map((imovel) => (
                    <Link
                        to={`/imovel/${imovel.id}`}
                        className="property-card"
                        key={imovel.id}
                    >
    {imovel.fotos && imovel.fotos.length > 0 && (
        <img
            src={`http://localhost:8000/storage/${imovel.fotos[0].caminho}`}
            alt={imovel.titulo}
            className="property-image"
        />
    )}

    <h3>{imovel.titulo}</h3>
    <p>{imovel.bairro}, {imovel.cidade}</p>
                        <strong>
                            {Number(imovel.preco).toLocaleString('pt-BR', {
                                style: 'currency',
                                currency: 'BRL'
                            })}
                        </strong>
                    </Link>
                ))}
            </div>
        </section>
    )
}

export default FeaturedProperties