require('dotenv/config');
const { connectDb } = require('../config/db');
const { seedAllStaticLessons } = require('./lessonSeeds');

(async () => {
  await connectDb();
  await seedAllStaticLessons();
  // eslint-disable-next-line no-console
  console.log('[seed] done');
  process.exit(0);
})().catch((e) => {
  // eslint-disable-next-line no-console
  console.error(e);
  process.exit(1);
});
