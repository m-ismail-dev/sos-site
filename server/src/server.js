import 'dotenv/config';
import app from './app.js';

app.listen(process.env.PORT, () => console.log("SOS site server \x1b[32mrunning\x1b[0m on port " + process.env.PORT));
