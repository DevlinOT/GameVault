import GameCard from './GameCard';

function GameGrid(props) {
    return (
        <div className="game-grid">
            {props.collection.map((entry) => (
                <GameCard
                    gameDetails={entry}
                    key={entry._id}
                    refreshLibrary={props.refreshLibrary}
                />
            ))}
        </div>
    );
}

export default GameGrid;