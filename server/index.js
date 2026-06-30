const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

// Enable CORS and parsing of JSON payloads
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const DATA_FILE = path.join(__dirname, 'data', 'reservations.json');

// Helper to ensure database file exists
function initDatabase() {
    const dir = path.dirname(DATA_FILE);
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }
    if (!fs.existsSync(DATA_FILE)) {
        fs.writeFileSync(DATA_FILE, JSON.stringify([], null, 2), 'utf8');
    }
}

// Read reservations from the database file
function readReservations() {
    initDatabase();
    try {
        const fileContent = fs.readFileSync(DATA_FILE, 'utf8');
        return JSON.parse(fileContent);
    } catch (e) {
        console.error('Error reading reservation records:', e);
        return [];
    }
}

// Write reservations back to the database file
function writeReservations(data) {
    initDatabase();
    try {
        fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf8');
        return true;
    } catch (e) {
        console.error('Error writing reservation record:', e);
        return false;
    }
}

// API Route: Submit new reservation
app.post('/api/reservations', (req, res) => {
    const { name, email, date, time, guests } = req.body;
    
    // Simple validation
    if (!name || !email || !date || !time || !guests) {
        return res.status(400).json({ error: 'Missing required reservation fields' });
    }

    const reservations = readReservations();
    const newReservation = {
        id: Date.now().toString(),
        name,
        email,
        date,
        time,
        guests,
        created_at: new Date().toISOString()
    };

    reservations.push(newReservation);
    const success = writeReservations(reservations);

    if (success) {
        console.log(`[Backend] Reservation created for ${name} (Guests: ${guests})`);
        return res.status(201).json({ message: 'Reservation confirmed', reservation: newReservation });
    } else {
        return res.status(500).json({ error: 'Database write error' });
    }
});

// API Route: Fetch all reservations (for audit/verification)
app.get('/api/reservations', (req, res) => {
    const reservations = readReservations();
    res.json(reservations);
});

// Production: Serve frontend static build files
const clientDistPath = path.join(__dirname, '../client/dist');
if (fs.existsSync(clientDistPath)) {
    console.log(`[Backend] Production build found. Serving static files from ${clientDistPath}`);
    app.use(express.static(clientDistPath));
    
    // Catch-all route to serve the index.html for client-side routing
    app.get('*', (req, res) => {
        res.sendFile(path.join(clientDistPath, 'index.html'));
    });
} else {
    console.log('[Backend] Running in development mode. API endpoints are ready at port ' + PORT);
}

// Start Server
app.listen(PORT, () => {
    console.log(`[Backend] Server listening on http://localhost:${PORT}`);
});
