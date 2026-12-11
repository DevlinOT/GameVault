import { useState, useEffect } from 'react';
import axios from 'axios';

function Statistics() {
    const [collection, setCollection] = useState([]);
    const [randomGame, setRandomGame] = useState(null);

    useEffect(() => {
        axios.get('http://localhost:4000/api/library')
            .then((response) => {
                setCollection(response.data);
            })
            .catch((error) => {
                console.log(error);
            });
    }, []);

    const totalGames = collection.length;

    const completedGames = collection.filter(
        (entry) => entry.status === 'Completed'
    ).length;

    const playingGames = collection.filter(
        (entry) => entry.status === 'Playing'
    ).length;

    const backlogGames = collection.filter(
        (entry) => entry.status === 'Backlog'
    ).length;

    const totalHours = collection.reduce(
        (total, entry) => total + entry.hoursPlayed, 0
    );

    const ratedGames = collection.filter(
        (entry) => entry.rating > 0
    );

    const totalRating = ratedGames.reduce(
        (total, entry) => total + entry.rating, 0
    );

    const averageRating = ratedGames.length > 0
        ? (totalRating / ratedGames.length).toFixed(1)
        : 0;

    const completionPercentage = totalGames > 0
        ? Math.round((completedGames / totalGames) * 100)
        : 0;

    const pickRandomGame = () => {
        const availableGames = collection.filter(
            (entry) => entry.status === 'Backlog'
        );

        if (availableGames.length === 0) {
            alert('You have no games in your backlog');
            return;
        }

        const randomIndex = Math.floor(
            Math.random() * availableGames.length
        );

        setRandomGame(availableGames[randomIndex]);
    };

    return (
        <div>
            <h1>Statistics</h1>
            <p>View your gaming progress and collection statistics.</p>

            <div className="stats-grid">

                <div className="stat-card">
                    <h2>{totalGames}</h2>
                    <p>Total Games</p>
                </div>

                <div className="stat-card">
                    <h2>{completedGames}</h2>
                    <p>Completed Games</p>
                </div>

                <div className="stat-card">
                    <h2>{playingGames}</h2>
                    <p>Currently Playing</p>
                </div>

                <div className="stat-card">
                    <h2>{backlogGames}</h2>
                    <p>Backlog Games</p>
                </div>

                <div className="stat-card">
                    <h2>{totalHours}</h2>
                    <p>Total Hours Played</p>
                </div>

                <div className="stat-card">
                    <h2>{averageRating}/10</h2>
                    <p>Average Rating</p>
                </div>

            </div>

            <div className="completion-section">
                <h2>Collection Progress</h2>
                <p>{completionPercentage}% of games completed</p>

                <div className="completion-bar">
                    <div
                        className="completion-fill"
                        style={{ width: completionPercentage + '%' }}
                    />
                </div>
            </div>

            <div className="random-section">
                <h2>What Should I Play Next?</h2>
                <p>Let GameVault choose a game from your backlog.</p>

                <button
                    className="random-button"
                    onClick={pickRandomGame}
                >
                    Pick a Random Game
                </button>

                {randomGame && (
                    <div className="random-result">
                        {randomGame.coverImage && (
                            <img
                                src={randomGame.coverImage}
                                alt={randomGame.gameName}
                            />
                        )}

                        <h2>{randomGame.gameName}</h2>
                        <p>{randomGame.platform}</p>
                        <p>{randomGame.genre}</p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Statistics;