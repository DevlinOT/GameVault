import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

function EditGame() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [gameName, setGameName] = useState('');
    const [platform, setPlatform] = useState('');
    const [genre, setGenre] = useState('');
    const [coverImage, setCoverImage] = useState('');
    const [status, setStatus] = useState('Backlog');
    const [rating, setRating] = useState(0);
    const [hoursPlayed, setHoursPlayed] = useState(0);
    const [loaded, setLoaded] = useState(false);
    const [loadError, setLoadError] = useState(false);

    useEffect(() => {
        axios.get('http://localhost:4000/api/library/' + id)
            .then((response) => {
                setGameName(response.data.gameName);
                setPlatform(response.data.platform);
                setGenre(response.data.genre);
                setCoverImage(response.data.coverImage || '');
                setStatus(response.data.status);
                setRating(response.data.rating);
                setHoursPlayed(response.data.hoursPlayed);
                setLoaded(true);
            })
            .catch((error) => {
                console.log(error);
                setLoadError(true);
            });
    }, [id]);

    const updateGame = (e) => {
        e.preventDefault();

        const updatedEntry = {
            gameName,
            platform,
            genre,
            coverImage,
            status,
            rating: Number(rating),
            hoursPlayed: Number(hoursPlayed)
        };

        axios.put('http://localhost:4000/api/library/' + id, updatedEntry)
            .then(() => {
                navigate('/library');
            })
            .catch((error) => {
                console.log(error);
                alert('Unable to update game');
            });
    };

    if (loadError) {
        return <p>Unable to retrieve game.</p>;
    }

    if (!loaded) {
        return <p>Loading game...</p>;
    }

    return (
        <div>
            <h1>Edit Game</h1>
            <p>Update your game information.</p>

            <form className="game-form" onSubmit={updateGame}>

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

                <button type="submit">Save Changes</button>

            </form>
        </div>
    );
}

export default EditGame;