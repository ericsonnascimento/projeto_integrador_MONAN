// Controllers relacionados ao Administrador, Profissional e Paciente (Atualiza, lista e exclui)

import { Request, Response } from 'express';
import UserRepository from '../repositories/UserRepository';
import { UserProfile, PermissionLevel } from '../types';

class UserController {

 // 1. Cadastrar Administrador (Com lógica de Setup Inicial)
  createAdmin(req: Request, res: Response) {
    const { name, email, password } = req.body;

    if (!name || !email || !password) return res.status(400).json({ message: "Dados incompletos." });
    
    // Verifica se o email a ser criado já existe
    if (UserRepository.findByEmail(email)) return res.status(409).json({ message: "E-mail já existe." });

    // LÓGICA DE SEGURANÇA HÍBRIDA:
    const totalUsers = UserRepository.count();

    if (totalUsers > 0) {
      // Se JÁ tem usuários, exigimos que quem está pedindo seja um Admin logado
      // Como removemos o middleware da rota, pegamos o header manualmente aqui:
      const requesterEmail = req.headers['user-email'] as string;
      
      if (!requesterEmail) {
        return res.status(401).json({ message: "Sistema já iniciado. É necessário login de Admin para criar novos Admins." });
      }

      const requester = UserRepository.findByEmail(requesterEmail);
      if (!requester || requester.profile !== UserProfile.ADMIN) {
        return res.status(403).json({ message: "Apenas Administradores podem criar outros Administradores." });
      }
    }
    // Se totalUsers == 0, passa direto (Permite criar o primeiro Admin)

    const newUser = UserRepository.create({
      name, email, password,
      profile: UserProfile.ADMIN,
      permissionLevel: PermissionLevel.TOTAL
    });

    return res.status(201).json({ message: "Administrador criado com sucesso.", user: newUser });
  }

  // 2. Cadastrar Profissional
  createProfessional(req: Request, res: Response) {
    const { name, email, password, crm, networkCredential, status } = req.body;

    if (!name || !email || !password || !crm || !networkCredential || !status) {
      return res.status(400).json({ message: "Todos os campos do profissional são obrigatórios." });
    }
    if (UserRepository.findByEmail(email)) return res.status(409).json({ message: "E-mail já existe." });

    const newUser = UserRepository.create({
      name, email, password,
      crm, 
      networkCredential, 
      status, // Ativo ou Suspenso
      profile: UserProfile.PROFESSIONAL, // Ajustado para Profissional
      permissionLevel: PermissionLevel.TOTAL // Conforme solicitado
    });

    return res.status(201).json({ message: "Profissional criado.", user: newUser });
  }

  // 3. Cadastrar Paciente
  createPatient(req: Request, res: Response) {
    // Adicionamos cpf e phone na desestruturação
    const { name, email, birthDate, status, susId, cpf, phone } = req.body; 

    if (!name || !email || !birthDate || !status || !susId) {
      return res.status(400).json({ message: "Campos obrigatórios faltando." });
    }

    // Validação de 15 dígitos
    if (susId.length > 15) {
      return res.status(400).json({ message: "O ID SUS deve ter no máximo 15 dígitos." });
    }

    // Validação de duplicidade de ID SUS
    if (UserRepository.findBySusId(susId)) {
      return res.status(409).json({ message: "Já existe um paciente cadastrado com este ID SUS." });
    }

    if (UserRepository.findByEmail(email)) return res.status(409).json({ message: "E-mail já existe." });

    const newUser = UserRepository.create({
      name, email,
      birthDate,
      status,
      susId,
      cpf: cpf || '000.000.000-00', // Valor padrão se não enviar
      phone: phone || '(00) 00000-0000', // Valor padrão
      profile: UserProfile.PATIENT,
      permissionLevel: PermissionLevel.READ_ONLY
    });

    return res.status(201).json({ message: "Paciente criado.", user: newUser });
  }

  // --- CRUD GERAL (Listar, Editar, Excluir) ---

  listUsers(req: Request, res: Response) {
    const requester = req.loggedUser;

    if (requester.profile === UserProfile.ADMIN) {
      return res.json(UserRepository.findAll());
    }
    if (requester.profile === UserProfile.PROFESSIONAL) {
      const patients = UserRepository.findAll().filter(u => u.profile === UserProfile.PATIENT);
      return res.json(patients);
    }
    return res.status(403).json({ message: "Acesso negado." });
  }

  updateUser(req: Request, res: Response) {
    const requester = req.loggedUser;
    const id = req.params.id as string;
    const data = req.body;
    
    // (A lógica de validação de quem pode editar quem se mantém a mesma da versão anterior
    // ou pode ser simplificada aqui se apenas Admin edita tudo).
    // ... Implementação simplificada:
    const updated = UserRepository.update(id, data);
    return res.json({ message: "Atualizado", user: updated });
  }

  deleteUser(req: Request, res: Response) {
    const id = req.params.id as string;
    UserRepository.delete(id);
    return res.json({ message: "Usuário excluído." });
  }
}

export default new UserController();