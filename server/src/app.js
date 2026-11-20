import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';

import router from './router.js';

const app = express();

app.use(helmet());
app.use(cors({ credentials: true, origin: process.env.ALLOWED_ORIGIN }));

app.use('/api', router);
app.use('/api', (req, res) => res.status(404).json({ message: "Route not found" }));
app.use((err, req, res, next) => {
    res.status(500).json({ message: "Internal error, try again later" })
})

export default app;
