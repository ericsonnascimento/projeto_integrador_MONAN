// src/controllers/AuthController.ts
import { Request, Response } from 'express';
import UserRepository from '../repositories/UserRepository';
import { UserProfile, PermissionLevel } from '../types';

class AuthController {
  
  // POST /users/register
  register(req: Request, res: Response) {
    const { name, email, password, profile, permissionLevel } = req.body;

    // Validação básica de campos obrigatórios
    if (!name || !email || !password || !profile || !permissionLevel) {
      return res.status(400).json({ message: "Todos os campos são obrigatórios." });
    }

    // Validação se o Perfil enviado é válido (Lista Suspensa)
    if (!Object.values(UserProfile).includes(profile)) {
      return res.status(400).json({ 
        message: `Perfil inválido. Opções: ${Object.values(UserProfile).join(', ')}` 
      });
    }

    // Validação se a Permissão enviada é válida (Lista Suspensa)
    if (!Object.values(PermissionLevel).includes(permissionLevel)) {
      return res.status(400).json({ 
        message: `Permissão inválida. Opções: ${Object.values(PermissionLevel).join(', ')}` 
      });
    }

    const userExists = UserRepository.findByEmail(email);
    if (userExists) {
      return res.status(409).json({ message: "E-mail já cadastrado." });
    }

    const newUser = UserRepository.create({
      name,
      email,
      password,
      profile, // Ex: 'Administrador'
      permissionLevel // Ex: 'Acesso Total'
    });

    return res.status(201).json({
      message: "Usuário cadastrado com sucesso!",
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        profile: newUser.profile,
        permissionLevel: newUser.permissionLevel
      }
    });
  }

  // POST /users/login
  login(req: Request, res: Response) {
    const { email, password } = req.body;
    const user = UserRepository.findByEmail(email);

    if (!user || user.password !== password) {
      return res.status(401).json({ message: "Credenciais inválidas." });
    }

    return res.json({ 
      message: "Login realizado com sucesso!",
      user: { 
        name: user.name, 
        profile: user.profile,
        permissionLevel: user.permissionLevel 
      }
    });
  }
  
  // POST /users/logout
  logout(req: Request, res: Response) {
    // Em uma API Stateless (sem sessão), o cliente apenas descarta o token.
    // Aqui retornamos sucesso para manter o padrão.
    return res.status(200).json({ message: "Logout realizado com sucesso." });
  }
}

export default new AuthController();