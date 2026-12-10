import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function AddGame() {
    const [gameName, setGameName] = useState('');
    const [platform, setPlatform] = useState('');
    const [genre, setGenre] = useState('');
    const [coverImage, setCoverImage] = useState('');
    const [status, setStatus] = useState('Backlog');
    const [rating, setRating] = useState(0);
    const [hoursPlayed, setHoursPlayed] = useState(0);

    const navigate = useNavigate();

    const submitGame = (e) => {
        e.preventDefault();

        const newEntry = {
            gameName,
            platform,
            genre,
            coverImage,
            status,
            rating: Number(rating),
            hoursPlayed: Number(hoursPlayed)
        };

        axios.post('http://localhost:4000/api/library', newEntry)
            .then((response) => {
                console.log(response.data);
                navigate('/library');
            })
            .catch((error) => {
                console.log(error);
                alert('Unable to add game');
            });
    };

    return (
        <div>
            <h1>Add Game</h1>
            <p>Add a new game to your collection.</p>

            <form className="game-form" onSubmit={submitGame}>

                <label>Game Name</label>
                <input
                    type="text"
                    value={gameName}
                    onChange={(e) => setGameName(e.target.value)}
                    required
                />

                <label>Platform</label>
                <select
                    value={platform}
                    onChange={(e) => setPlatform(e.target.value)}
                    required
                >
                    <option value="">Select Platform</option>
                    <option>PC</option>
                    <option>PS5</option>
                    <option>PS4</option>
                    <option>Xbox</option>
                    <option>Nintendo Switch</option>
                    <option>Other</option>
                </select>

                <label>Genre</label>
                <select
                    value={genre}
                    onChange={(e) => setGenre(e.target.value)}
                    required
                >
                    <option value="">Select Genre</option>
                    <option>Action</option>
                    <option>Adventure</option>
                    <option>RPG</option>
                    <option>JRPG</option>
                    <option>Action RPG</option>
                    <option>Sports</option>
                    <option>Shooter</option>
                    <option>Racing</option>
                    <option>Horror</option>
                    <option>Other</option>
                </select>

                <label>Cover Image URL</label>
                <input
                    type="url"
                    value={coverImage}
                    onChange={(e) => setCoverImage(e.target.value)}
                    placeholder="https://..."
                />

                <label>Status</label>
                <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                >
                    <option>Backlog</option>
                    <option>Playing</option>
                    <option>Completed</option>
                    <option>Dropped</option>
                </select>

                <label>Rating (0-10)</label>
                <input
                    type="number"
                    min="0"
                    max="10"
                    value={rating}
                    onChange={(e) => setRating(e.target.value)}
                    required
                />

                <label>Hours Played</label>
                <input
                    type="number"
                    min="0"
                    value={hoursPlayed}
                    onChange={(e) => setHoursPlayed(e.target.value)}
                    required
                />

                <button type="submit">Add Game</button>

            </form>
        </div>
    );
}

export default AddGame;