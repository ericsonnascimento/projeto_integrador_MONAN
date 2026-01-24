// src/controllers/AuthController.ts
import { Request, Response } from 'express';
import UserRepository from '../repositories/UserRepository';
import { UserProfile, PermissionLevel } from '../types';

class AuthController {
  
  // POST /users/register
  register(req: Request, res: Response) {
    const { name, email, password, profile, permissionLevel } = req.body;

    // Validação básica
    if (!name || !email || !password || !profile || !permissionLevel) {
      return res.status(400).json({ message: "Todos os campos são obrigatórios." });
    }

    // Validações de Enum
    if (!Object.values(UserProfile).includes(profile)) {
      return res.status(400).json({ message: `Perfil inválido.` });
    }
    if (!Object.values(PermissionLevel).includes(permissionLevel)) {
      return res.status(400).json({ message: `Permissão inválida.` });
    }

    const userExists = UserRepository.findByEmail(email);
    if (userExists) {
      return res.status(409).json({ message: "E-mail já cadastrado." });
    }

    const newUser = UserRepository.create({
      name, email, password, profile, permissionLevel
    });

    return res.status(201).json({
      message: "Usuário cadastrado com sucesso!",
      user: { id: newUser.id, name: newUser.name, email: newUser.email, profile: newUser.profile }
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
      user: { name: user.name, profile: user.profile, email: user.email }
    });
  }

  // POST /users/logout
  logout(req: Request, res: Response) {
    return res.status(200).json({ message: "Logout realizado com sucesso." });
  }

  // --- MÉTODOS DE GESTÃO (CRUD) ---

  // GET /users (Listar Usuários)
  listUsers(req: Request, res: Response) {
    const requester = req.loggedUser;

    // 1. Se for Admin: Vê todos
    if (requester.profile === UserProfile.ADMIN) {
      const users = UserRepository.findAll();
      return res.json(users);
    }

    // 2. Se for Profissional: Vê apenas Pacientes
    if (requester.profile === UserProfile.PROFESSIONAL) {
      const allUsers = UserRepository.findAll();
      const patients = allUsers.filter(u => u.profile === UserProfile.PATIENT);
      return res.json(patients);
    }

    // 3. Paciente: Não pode listar nada
    return res.status(403).json({ message: "Acesso negado." });
  }

  // PUT /users/:id (Atualizar Usuário)
  updateUser(req: Request, res: Response) {
    const requester = req.loggedUser;
    
    // CORREÇÃO AQUI: Forçamos o tipo para string
    const id = req.params.id as string; 
    const dataToUpdate = req.body;

    const targetUser = UserRepository.findById(id);
    if (!targetUser) return res.status(404).json({ message: "Usuário não encontrado" });

    // Regra: Profissional só edita a si mesmo
    if (requester.profile === UserProfile.PROFESSIONAL) {
      if (requester.id !== targetUser.id) {
        return res.status(403).json({ message: "Profissionais só podem editar seus próprios dados." });
      }
      // Profissional só altera Nome e Senha (bloqueia alteração de perfil/email)
      if (dataToUpdate.profile || dataToUpdate.permissionLevel || dataToUpdate.email) {
        return res.status(403).json({ message: "Profissional só pode alterar Nome e Senha." });
      }
    }

    // Regra: Paciente não edita nada
    if (requester.profile === UserProfile.PATIENT) {
      return res.status(403).json({ message: "Pacientes não podem editar dados." });
    }

    const updated = UserRepository.update(id, dataToUpdate);
    return res.json({ message: "Usuário atualizado", user: updated });
  }

  // DELETE /users/:id (Deletar Usuário)
  deleteUser(req: Request, res: Response) {
    const requester = req.loggedUser;
    
    // CORREÇÃO AQUI TAMBÉM: Forçamos o tipo para string
    const id = req.params.id as string;

    // Apenas Admin pode deletar
    if (requester.profile !== UserProfile.ADMIN) {
      return res.status(403).json({ message: "Apenas administradores podem excluir usuários." });
    }

    const success = UserRepository.delete(id);
    if (!success) return res.status(404).json({ message: "Usuário não encontrado." });

    return res.json({ message: "Usuário excluído com sucesso." });
  }
}

export default new AuthController();