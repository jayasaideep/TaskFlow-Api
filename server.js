import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import helmet from 'helmet';
import dotenv from 'dotenv';
import taskRouter from './src/routes/taskRoutes.js';
import securityMiddleware from './src/middleware/security.js';
import errorHandler from './src/middleware/errorHandler.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(morgan('dev'));
app.use(helmet());
app.use(securityMiddleware);
app.use(express.json());

app.get('/', (req, res) => {
  res.status(200).json({
    message: 'TaskFlow API is running'
  });
});

app.use('/api/tasks', taskRouter);

app.use((req, res) => {
  res.status(404).json({
    error: 'Route not found'
  });
});

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`TaskFlow API server running on port ${PORT}`);
});
