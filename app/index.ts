import * as dotenv from 'dotenv';

import LichessBot from './LichessBot';

dotenv.config();

new LichessBot(process.env.TOKEN || '', process.env.BOT_ID || '', process.env.NODE_ENV === 'production');
