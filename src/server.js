import express from 'express';
import search_routes from './routes/rotas-books.js';
import public_routes from './routes/rotas-publicas.js';

const api_biblioteca = express();
api_biblioteca.use(express.json());
api_biblioteca.use('/books', search_routes);
api_biblioteca.use('/', public_routes)

api_biblioteca.listen(3000, () => {
    console.log("SERVIDOR RODANDO!")
});

