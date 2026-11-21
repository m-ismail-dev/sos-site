import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import path from 'node:path';
import fs from 'node:fs';
import morgan from 'morgan';

import router from './router.js';

const app = express();
app.set('trust-proxy', 1)

app.use(helmet());
app.use(cors({ credentials: true, origin: process.env.ALLOWED_ORIGIN }));
app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'));

app.use('/api', router);
app.use('/api', (req, res) => res.status(404).json({ message: "Route not found" }));
app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({ message: "Something went wrong, try again later" })
})

const clientDir = path.join(import.meta.dirname, '../../client/dist');
if (fs.existsSync(clientDir))
    app.use(express.static(clientDir))
    app.use(/(!=(\/api))/, (req, res) => {
        res.sendFile(path.join(clientDir, 'index.html'));
    })


export default app;
