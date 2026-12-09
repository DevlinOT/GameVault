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

vaultServer.listen(serverPort, () => {
    console.log('GameVault server running on port ${serverPort}')
});
