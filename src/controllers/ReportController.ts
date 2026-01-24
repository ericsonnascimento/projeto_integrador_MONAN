// src/controllers/ReportController.ts
import { Request, Response } from 'express';
import PDFDocument from 'pdfkit';
import UserRepository from '../repositories/UserRepository';
import { UserProfile } from '../types';

class ReportController {

  // a) Submeter Exame (Simulação de IA)
  submitExam(req: Request, res: Response) {
    const requester = req.loggedUser;
    
    // Apenas Profissionais podem submeter exames
    if (requester.profile !== UserProfile.PROFESSIONAL) {
      return res.status(403).json({ message: "Apenas profissionais de saúde podem submeter exames." });
    }

    // Simula um processamento
    return res.status(200).json({ 
      message: "Eletroencefalograma (EEG) submetido a IA com sucesso!",
      details: "O processamento pode levar alguns minutos."
    });
  }

  // b) Gerar PDF do Laudo
  generateReport(req: Request, res: Response) {
    const requester = req.loggedUser;
    const { patientEmail } = req.body;

    // 1. Validação de Permissão
    if (requester.profile !== UserProfile.PROFESSIONAL) {
      return res.status(403).json({ message: "Apenas profissionais podem gerar laudos." });
    }

    // 2. Busca o Paciente
    if (!patientEmail) {
      return res.status(400).json({ message: "O e-mail do paciente é obrigatório." });
    }
    const patient = UserRepository.findByEmail(patientEmail);

    if (!patient || patient.profile !== UserProfile.PATIENT) {
      return res.status(404).json({ message: "Paciente não encontrado com este e-mail." });
    }

    // 3. Configura headers para o navegador entender que é um PDF
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename=laudo_${patient.name}.pdf`);

    // 4. Criação do PDF com PDFKit
    const doc = new PDFDocument();

    // Conecta o fluxo do PDF diretamente à resposta (download)
    doc.pipe(res);

    // --- CONTEÚDO DO PDF ---
    
    // Cabeçalho
    doc.fontSize(20).text('LAUDO MÉDICO - ELETROENCEFALOGRAMA', { align: 'center' });
    doc.moveDown();
    doc.fontSize(12).text(`Data de Emissão: ${new Date().toLocaleDateString()}`, { align: 'right' });
    doc.moveDown(2);

    // Dados do Profissional (Quem está logado)
    doc.fontSize(14).text('DADOS DO PROFISSIONAL RESPONSÁVEL', { underline: true });
    doc.fontSize(12).text(`Nome: ${requester.name}`);
    doc.text(`Email: ${requester.email}`);
    doc.text(`CRM: ${requester.crm || 'Não informado'}`);
    doc.moveDown();

    // Dados do Paciente (Quem foi buscado pelo email)
    doc.fontSize(14).text('DADOS DO PACIENTE', { underline: true });
    doc.fontSize(12).text(`Nome: ${patient.name}`);
    doc.text(`Email: ${patient.email}`);
    doc.text(`Data de Nascimento: ${patient.birthDate || 'Não informada'}`);
    doc.moveDown(2);

    // Resultado Fictício
    doc.fontSize(14).text('RESULTADO DA ANÁLISE (IA)', { underline: true });
    doc.moveDown();
    doc.fontSize(12).text('O traçado do eletroencefalograma encontra-se dentro dos padrões de normalidade para a faixa etária. Ausência de descargas epileptiformes ou assimetrias significativas no momento do exame.');
    
    doc.moveDown(2);
    doc.fontSize(10).text('Este documento foi gerado eletronicamente pelo Sistema Health v2.', { align: 'center' });

    // Finaliza o documento (envia para o cliente)
    doc.end();
  }
}

export default new ReportController();