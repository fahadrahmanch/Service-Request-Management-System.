import dotenv from 'dotenv';
import app from './app.js';
import { connectDB } from './config/db.js';
dotenv.config();
const PORT = Number(process.env.PORT) || 2001;
async function startServer() {
    try {
        await connectDB();
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    }
    catch (error) {
        console.error('Failed to start server:', error);
        process.exit(1);
    }
}
void startServer();
//# sourceMappingURL=server.js.map