const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');
require('dotenv').config();

const vaultServer = express();
const serverPort = 4000;

vaultServer.use(cors());

vaultServer.use(bodyParser.urlencoded({extended: true}));
vaultServer.use(bodyParser.json());

const gameSchema = new mongoose.Schema({
    gameName: String,
    platform: String,
    genre: String,
    coverImage: String,
    status: String,
    rating: Number,
    hoursPlayed: Number
});

const Game= mongoose.model('Game', gameSchema);

vaultServer.get('/', (req, res)=>{
    res.send('GameVault server is running');
});

vaultServer.get('/api/library', async (req, res)=>{
    try {
        const vaultCollection = await Game.find({});
        res.json(vaultCollection);
    } catch(error) {
        res.status(500).json({message: 'Unable to retrieve games'});
    }
});

vaultServer.post('/api/library', async (req, res)=> {
    try {
        const {
            gameName, platform, genre, coverImage, status, rating, hoursPlayed } = req.body;

            const newGame = new Game({
                gameName,
                platform,
                genre,
                coverImage,
                status,
                rating,
                hoursPlayed
            });

            await newGame.save();

            res.status(201).json({
                message: 'Game added successfully',
                game: newGame
            });
    } catch (error){
        res.status(500).json({
            message: 'Unable to add game'
        });
    }
});

mongoose.connect(process.env.MONGODB_URI, {
    dbName: 'gamevault',
    authSource: 'admin'
})
    .then(()=> {
        console.log('Connected to MongoDB');

        vaultServer.listen(serverPort, () => {
    console.log(`GameVault server running on port ${serverPort}`);
    });
})


.catch((error)=>{
    console.error('MongoDB connection failed:', error);
});

