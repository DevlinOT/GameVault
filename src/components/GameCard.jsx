import axios from 'axios';
import { Link } from 'react-router-dom';

function GameCard(props) {

    const deleteGame = () => {
        const confirmed = window.confirm(
            'Are you sure you want to delete this game?'
        );

        if (confirmed) {
            axios.delete('http://localhost:4000/api/library/' + props.gameDetails._id)
                .then(() => {
                    props.refreshLibrary();
                })
                .catch((error) => {
                    console.log(error);
                    alert('Unable to delete game');
                });
        }
    };

    return (
        <div className="game-card">
            {props.gameDetails.coverImage && (
                <img
                    src={props.gameDetails.coverImage}
                    alt={props.gameDetails.gameName}
                    className="game-cover"
                />
            )}

            <div className="game-info">
                <h3>{props.gameDetails.gameName}</h3>
                <p>Platform: {props.gameDetails.platform}</p>
                <p>Genre: {props.gameDetails.genre}</p>
                <p>Status: {props.gameDetails.status}</p>
                <p>Rating: {props.gameDetails.rating}/10</p>
                <p>Hours played: {props.gameDetails.hoursPlayed}</p>


                <Link
                    to={'/edit-game/' + props.gameDetails._id}
                    className="edit-button"
                >
                    Edit Game
                </Link>
                <button
                    className="delete-button"
                    onClick={deleteGame}
                >
                    Delete Game
                </button>
            </div>
        </div>
    );
}

export default GameCard;