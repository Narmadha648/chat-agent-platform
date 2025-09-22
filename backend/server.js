const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
require('dotenv').config();

const app = express();

// Middleware
app.use(helmet());
app.use(cors({
  origin: ['http://localhost:3000', 'http://127.0.0.1:3000'],
  credentials: true
}));
app.use(express.json());

// Sample tour data for demo
const sampleTours = [
  {
    id: 1,
    title: "Eternal Rome Discovery",
    country: "Italy",
    category: "Cultural, Family, History",
    price: "1499",
    duration_days_: "5",
    description: "Explore ancient Rome including the Colosseum, Roman Forum, and Vatican City."
  },
  {
    id: 2,
    title: "Romantic Escape in Paris",
    country: "France", 
    category: "Cultural, Romantic",
    price: "1799",
    duration_days_: "5",
    description: "Experience Paris with iconic landmarks and Seine River cruise."
  }
];

// Routes
app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
});

app.post('/api/chat', (req, res) => {
  const { message } = req.body;
  
  // Simple response logic
  let response = "I can help you find travel information. ";
  let filteredTours = sampleTours;
  
  if (message.toLowerCase().includes('italy')) {
    filteredTours = sampleTours.filter(tour => tour.country === 'Italy');
    response += `I found ${filteredTours.length} tour(s) in Italy.`;
  } else if (message.toLowerCase().includes('france')) {
    filteredTours = sampleTours.filter(tour => tour.country === 'France');
    response += `I found ${filteredTours.length} tour(s) in France.`;
  } else {
    response += "Please ask me about tours in Italy or France.";
  }
  
  res.json({
    response,
    tours: filteredTours,
    timestamp: new Date().toISOString()
  });
});

app.post('/api/test', (req, res) => {
  res.json({
    connected: true,
    message: 'Connection successful',
    sampleData: sampleTours[0]
  });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`🚀 Chat Agent API running on http://localhost:${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
});

module.exports = app;