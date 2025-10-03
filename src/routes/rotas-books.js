import express from 'express';
import { adicionarLivro, atualizarLivro, buscarLivro, buscarLivroId, deletarLivro, devolverLivro, pegarLivroEmprestado } from '../controller/books-controller.js';

const search_routes = express.Router();

search_routes.get('/',  (req, res) => {
    buscarLivro(req, res);
});

search_routes.get('/:id',  (req, res) => {
    buscarLivroId(req, res);
});

search_routes.post('/',  (req, res) => {
    adicionarLivro(req, res);
});

search_routes.delete('/:id', (req, res) => {
    deletarLivro(req, res);
});

search_routes.post('/:id/borrow',  (req, res) => {
    pegarLivroEmprestado(req, res);
});

search_routes.post('/:id/return', (req, res) => {
    devolverLivro(req, res);
});

search_routes.patch('/:id', (req, res) => {
    atualizarLivro(req, res);
});

export default search_routes;