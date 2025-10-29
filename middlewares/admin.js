export function adminOnly(req, res, next) {
  if (!req.user.isAdmin) return res.status(403).json({ message: 'Acesso negado: admin apenas' });
  next();
}
