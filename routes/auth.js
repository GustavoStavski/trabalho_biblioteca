import Router from 'express';
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
const router = Router();

router.post('/register', async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ message: 'username e password obrigatórios' });
  if (password.length < 4) return res.status(400).json({ message: 'password mínimo 4 caracteres' });

  const exists = await prisma.users.findUnique({ where: { username } });
  if (exists) return res.status(409).json({ message: 'username já existe' });

  const isAdmin = (await prisma.users.count()) === 0;
  const user = await prisma.users.create({ data: { username, password, isAdmin } });
  res.status(201).json({ message: 'Usuário criado', userId: user.id });
});

export default router;
