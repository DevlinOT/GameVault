import { Link } from 'react-router-dom';

function VaultNav() {
    return (
        <nav className="vault-nav">
            <h2>GameVault</h2>

            <div className="nav-links">
                <Link to="/">Home</Link>
                <Link to="/library">My Library</Link>
                <Link to="/add-game">Add Game</Link>
                <Link to="/statistics">Statistics</Link>
            </div>
        </nav>
    );
}

export default VaultNav;