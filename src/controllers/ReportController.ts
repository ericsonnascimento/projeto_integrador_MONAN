// Controllers relacionados a criação do PDF "Laudo"

import { Request, Response } from 'express';
import PDFDocument from 'pdfkit';
import UserRepository from '../repositories/UserRepository';
import { UserProfile } from '../types';

// Função auxiliar para calcular idade com precisão
function calculateAge(birthDateString: string): string {
  if (!birthDateString) return "N/I";

  let birthDate: Date;

  // Tratamento para formato BR (DD/MM/YYYY)
  if (birthDateString.includes('/')) {
    const parts = birthDateString.split('/');
    // new Date(ano, mesIndex, dia) -> mes começa em 0
    birthDate = new Date(parseInt(parts[2]), parseInt(parts[1]) - 1, parseInt(parts[0]));
  } else {
    // Tenta formato ISO (YYYY-MM-DD)
    birthDate = new Date(birthDateString);
  }

  // Verifica se a data é inválida
  if (isNaN(birthDate.getTime())) return "Erro Data";

  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();

  // Se ainda não chegou o mês ou o dia do aniversário, subtrai 1 ano
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }

  return age.toString();
}

class ReportController {

  submitExam(req: Request, res: Response) {
    const requester = req.loggedUser;
    if (requester.profile !== UserProfile.PROFESSIONAL) {
      return res.status(403).json({ message: "Apenas profissionais de saúde podem submeter exames." });
    }
    return res.status(200).json({ 
      message: "Eletroencefalograma (EEG) submetido a IA com sucesso!",
      details: "O processamento pode levar alguns minutos."
    });
  }

  generateReport(req: Request, res: Response) {
    const requester = req.loggedUser;
    const { susId } = req.body; 

    // Validações
    if (requester.profile !== UserProfile.PROFESSIONAL) return res.status(403).json({ message: "Acesso negado." });
    if (!susId) return res.status(400).json({ message: "ID SUS obrigatório." });

    const patient = UserRepository.findBySusId(susId);
    if (!patient) return res.status(404).json({ message: "Paciente não encontrado." });

    // Cálculo da Idade corrigido
    const age = calculateAge(patient.birthDate || '');

    // Configuração do PDF
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename=laudo_${patient.name}.pdf`);

    const doc = new PDFDocument({ size: 'A4', margin: 40 });
    doc.pipe(res);

    // ==========================================
    // 1. CABEÇALHO SUPERIOR
    // ==========================================
    
    // LADO ESQUERDO: Logo e Nome do Hospital
    const headerY = 40;
    
    // Simples ícone "Logo" (Cruz vermelha pequena)
    doc.save()
       .rect(40, headerY, 30, 30).fill('#f2f2f2')
       .fill('#d9534f')
       .rect(53, headerY + 5, 4, 20).fill()
       .rect(45, headerY + 13, 20, 4).fill()
       .restore();

    doc.fillColor('#000000');
    doc.fontSize(16).font('Helvetica-Bold').text('MENTAL CLINIC', 80, headerY + 2);
    doc.fontSize(9).font('Helvetica').text('Neurologia Avançada', 80, headerY + 18);

    // LADO DIREITO: Data de Emissão
    const today = new Date().toLocaleDateString('pt-BR');
    doc.fontSize(10).font('Helvetica-Bold').text('Emissão do laudo', 400, headerY, { align: 'right' });
    doc.fontSize(12).font('Helvetica').text(today, 400, headerY + 15, { align: 'right' });

    // Linha divisória sutil
    doc.moveTo(40, 85).lineTo(550, 85).strokeColor('#eeeeee').stroke();

    // ==========================================
    // 2. DADOS DO PACIENTE (Foto + Dados)
    // ==========================================
    
    // Simulação do Avatar
    const avatarY = 110;
    doc.save()
       .circle(70, avatarY + 30, 30)
       .clip()
       .rect(40, avatarY, 60, 60).fill('#cccccc')
       .restore();

    // Nome e Idade
    const infoX = 120;
    doc.fillColor('#000000');
    doc.fontSize(14).font('Helvetica-Bold').text('Nome completo', infoX, avatarY + 10);
    doc.fontSize(12).font('Helvetica').text(patient.name, infoX, avatarY + 28);
    
    doc.fontSize(12).font('Helvetica-Bold').text('Idade', infoX, avatarY + 50);
    doc.font('Helvetica').text(age, infoX + 40, avatarY + 50); // Usando a variável age calculada

    // ==========================================
    // 3. GRID DE INFORMAÇÕES
    // ==========================================
    const gridY = 200;
    const col1 = 40;
    const col2 = 300;

    // Linha 1
    doc.fontSize(10).font('Helvetica-Bold').text('Número do SUS', col1, gridY);
    doc.font('Helvetica-Bold').text('CPF', col2, gridY);
    
    doc.fontSize(12).font('Helvetica').text(patient.susId || 'Não informado', col1, gridY + 15);
    doc.text(patient.cpf || '000.000.000-00', col2, gridY + 15);

    // Linha 2
    doc.fontSize(10).font('Helvetica-Bold').text('Data de Nascimento', col2, gridY + 40);
    doc.fontSize(12).font('Helvetica').text(patient.birthDate || '--/--/----', col2, gridY + 55);

    doc.fontSize(10).font('Helvetica-Bold').text('E-mail', col1, gridY + 40);
    doc.fontSize(12).font('Helvetica').text(patient.email, col1, gridY + 55);

    // Linha 3
    doc.fontSize(10).font('Helvetica-Bold').text('Telefone', col2, gridY + 80);
    doc.fontSize(12).font('Helvetica').text(patient.phone || '(81) 99999-9999', col2, gridY + 95);

    // ==========================================
    // 4. CAIXA DE RESULTADO
    // ==========================================
    const boxY = 340;
    const boxHeight = 200;
    const boxWidth = 515;

    doc.roundedRect(40, boxY, boxWidth, boxHeight, 15).fill('#f2f2f2');

    doc.fillColor('#333333');
    doc.fontSize(14).font('Helvetica-Bold').text('Detalhe do Laudo', 60, boxY + 20);
    doc.fontSize(12).text('Resultado', 60, boxY + 40);

    const laudoTexto = "O exame de Eletroencefalograma (EEG) digital evidenciou atividade elétrica cerebral de base organizada. Ritmo alfa posterior dominante, simétrico e reativo. Não foram registradas descargas epileptiformes focais ou generalizadas durante o período de vigília e sonolência. Traçado dentro dos limites da normalidade para a faixa etária.";

    doc.fontSize(10).font('Helvetica')
       .text(laudoTexto, 60, boxY + 65, { width: 470, align: 'justify', lineGap: 4 });

    // ==========================================
    // 5. RODAPÉ E ASSINATURA
    // ==========================================
    const footerY = 600;

    // Dados do Médico
    doc.fontSize(11).font('Helvetica').text(`Dr. ${requester.name}`, 40, footerY);
    
    doc.fontSize(9).font('Helvetica-Bold');
    doc.text('CRM:', 40, footerY + 20, { continued: true }).font('Helvetica').text(` ${requester.crm || '123456'}`);
    doc.font('Helvetica-Bold').text('CPF:', 40, footerY + 33, { continued: true }).font('Helvetica').text(' 123.456.789-00');
    doc.font('Helvetica-Bold').text('Data de nascimento:', 40, footerY + 46, { continued: true }).font('Helvetica').text(' 01/02/1980');
    doc.font('Helvetica-Bold').text('E-mail:', 40, footerY + 59, { continued: true }).font('Helvetica').text(` ${requester.email}`);

    // Assinatura Visual
    const sigX = 400;
    const sigY = footerY + 10;

    doc.save();
    doc.translate(sigX, sigY);
    doc.scale(0.8);
    
    doc.lineWidth(2).strokeColor('#000000');
    doc.moveTo(0, 20)
       .bezierCurveTo(20, 0, 40, 40, 60, 10)
       .bezierCurveTo(70, 0, 80, 50, 100, 20)
       .bezierCurveTo(110, 10, 120, 30, 140, 10)
       .stroke();
    
    doc.restore();

    doc.end();
  }
}

export default new ReportController();