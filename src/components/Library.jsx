import { useState, useEffect } from 'react';
import axios from 'axios';
import GameGrid from './GameGrid';

function Library() {
    const [collection, setCollection] = useState([]);

    const refreshLibrary = () => {
        axios.get('http://localhost:4000/api/library')
            .then((response) => {
                setCollection(response.data);
            })
            .catch((error) => {
                console.log(error);
            });
    };

    useEffect(() => {
        refreshLibrary();
    }, []);

    return (
        <div>
            <h1>My Library</h1>
            <p>Browse your video game collection.</p>
            <p>Total games: {collection.length}</p>

            <GameGrid
                collection={collection}
                refreshLibrary={refreshLibrary}
            />
        </div>
    );
}

export default Library;