require('dotenv/config');
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const cookieParser = require('cookie-parser');

const { connectDb } = require('./config/db');
const { errorHandler } = require('./middleware/errorHandler');
const { seedAllStaticLessons } = require('./seeds/lessonSeeds');

const authRoutes = require('./routes/auth.routes');
const userRoutes = require('./routes/user.routes');
const lessonRoutes = require('./routes/lesson.routes');
const progressRoutes = require('./routes/progress.routes');
const tribeRoutes = require('./routes/tribe.routes');
const aiRoutes = require('./routes/ai.routes');
const recommendationRoutes = require('./routes/recommendation.routes');

const app = express();

const origin = process.env.CLIENT_ORIGIN || 'http://localhost:5173';
app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
app.use(
  cors({
    origin,
    credentials: true,
  })
);
app.use(express.json({ limit: '2mb' }));
app.use(cookieParser());

app.get('/api/health', (req, res) => res.json({ ok: true }));

app.use('/api/auth', authRoutes);
app.use('/api/user', userRoutes);
app.use('/api/lessons', lessonRoutes);
app.use('/api/progress', progressRoutes);
app.use('/api/tribes', tribeRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/recommendations', recommendationRoutes);

app.use(errorHandler);

const port = Number(process.env.PORT || 4000);

(async () => {
  await connectDb();
  await seedAllStaticLessons();
  app.listen(port, () => {
    // eslint-disable-next-line no-console
    console.log(`[server] Listening on ${port}`);
  });
})().catch((e) => {
  // eslint-disable-next-line no-console
  console.error(e);
  process.exit(1);
});
