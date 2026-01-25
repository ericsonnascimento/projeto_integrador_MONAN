// Simulando autenticação via Header através do "email", obriga quando solicitado um acesso restrito.

import { Request, Response, NextFunction } from 'express';
import UserRepository from '../repositories/UserRepository';

// Estendendo a tipagem do Express para incluir o user
declare global {
  namespace Express {
    interface Request {
      loggedUser?: any; // Armazena quem está fazendo a requisição
    }
  }
}

export const AuthMiddleware = (req: Request, res: Response, next: NextFunction) => {
  // Simulando autenticação via Header "user-email"
  const email = req.headers['user-email'] as string;

  if (!email) {
    return res.status(401).json({ message: "É necessário informar o header 'user-email' para simular o login." });
  }

  const user = UserRepository.findByEmail(email);

  if (!user) {
    return res.status(401).json({ message: "Usuário do header não encontrado." });
  }

  // Coloca o usuário dentro da requisição para o Controller usar
  req.loggedUser = user;
  next();
};