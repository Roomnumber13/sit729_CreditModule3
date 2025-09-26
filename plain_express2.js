const express = require('express');
const app = express();
const PORT = 8000;
app.get('/', (req, res) => res.send("It works!"));
app.listen(PORT, () => console.log("Should stay running on 5000"));
