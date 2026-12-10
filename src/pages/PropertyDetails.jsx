
import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import './PropertyDetails.css'

function PropertyDetails() {
    const navigate = useNavigate()

    const { id } = useParams()

    const [imovel, setImovel] = useState(null)
    const [fotoPrincipal, setFotoPrincipal] = useState(0)
    const [fotoModal, setFotoModal] = useState(0)
    const [modalAberto, setModalAberto] = useState(false)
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
                const imovelEncontrado = dados.find(
                    item => Number(item.id) === Number(id)
                )

                setImovel(imovelEncontrado || null)
            })
            .catch(erro => {
                console.error('Erro:', erro)
            })
            .finally(() => {
                setCarregando(false)
            })
    }, [id])

    if (carregando) {
        return <p>Carregando imóvel...</p>
    }

    if (!imovel) {
        return <p>Imóvel não encontrado.</p>
    }

    const fotos = imovel.fotos || []
    function mudarFoto(direcao) {
        setFotoPrincipal(indiceAtual => {
            return (indiceAtual + direcao + fotos.length) % fotos.length
        })
    }

    return (
        <main className="property-details">
            <button
                type="button"
                className="btn-voltar"
                onClick={() => navigate(-1)}
                aria-label="Voltar"
            >
                <span className="seta-voltar">&larr;</span>
            </button>


            <section className="property-gallery">

                {fotos.length > 0 ? (
                    <>
                        {/* Galeria para desktop */}
                        <div className="desktop-gallery">
                            <div className="main-photo">
                                <img
                                    src={`http://localhost:8000/storage/${fotos[fotoPrincipal].caminho}`}
                                    alt={imovel.titulo}
                                    onClick={() => {
                                        setFotoModal(fotoPrincipal)
                                        setModalAberto(true)
                                    }}
                                />
                            </div>

                            <div className="secondary-photos">
                                {fotos.slice(1, 3).map((foto, index) => {
                                    const indiceReal = index + 1
                                    const fotosOcultas = fotos.length - 3

                                    return (
                                        <div
                                            key={foto.id}
                                            className="secondary-photo-item"
                                            onClick={() => {
                                                setFotoModal(indiceReal)
                                                setFotoPrincipal(indiceReal)
                                                setModalAberto(true)
                                            }}
                                        >
                                            <img
                                                src={`http://localhost:8000/storage/${foto.caminho}`}
                                                alt={imovel.titulo}
                                            />

                                            {index === 1 && fotosOcultas > 0 && (
                                                <div className="more-photos">
                                                    +{fotosOcultas}
                                                </div>
                                            )}
                                        </div>
                                    )
                                })}
                            </div>
                        </div>

                        {/* Galeria para celular */}
                        <div className="mobile-gallery">

                            <button
                                type="button"
                                className="gallery-arrow gallery-arrow-left"
                                onClick={() => mudarFoto(-1)}
                                aria-label="Foto anterior"
                            >
                                &#10094;
                            </button>

                            <img
                                src={`http://localhost:8000/storage/${fotos[fotoPrincipal].caminho}`}
                                alt={imovel.titulo}
                                onClick={() => {
                                    setFotoModal(fotoPrincipal)
                                    setModalAberto(true)
                                }}
                            />

                            <button
                                type="button"
                                className="gallery-arrow gallery-arrow-right"
                                onClick={() => mudarFoto(1)}
                                aria-label="Próxima foto"
                            >
                                &#10095;
                            </button>

                            <span className="gallery-counter">
                                {fotoPrincipal + 1} / {fotos.length}
                            </span>

                        </div>
                    </>
                ) : (
                    <p>Este imóvel ainda não possui fotos.</p>
                )}

            </section>

            <section className="property-info">

                <div className="property-heading">
                    <div>
                        <h1>{imovel.titulo}</h1>
                        <p>{imovel.bairro}, {imovel.cidade}</p>
                    </div>

                    <h2 className="property-detail-price">
                        {Number(imovel.preco).toLocaleString('pt-BR', {
                            style: 'currency',
                            currency: 'BRL'
                        })}

                        {imovel.finalidade === 'aluguel' && (
                            <span className="price-period">/mês</span>
                        )}
                    </h2>
                </div>

                <div className="property-features">
                    <span>{imovel.quartos} quartos</span>
                    <span>{imovel.banheiros} banheiros</span>
                    <span>{imovel.vagas} vagas</span>
                    <span>{imovel.area} m²</span>
                </div>

                <div className="property-description">
                    <h2>Sobre este imóvel</h2>
                    <p>{imovel.descricao}</p>
                </div>

                <div className="property-contact">
                    <h2>Interessou-se por este imóvel?</h2>

                    <p>
                        Nossa equipe está pronta para ajudar você
                        a encontrar seu novo lar!
                    </p>

                    <div className="contact-info">
                        <strong>Equipe Imobiliária do Parque</strong>
                        <span>(51) 99999-9999</span>
                    </div>

                    <button type="button" className="btn-whatsapp" disabled>
                        <span>◉</span> Fale pelo WhatsApp
                    </button>

                    <small>Contato demonstrativo</small>
                </div>

            </section>

            {modalAberto && fotos.length > 0 && (
                <div className="gallery-modal">

                    <button onClick={() => setModalAberto(false)}>
                        X
                    </button>

                    <img
                        src={`http://localhost:8000/storage/${fotos[fotoModal].caminho}`}
                        alt="Foto ampliada do imóvel"
                    />

                    <div className="gallery-thumbnails">
                        {fotos.map((foto, index) => (
                            <img
                                key={foto.id}
                                src={`http://localhost:8000/storage/${foto.caminho}`}
                                alt="Miniatura do imóvel"
                                onClick={() => {
                                    setFotoModal(index)
                                    setFotoPrincipal(index)
                                }}
                            />
                        ))}
                    </div>

                </div>
            )}

        </main>
    )
}

export default PropertyDetails
