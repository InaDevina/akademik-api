import express from 'express';
import { errorHandler } from './middleware/error-handler';
import mahasiswaRoutes from './routes/mahasiswa.routes';
import matakuliahRoutes from './routes/matakuliah.routes';

const app = express();
app.use(express.json());

app.get('/', (_req, res) => {
  res.json({ message: 'API Akademik berjalan!' });
});

app.use('/mahasiswa', mahasiswaRoutes);
app.use('/matakuliah', matakuliahRoutes);

app.use(errorHandler);

export default app;