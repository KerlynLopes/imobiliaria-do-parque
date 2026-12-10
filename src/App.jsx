
// Componentes utilizados na página inicial e no layout público
import Header from './components/Header'
import Hero from './components/Hero'
import SearchFilters from './components/SearchFilters'
import FeaturedProperties from './components/FeaturedProperties'
import Footer from './components/Footer'

// Recursos do React Router para configurar a navegação entre páginas
import { Routes, Route, Outlet } from 'react-router-dom'

// Páginas da área administrativa e de detalhes dos imóveis
import AdminLogin from './pages/AdminLogin'
import PropertyDetails from './pages/PropertyDetails'
import AdminPropertyForm from './pages/AdminPropertyForm'
import AdminProperties from './pages/AdminProperties'
import AdminPropertyEdit from './pages/AdminPropertyEdit'


// Layout compartilhado pelas páginas públicas do site
// O Outlet renderiza o conteúdo da rota selecionada entre o Header e o Footer
function LayoutPublico() {
    return (
        <>
            <Header />
            <Outlet />
            <Footer />
        </>
    )
}


// Componente principal da aplicação, responsável por definir as rotas
function App() {
    return (
        <Routes>
            {/* Rotas da área administrativa: acesso, cadastro, listagem e edição de imóveis */}
            <Route path="/admin" element={<AdminLogin />} />
            <Route path="/admin/imoveis/novo" element={<AdminPropertyForm />} />
            <Route path="/admin/imoveis" element={<AdminProperties />} />
            <Route path="/admin/imoveis/editar/:id" element={<AdminPropertyEdit />} />

            {/* Rotas públicas: compartilham o mesmo Header e Footer */}
            <Route element={<LayoutPublico />}>
                
                {/* Página inicial: apresentação, filtros de busca e imóveis em destaque */}
                <Route
                    path="/"
                    element={
                        <>
                            <Hero />
                            <SearchFilters />
                            <FeaturedProperties />
                        </>
                    }
                />

                {/* Página com informações detalhadas de um imóvel específico */}
                {/* O parâmetro :id identifica qual imóvel deve ser exibido */}
                <Route
                    path="/imovel/:id"
                    element={<PropertyDetails />}
                />
            </Route>
        </Routes>
    )
}

// Exporta o componente principal para ser utilizado na aplicação
export default App
