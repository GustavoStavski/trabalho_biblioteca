import Router from 'express';
import { PrismaClient } from '@prisma/client';
import { adminOnly } from '../middlewares/admin.js';
const prisma = new PrismaClient();
const router = Router();

router.get('/', async (req, res) => {
  const books = await prisma.books.findMany();
  res.json(books);
});

router.get('/:id', async (req, res) => {
  const book = await prisma.books.findUnique({ where: { id: parseInt(req.params.id) } });
  if (!book) return res.status(404).json({ message: 'Livro não encontrado' });
  res.json(book);
});

router.post('/', adminOnly, async (req, res) => {
  const { title, author } = req.body;
  if (!title || !author) return res.status(400).json({ message: 'title e author obrigatórios' });

  const book = await prisma.books.create({ data: { title, author, available: true } });
  res.status(201).json({ message: 'Livro criado', book });
});

router.patch('/:id', adminOnly, async (req, res) => {
  const id = parseInt(req.params.id);
  const book = await prisma.books.findUnique({ where: { id } });
  if (!book) return res.status(404).json({ message: 'Livro não encontrado' });

  const { title, author, available } = req.body;
  const updated = await prisma.books.update({
    where: { id },
    data: { title: title ?? book.title, author: author ?? book.author, available: available ?? book.available }
  });
  res.json({ message: 'Livro atualizado', book: updated });
});

router.delete('/:id', adminOnly, async (req, res) => {
  const id = parseInt(req.params.id);
  const book = await prisma.books.findUnique({ where: { id } });
  if (!book) return res.status(404).json({ message: 'Livro não encontrado' });

  await prisma.books.delete({ where: { id } });
  res.json({ message: 'Livro removido' });
});

router.post('/:id/borrow', async (req, res) => {
  const id = parseInt(req.params.id);
  const book = await prisma.books.findUnique({ where: { id } });
  if (!book) return res.status(404).json({ message: 'Livro não encontrado' });
  if (!book.available) return res.status(400).json({ message: 'Livro indisponível' });

  await prisma.books.update({ where: { id }, data: { available: false } });
  res.json({ message: 'Livro emprestado' });
});

router.post('/:id/return', async (req, res) => {
  const id = parseInt(req.params.id);
  const book = await prisma.books.findUnique({ where: { id } });
  if (!book) return res.status(404).json({ message: 'Livro não encontrado' });
  if (book.available) return res.status(400).json({ message: 'Livro já disponível' });

  await prisma.books.update({ where: { id }, data: { available: true } });
  res.json({ message: 'Livro devolvido' });
});

export default router;
