import './FeaturedProperties.css'
import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'

function FeaturedProperties() {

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

    return (
        <section className="featured-properties">
            <h2>Imóveis em destaque</h2>
            <div className="properties-list">
                {imoveis.map((imovel) => (
                    <Link
                        to={`/imovel/${imovel.id}`}
                        className="property-card"
                        key={imovel.id}
                    >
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