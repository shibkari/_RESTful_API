import express from 'express';

import usersRoutes from './routes/usersRoutes.js';
import articlesRoutes from './routes/articlesRoutes.js';
import { notFound, errorHandler } from './middleware/errorMiddleware.js';

const app = express();

app.use(express.json());

app.get('/', (req, res) =>{
  res.status(200).send('Get root route');
});

app.use('/users', usersRoutes);
app.use('/articles', articlesRoutes);

app.use(notFound);
app.use(errorHandler);

const PORT = 3000;

app.listen(PORT, () =>{
  console.log(`Server running on port ${PORT}`);
});

