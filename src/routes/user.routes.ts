// Documentação exibida no localhost:3000/api-docs/ com explicações sobre o acesso aos endpoints

import { Router } from 'express';
import AuthController from '../controllers/AuthController';
import UserController from '../controllers/UserController';
import { AuthMiddleware } from '../middlewares/AuthMiddleware';
import ReportController from '../controllers/ReportController';

const router = Router();

// =======================
// ÁREA PÚBLICA (AUTH)
// =======================

/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: Login no sistema
 *     tags: [Autenticação]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: Login realizado
 */
router.post('/auth/login', AuthController.login);

/**
 * @swagger
 * /auth/logout:
 *   post:
 *     summary: Logout do sistema
 *     tags: [Autenticação]
 *     responses:
 *       200:
 *         description: Logout realizado
 */
router.post('/auth/logout', AuthController.logout);

// =======================
// ÁREA PROTEGIDA (CADASTROS)
// Requer Header: user-email
// =======================

/**
 * @swagger
 * /users/admin:
 *   post:
 *     summary: Cria um novo Administrador (Público se for o primeiro, protegido depois)
 *     tags: [Cadastro Específico]
 *     parameters:
 *       - in: header
 *         name: user-email
 *         required: false
 *         description: Obrigatório apenas se já houver admins cadastrados.
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       201:
 *         description: Admin criado
 */
router.post('/users/admin', UserController.createAdmin);

/**
 * @swagger
 * /users/professional:
 *   post:
 *     summary: Cria um novo Profissional
 *     tags: [Cadastro Específico]
 *     parameters:
 *       - in: header
 *         name: user-email
 *         required: true
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *               crm:
 *                 type: string
 *               networkCredential:
 *                 type: string
 *               status:
 *                 type: string
 *                 enum: [Ativo, Suspenso]
 *     responses:
 *       201:
 *         description: Profissional criado
 */
router.post(
  '/users/professional',
  AuthMiddleware,
  UserController.createProfessional
);

/**
 * @swagger
 * /users/patient:
 *   post:
 *     summary: Cria um novo Paciente
 *     tags: [Cadastro Específico]
 *     parameters:
 *       - in: header
 *         name: user-email
 *         required: true
 *         description: E-mail do usuário autenticado (médico ou administrador)
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *               birthDate:
 *                 type: string
 *                 format: date
 *               susId:
 *                 type: string
 *               cpf:
 *                 type: string
 *                 example: "111.222.333-44"  # Exemplo de CPF formatado
 *               phone:
 *                 type: string
 *                 example: "(81) 91234-5678"  # Exemplo de número de telefone com DDD
 *               status:
 *                 type: string
 *                 enum: [Ativo, Suspenso]
 *     responses:
 *       201:
 *         description: Paciente criado com sucesso
 *       400:
 *         description: Erro de validação (por exemplo, dados faltando ou mal formatados)
 *       401:
 *         description: Não autorizado (usuário não autenticado)
 *       500:
 *         description: Erro no servidor
 */
router.post(
  '/users/patient',
  AuthMiddleware,
  UserController.createPatient
);

// =======================
// CRUD DE USUÁRIOS (GESTÃO)
// =======================

/**
 * @swagger
 * /users:
 *   get:
 *     summary: Lista usuários (Admin vê todos, Profissional vê pacientes)
 *     tags: [Gestão de Usuários]
 *     parameters:
 *       - in: header
 *         name: user-email
 *         required: true
 *         description: E-mail do usuário logado
 *     responses:
 *       200:
 *         description: Lista retornada com sucesso
 *       403:
 *         description: Acesso negado
 */
router.get(
  '/users',
  AuthMiddleware,
  UserController.listUsers
);

/**
 * @swagger
 * /users/{id}:
 *   put:
 *     summary: Edita dados de um usuário
 *     tags: [Gestão de Usuários]
 *     parameters:
 *       - in: header
 *         name: user-email
 *         required: true
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID do usuário a ser editado
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               status:
 *                 type: string
 *     responses:
 *       200:
 *         description: Usuário atualizado
 *       403:
 *         description: Permissão insuficiente
 */
router.put(
  '/users/:id',
  AuthMiddleware,
  UserController.updateUser
);

/**
 * @swagger
 * /users/{id}:
 *   delete:
 *     summary: Exclui um usuário (Apenas Admin)
 *     tags: [Gestão de Usuários]
 *     parameters:
 *       - in: header
 *         name: user-email
 *         required: true
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID do usuário a ser excluído
 *     responses:
 *       200:
 *         description: Usuário excluído
 *       403:
 *         description: Apenas admin pode excluir
 */
router.delete(
  '/users/:id',
  AuthMiddleware,
  UserController.deleteUser
);

// =======================
// ÁREA DE EXAMES E LAUDOS
// =======================

/**
 * @swagger
 * /exams/submit:
 *   post:
 *     summary: Submeter exame EEG para IA
 *     tags: [Exames]
 *     parameters:
 *       - in: header
 *         name: user-email
 *         required: true
 *         description: Email do médico logado
 *     responses:
 *       200:
 *         description: Exame enviado com sucesso
 *       400:
 *         description: Erro ao submeter exame
 *       401:
 *         description: Não autorizado (usuário não autenticado)
 *       500:
 *         description: Erro no servidor
 */
router.post(
  '/exams/submit',
  AuthMiddleware,
  ReportController.submitExam
);

/**
 * @swagger
 * /exams/result:
 *   post:
 *     summary: Gera o PDF do Laudo Médico (Mental Clinic)
 *     tags: [Exames]
 *     parameters:
 *       - in: header
 *         name: user-email
 *         required: true
 *         description: E-mail do médico logado
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               susId:
 *                 type: string
 *                 description: ID SUS do paciente
 *     responses:
 *       200:
 *         description: Arquivo PDF retornado com sucesso
 *         content:
 *           application/pdf:
 *             schema:
 *               type: string
 *               format: binary
 *       400:
 *         description: Erro ao gerar o laudo (dados inválidos ou mal formatados)
 *       403:
 *         description: Apenas profissionais podem gerar laudos
 *       404:
 *         description: Paciente não encontrado com o ID SUS fornecido
 *       500:
 *         description: Erro no servidor ao tentar gerar o PDF
 */
router.post('/exams/result', AuthMiddleware, ReportController.generateReport);


export default router;
