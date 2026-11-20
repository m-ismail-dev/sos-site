import 'dotenv/config';
import app from './app.js';

app.listen(process.env.PORT, () => console.log(`Server \x1b[32mrunning\x1b[0m on port \x1b[32;1m${process.env.PORT}\x1b[0m`));
