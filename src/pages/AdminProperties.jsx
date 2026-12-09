
import { useState } from 'react'
import { Link } from 'react-router-dom'
import AdminPropertyCarousel from '../components/AdminPropertyCarousel'
import './AdminProperties.css'

function AdminProperties() {

    const [busca, setBusca] = useState('')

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

            </div>
        </main>
    )
}

export default AdminProperties
