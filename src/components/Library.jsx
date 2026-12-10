import { useState, useEffect } from 'react';
import axios from 'axios';
import GameGrid from './GameGrid';

function Library() {
    const [collection, setCollection] = useState([]);
    const [search, setSearch] = useState('');
    const [platformFilter, setPlatformFilter] = useState('All');
    const [statusFilter, setStatusFilter] = useState('All');
    const [sortOrder, setSortOrder] = useState('Default');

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

    let filteredCollection = collection.filter((entry) =>
        entry.gameName.toLowerCase().includes(search.toLowerCase())
    );

    if (platformFilter !== 'All') {
        filteredCollection = filteredCollection.filter(
            (entry) => entry.platform === platformFilter
        );
    }

    if (statusFilter !== 'All') {
        filteredCollection = filteredCollection.filter(
            (entry) => entry.status === statusFilter
        );
    }

    if (sortOrder === 'Rating') {
        filteredCollection.sort((a, b) => b.rating - a.rating);
    }

    if (sortOrder === 'Hours') {
        filteredCollection.sort((a, b) => b.hoursPlayed - a.hoursPlayed);
    }

    if (sortOrder === 'Alphabetical') {
        filteredCollection.sort((a, b) =>
            a.gameName.localeCompare(b.gameName)
        );
    }

    return (
        <div>
            <h1>My Library</h1>
            <p>Browse your video game collection.</p>

            <div className="library-controls">
                <input
                    type="text"
                    placeholder="Search games..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <select
                    value={platformFilter}
                    onChange={(e) => setPlatformFilter(e.target.value)}
                >
                    <option value="All">All Platforms</option>
                    <option>PC</option>
                    <option>PS5</option>
                    <option>PS4</option>
                    <option>Xbox</option>
                    <option>Nintendo Switch</option>
                    <option>Other</option>
                </select>

                <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                >
                    <option value="All">All Statuses</option>
                    <option>Backlog</option>
                    <option>Playing</option>
                    <option>Completed</option>
                    <option>Dropped</option>
                </select>

                <select
                    value={sortOrder}
                    onChange={(e) => setSortOrder(e.target.value)}
                >
                    <option value="Default">Sort By</option>
                    <option value="Rating">Highest Rating</option>
                    <option value="Hours">Most Played</option>
                    <option value="Alphabetical">Alphabetical</option>
                </select>
            </div>

            <p>
                Showing {filteredCollection.length} of {collection.length} games
            </p>

            {filteredCollection.length === 0 && (
                <p>No games found.</p>
            )}

            <GameGrid
                collection={filteredCollection}
                refreshLibrary={refreshLibrary}
            />
        </div>
    );
}

export default Library;