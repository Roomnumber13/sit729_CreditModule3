// hvac_node.js
const express = require('express');
const app = express();
app.use(express.json());

let currentMode = 'OFF';

app.post('/api/setmode', (req, res) => {
    const { mode, fanSpeed } = req.body;
    currentMode = mode;
    console.log(`HVAC set to ${mode}, fan speed: ${fanSpeed}`);
    res.status(200).json({status: 'OK', mode: currentMode});
});

app.get('/api/status', (req, res) => {
    res.json({ mode: currentMode });
});

const PORT = 8000;
app.listen(PORT, () => {
    console.log(`HVAC node listening on port ${PORT}`);
});

