const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const vaultServer = express();
const serverPort = 4000;

vaultServer.use(cors());

vaultServer.use(bodyParser.urlencoded({extended: true}));
vaultServer.use(bodyParser.json());

vaultServer.get('/', (req, res) => {
    res.send('GameVault server is running');
});

vaultServer.get('/api/library', (req, res) => {
    const vaultCollection = [
        {
            gameName: "Elden Ring",
            platform: "PS5",
            genre: "Action RPG",
            status: "Completed",
            rating: 10,
            hoursPlayed: 120
        },
        {
            gameName: "Final Fantasy X",
            platform: "PS5",
            genre: "JRPG",
            status: "Playing",
            rating: 9,
            hoursPlayed: 45
        },
        {
            gameName: "Red Dead Redemption 2",
            platform: "PC",
            genre: "Adventure",
            status: "Backlog",
            rating: 0,
            hoursPlayed: 0
        }
    ];

    res.json(vaultCollection);
});


vaultServer.listen(serverPort, () => {
    console.log('GameVault server running on port ${serverPort}')
});
