
import './SearchFilters.css'
import { useSearchParams } from 'react-router-dom'
import { useState, useEffect } from 'react'

function SearchFilters() {
    const [searchParams, setSearchParams] = useSearchParams()

    const [filtros, setFiltros] = useState({
        finalidade: '',
        cidade: '',
        bairro: '',
        tipo: '',
        precoMinimo: '',
        precoMaximo: '',
        quartos: '',
        banheiros: '',
        vagas: ''
    })

    const [avisos, setAvisos] = useState({})

    // Sincroniza os campos do formulário com os parâmetros presentes na URL
    useEffect(() => {
        setFiltros({
            finalidade: searchParams.get('finalidade') || '',
            cidade: searchParams.get('cidade') || '',
            bairro: searchParams.get('bairro') || '',
            tipo: searchParams.get('tipo') || '',
            precoMinimo: searchParams.get('precoMinimo') || '',
            precoMaximo: searchParams.get('precoMaximo') || '',
            quartos: searchParams.get('quartos') || '',
            banheiros: searchParams.get('banheiros') || '',
            vagas: searchParams.get('vagas') || ''
        })
    }, [searchParams])


    // Atualiza os campos e aplica validações conforme o tipo de informação
    function atualizarFiltro(event) {
        const { name, value } = event.target

        let valor = value

        // Permite apenas letras, números e espaços nos campos de cidade e bairro
        if (name === 'cidade' || name === 'bairro') {
            const valorPermitido = value.replace(/[^a-zA-ZÀ-ÿ0-9\s]/g, '')

            setAvisos({
                ...avisos,
                [name]: valorPermitido !== value
                    ? 'Não são permitidos caracteres especiais.'
                    : ''
            })

            valor = valorPermitido.slice(0, 50)
        }

        // Permite apenas números nos campos de preço, limitados a 9 dígitos
        if (name === 'precoMinimo' || name === 'precoMaximo') {
            valor = value.replace(/\D/g, '').slice(0, 9)
        }

        setFiltros({
            ...filtros,
            [name]: valor
        })
    }

    // Monta os parâmetros de busca e atualiza a URL com os filtros preenchidos
    function buscarImoveis() {
        const parametros = {}

        Object.entries(filtros).forEach(([campo, valor]) => {
            if (valor.trim() !== '') {
                parametros[campo] = valor.trim()
            }
        })

        setSearchParams(parametros)
    }

    // Limpa todos os campos e remove os parâmetros de busca da URL
    function limparFiltros() {
        setFiltros({
            finalidade: '',
            cidade: '',
            bairro: '',
            tipo: '',
            precoMinimo: '',
            precoMaximo: '',
            quartos: '',
            banheiros: '',
            vagas: ''
        })

        setSearchParams({})
    }

    return (
        <section className="search-filters">
            <div className="filters-container">

                <div className="filter-group">
                    <label htmlFor="finalidade">Finalidade</label>
                    <select id="finalidade" name="finalidade" value={filtros.finalidade} onChange={atualizarFiltro}>
                        <option value="">Todas</option>
                        <option value="venda">Comprar</option>
                        <option value="aluguel">Alugar</option>
                    </select>
                </div>

                <div className="filter-group">
                    <label htmlFor="cidade">Cidade</label>
                    <input type="text" id="cidade" name="cidade" maxLength={50} value={filtros.cidade} onChange={atualizarFiltro} placeholder="Digite a cidade" />
                    {avisos.cidade && (
                        <span className="filter-warning">
                            {avisos.cidade}
                        </span>
                    )}
                </div>

                <div className="filter-group">
                    <label htmlFor="bairro">Bairro</label>
                    <input type="text" id="bairro" name="bairro" maxLength={50} value={filtros.bairro} onChange={atualizarFiltro} placeholder="Digite o bairro" />
                    {avisos.bairro && (
                        <span className="filter-warning">
                            {avisos.bairro}
                        </span>
                    )}
                </div>

                <div className="filter-group">
                    <label htmlFor="tipo">Tipo de imóvel</label>
                    <select id="tipo" name="tipo" value={filtros.tipo} onChange={atualizarFiltro}>
                        <option value="">Todos</option>
                        <option value="casa">Casa</option>
                        <option value="apartamento">Apartamento</option>
                        <option value="sitio">Sítio</option>
                    </select>
                </div>

                <div className="filter-group">
                    <label htmlFor="precoMinimo">Preço mínimo</label>
                    <input type="number" id="precoMinimo" name="precoMinimo" min="0" max="999999999" maxLength={9} value={filtros.precoMinimo} onChange={atualizarFiltro} placeholder="R$ mínimo" />
                </div>

                <div className="filter-group">
                    <label htmlFor="precoMaximo">Preço máximo</label>
                    <input type="number" id="precoMaximo" name="precoMaximo" min="0" max="999999999" maxLength={9} value={filtros.precoMaximo} onChange={atualizarFiltro} placeholder="R$ máximo" />
                </div>

                <div className="filter-group">
                    <label htmlFor="quartos">Quartos</label>
                    <select id="quartos" name="quartos" value={filtros.quartos} onChange={atualizarFiltro}>
                        <option value="">Qualquer</option>
                        <option value="1">1+</option>
                        <option value="2">2+</option>
                        <option value="3">3+</option>
                        <option value="4">4+</option>
                    </select>
                </div>

                <div className="filter-group">
                    <label htmlFor="banheiros">Banheiros</label>
                    <select id="banheiros" name="banheiros" value={filtros.banheiros} onChange={atualizarFiltro}>
                        <option value="">Qualquer</option>
                        <option value="1">1+</option>
                        <option value="2">2+</option>
                        <option value="3">3+</option>
                        <option value="4">4+</option>
                    </select>
                </div>

                <div className="filter-group">
                    <label htmlFor="vagas">Vagas de garagem</label>
                    <select id="vagas" name="vagas" value={filtros.vagas} onChange={atualizarFiltro}>
                        <option value="">Qualquer</option>
                        <option value="1">1+</option>
                        <option value="2">2+</option>
                        <option value="3">3+</option>
                        <option value="4">4+</option>
                    </select>
                </div>

                <button type="button" onClick={buscarImoveis}>
                    Buscar imóveis
                </button>

                <button type="button" className="clear-filters" onClick={limparFiltros}>
                    Limpar filtros
                </button>

            </div>
        </section>
    )
}

export default SearchFilters
