const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;
const FRONTEND_ORIGIN = process.env.FRONTEND_ORIGIN || 'http://localhost:4200';

app.use(cors({
  origin: FRONTEND_ORIGIN,
  credentials: true
}));

app.use(express.json());
const DEADLINE_DATE = (() => {
  const date = new Date();
  date.setDate(date.getDate() + 30);
  return date;
})();

app.get('/api/deadline', (_req, res) => {
  try {
    const now = new Date();
    const timeDifference = DEADLINE_DATE.getTime() - now.getTime();
    const secondsLeft = Math.max(0, Math.floor(timeDifference / 1000));

    res.json({ secondsLeft });
  } catch (error) {
    console.error('Error calculating deadline:', error);
    res.status(500).json({
      error: 'internal_error',
      message: 'Failed to calculate the deadline.'
    });
  }
});

app.listen(PORT, () => {
  console.log(`Deadline API listening on http://localhost:${PORT}`);
});

