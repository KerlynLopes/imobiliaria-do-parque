
import './AdminPropertyForm.css'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function AdminPropertyForm() {
    const navigate = useNavigate()

    const [salvando, setSalvando] = useState(false)
    const [fotos, setFotos] = useState([])
    const [fotoPrincipal, setFotoPrincipal] = useState(null)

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

    function validarCampo(e) {
        const campo = e.target

        if (campo.validity.rangeUnderflow) {
            campo.setCustomValidity('Informe um valor maior que zero.')
        } else if (campo.validity.rangeOverflow) {
            campo.setCustomValidity('O valor máximo permitido é 10.')
        } else if (campo.validity.stepMismatch) {
            campo.setCustomValidity('Informe um número inteiro.')
        } else {
            campo.setCustomValidity('')
        }
    }

    function selecionarFotos(e) {
        const arquivos = Array.from(e.target.files)

        const novasFotos = arquivos.map(arquivo => ({
            id: `${Date.now()}-${Math.random()}`,
            arquivo: arquivo,
            preview: URL.createObjectURL(arquivo)
        }))

        setFotos(fotosAtuais => {
            const atualizadas = [...fotosAtuais, ...novasFotos]

            if (!fotoPrincipal && atualizadas.length > 0) {
                setFotoPrincipal(atualizadas[0].id)
            }

            return atualizadas
        })

        // Permite selecionar novamente o mesmo arquivo
        e.target.value = ''
    }

    function cadastrarImovel(e) {
        e.preventDefault()

        if (salvando) return

        setSalvando(true)

        const formulario = new FormData()

        Object.entries(imovel).forEach(([chave, valor]) => {
            formulario.append(chave, valor)
        })

        fotos.forEach((foto, index) => {
            formulario.append('fotos[]', foto.arquivo)

            if (foto.id === fotoPrincipal) {
                formulario.append('foto_principal', index)
            }
        })

        fetch('http://localhost:8000/sanctum/csrf-cookie', {
            method: 'GET',
            credentials: 'include'
        })
            .then(() => {
                const cookie = document.cookie
                    .split('; ')
                    .find(linha => linha.startsWith('XSRF-TOKEN='))

                const token = cookie
                    ? decodeURIComponent(cookie.split('=').slice(1).join('='))
                    : ''

                return fetch('http://localhost:8000/api/imoveis', {
                    method: 'POST',
                    credentials: 'include',
                    headers: {
                        'Accept': 'application/json',
                        'X-XSRF-TOKEN': token
                    },
                    body: formulario
                })
            })
            .then(response => {
                if (!response.ok) {
                    return response.json().then(erro => {
                        console.error('Erros de validação:', erro)
                        throw new Error('Erro ao cadastrar imóvel')
                    })
                }

                return response.json()
            })
            .then(dados => {
                console.log('Imóvel cadastrado:', dados)

                alert('Imóvel cadastrado com sucesso!')

                setImovel({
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

                fotos.forEach(foto => URL.revokeObjectURL(foto.preview))

                setFotos([])
                setFotoPrincipal(null)
            })
            .catch(erro => {
                console.error('Erro:', erro)
                alert('Não foi possível cadastrar o imóvel.')
            })
            .finally(() => {
                setSalvando(false)
            })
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

                <h1>Cadastrar imóvel</h1>
                <p>Preencha as informações para anunciar um novo imóvel.</p>

                <section className="property-form-section">
                    <h2>Informações do imóvel</h2>

                    <form onSubmit={cadastrarImovel}>

                        <div className="form-group">
                            <label htmlFor="titulo">Título do anúncio</label>
                            <input
                                type="text"
                                id="titulo"
                                placeholder="Ex: Casa moderna com piscina"
                                maxLength={100}
                                value={imovel.titulo}
                                onChange={(e) => setImovel({ ...imovel, titulo: e.target.value })}
                            />
                            <small className="character-counter">
                                {imovel.titulo.length}/100 caracteres
                            </small>
                        </div>

                        <div className="form-group">
                            <label htmlFor="tipo">Tipo de imóvel</label>
                            <select
                                id="tipo"
                                value={imovel.tipo}
                                onChange={(e) => setImovel({ ...imovel, tipo: e.target.value })}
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
                                value={imovel.finalidade}
                                onChange={(e) => setImovel({ ...imovel, finalidade: e.target.value })}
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
                                placeholder="Ex: 450000"
                                min="0.01"
                                max="100000000"
                                step="0.01"
                                value={imovel.preco}
                                onChange={(e) => setImovel({ ...imovel, preco: e.target.value })}
                                onInvalid={validarCampo}
                                onInput={(e) => e.target.setCustomValidity('')}
                            />
                        </div>

                        <section className="property-form-section">
                            <h2>Localização</h2>

                            <div className="form-group">
                                <label htmlFor="cidade">Cidade</label>
                                <input
                                    type="text"
                                    id="cidade"
                                    placeholder="Ex: Porto Alegre"
                                    value={imovel.cidade}
                                    onChange={(e) => setImovel({ ...imovel, cidade: e.target.value })}
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="bairro">Bairro</label>
                                <input
                                    type="text"
                                    id="bairro"
                                    placeholder="Ex: Centro"
                                    value={imovel.bairro}
                                    onChange={(e) => setImovel({ ...imovel, bairro: e.target.value })}
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="endereco">Endereço</label>
                                <input
                                    type="text"
                                    id="endereco"
                                    placeholder="Rua, número e complemento"
                                    value={imovel.endereco}
                                    onChange={(e) => setImovel({ ...imovel, endereco: e.target.value })}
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
                                    min="0"
                                    max="10"
                                    step="1"
                                    placeholder="Ex: 3"
                                    value={imovel.quartos}
                                    onChange={(e) => setImovel({ ...imovel, quartos: e.target.value })}
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="banheiros">Banheiros</label>
                                <input
                                    type="number"
                                    id="banheiros"
                                    min="0"
                                    max="10"
                                    step="1"
                                    placeholder="Ex: 2"
                                    value={imovel.banheiros}
                                    onChange={(e) => setImovel({ ...imovel, banheiros: e.target.value })}
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="area">Área (m²)</label>
                                <input
                                    type="number"
                                    id="area"
                                    min="0.01"
                                    max="100000"
                                    step="0.01"
                                    placeholder="Ex: 120"
                                    value={imovel.area}
                                    onChange={(e) => setImovel({ ...imovel, area: e.target.value })}
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="vagas">Vagas de garagem</label>
                                <input
                                    type="number"
                                    id="vagas"
                                    min="0"
                                    max="10"
                                    step="1"
                                    placeholder="Ex: 2"
                                    value={imovel.vagas}
                                    onChange={(e) => setImovel({ ...imovel, vagas: e.target.value })}
                                />
                            </div>
                        </section>

                        <section className="property-form-section">
                            <h2>Descrição e fotos</h2>

                            <div className="form-group">
                                <label htmlFor="descricao">Descrição do imóvel</label>
                                <textarea
                                    id="descricao"
                                    rows="5"
                                    placeholder="Descreva os detalhes e diferenciais do imóvel..."
                                    maxLength={1000}
                                    value={imovel.descricao}
                                    onChange={(e) => setImovel({ ...imovel, descricao: e.target.value })}
                                />
                                <small className="character-counter">
                                    {imovel.descricao.length}/1000 caracteres
                                </small>
                            </div>

                            <div className="form-group">
                                <label htmlFor="fotos-imovel">Fotos do imóvel</label>

                                <input
                                    type="file"
                                    id="fotos-imovel"
                                    accept="image/jpeg,image/png,image/webp"
                                    multiple
                                    onChange={selecionarFotos}
                                />

                                <small className="character-counter">
                                    Você pode selecionar várias fotos de uma só vez.
                                </small>

                                <div className="photo-preview-grid">
                                    {fotos.map((foto) => (
                                        <div className="photo-preview-card" key={foto.id}>

                                            <img
                                                src={foto.preview}
                                                alt="Pré-visualização do imóvel"
                                            />

                                            {fotoPrincipal === foto.id && (
                                                <span className="photo-main-badge">
                                                    Foto principal
                                                </span>
                                            )}

                                            <button
                                                type="button"
                                                className="btn-set-main-photo"
                                                onClick={() => setFotoPrincipal(foto.id)}
                                                disabled={fotoPrincipal === foto.id}
                                            >
                                                {fotoPrincipal === foto.id
                                                    ? 'Principal'
                                                    : 'Definir como principal'}
                                            </button>

                                            <button
                                                type="button"
                                                className="btn-remove-photo"
                                                onClick={() => {
                                                    URL.revokeObjectURL(foto.preview)

                                                    setFotos(fotosAtuais =>
                                                        fotosAtuais.filter(item => item.id !== foto.id)
                                                    )

                                                    if (fotoPrincipal === foto.id) {
                                                        const restante = fotos.filter(
                                                            item => item.id !== foto.id
                                                        )

                                                        setFotoPrincipal(restante[0]?.id || null)
                                                    }
                                                }}
                                            >
                                                Remover foto
                                            </button>

                                        </div>
                                    ))}
                                </div>
                            </div>
                        </section>

                        <button
                            type="submit"
                            className="btn-save-property"
                            disabled={salvando}
                        >
                            {salvando ? 'Cadastrando...' : 'Cadastrar imóvel'}
                        </button>

                    </form>
                </section>
            </div>
        </main>
    )
}

export default AdminPropertyForm
