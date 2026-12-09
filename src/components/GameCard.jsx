function GameCard(props) {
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
            </div>
        </div>
    );
}

export default GameCard;