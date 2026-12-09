
import './Header.css'
import { Link } from 'react-router-dom'

function Header() {
    return (
        <header className="header">
            <h1>
                <Link to="/" className="logo-link">
                    Imobiliária do Parque
                </Link>
            </h1>

            <nav>
                <ul>
                    <li>
                        <Link to="/">Início</Link>
                    </li>

                    <li>
                        <Link to="/?finalidade=venda">Comprar</Link>
                    </li>

                    <li>
                        <Link to="/?finalidade=aluguel">Alugar</Link>
                    </li>

                    <li>
                        <a href="#contato">Contato</a>
                    </li>
                </ul>
            </nav>
        </header>
    )
}

export default Header
