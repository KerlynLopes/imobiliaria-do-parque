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
                    <li><a href="#">Início</a></li>
                    <li><a href="#">Comprar</a></li>
                    <li><a href="#">Alugar</a></li>
                    <li><a href="#">Contato</a></li>
                </ul>
            </nav>
        </header>
    )
}

export default Header