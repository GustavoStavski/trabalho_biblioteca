import express from 'express';
import { cadastrarUsuario } from '../controller/user-controller.js';

const public_routes = express.Router();

public_routes.post('/auth/register', (req, res) => {
    cadastrarUsuario(req, res);
});

export default public_routes;