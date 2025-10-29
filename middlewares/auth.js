import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

export async function verifyUser(req, res, next) {
  const auth = req.headers.authorization;
  if (!auth) return res.status(401).json({ message: 'Authorization requerido' });
  if (!auth.startsWith('Basic ')) return res.status(400).json({ message: 'Token precisa ser Basic' });

  const [username, password] = Buffer.from(auth.split(' ')[1], 'base64').toString().split(':');
  const user = await prisma.users.findUnique({ where: { username } });
  if (!user || user.password !== password) return res.status(401).json({ message: 'Usuario ou senha invalidos' });

  req.user = user;
  next();
}
