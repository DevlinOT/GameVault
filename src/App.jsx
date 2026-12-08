import { Routes, Route } from 'react-router-dom';
import VaultNav from './components/VaultNav';
import Dashboard from './components/Dashboard';
import Library from './components/Library';
import AddGame from './components/AddGame';
import Statistics from './components/Statistics';
import './App.css';

function App() {
    return (
        <>
            <VaultNav />

            <div className="container mt-4">
                <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/library" element={<Library />} />
                    <Route path="/add-game" element={<AddGame />} />
                    <Route path="/statistics" element={<Statistics />} />
                </Routes>
            </div>
        </>
    );
}

export default App;