// Controllers relacionados ao login e logout

import { Request, Response } from 'express';
import UserRepository from '../repositories/UserRepository';

class AuthController {
  
  // POST /auth/login
  login(req: Request, res: Response) {
    const { email, password } = req.body;
    const user = UserRepository.findByEmail(email);

    if (!user || user.password !== password) {
      return res.status(401).json({ message: "Credenciais inválidas." });
    }
    
    // Verifica status (se for Profissional ou Paciente suspenso)
    if (user.status === 'Suspenso') {
      return res.status(403).json({ message: "Usuário suspenso. Contate o administrador." });
    }

    return res.json({ 
      message: "Login realizado com sucesso!",
      user: { 
        name: user.name, 
        profile: user.profile, 
        email: user.email,
        permissionLevel: user.permissionLevel
      }
    });
  }

  // POST /auth/logout
  logout(req: Request, res: Response) {
    return res.status(200).json({ message: "Logout realizado com sucesso." });
  }
}

export default new AuthController();