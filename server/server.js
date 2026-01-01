const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({
  origin: 'http://localhost:4200',
  credentials: true
}));

app.use(express.json());
const DEADLINE_DATE = (() => {
  const date = new Date();
  date.setDate(date.getDate() + 30);
  return date;
})();

/**
 * GET /api/deadline
 * Returns the number of seconds left until the deadline
 * Response: { secondsLeft: number }
 */
app.get('/api/deadline', (req, res) => {
  try {
    const now = new Date();
    const timeDifference = DEADLINE_DATE.getTime() - now.getTime();
    const secondsLeft = Math.max(0, Math.floor(timeDifference / 1000));

    res.json({
      secondsLeft: secondsLeft
    });
  } catch (error) {
    console.error('Error calculating deadline:', error);
    res.status(500).json({
      error: 'Internal server error',
      message: error.message
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

