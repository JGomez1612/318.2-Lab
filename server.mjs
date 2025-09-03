// Import
import express from 'express';


// Setup
const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
    res.send("Hello World")
});

// Server Listener
app.listen(PORT, ()=> {
    console.log(`Server running on PORT: ${PORT}`);
});

