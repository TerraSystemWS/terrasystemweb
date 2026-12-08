// Contrato de dados entre este frontend e o futuro módulo `terra` do core-api (Gossi).
// Os nomes e formatos seguem os DTOs já existentes no core-api sempre que possível:
//  - Session  ≈ auth/api/dto/UserDto  (+ dados de cliente vindos do módulo terra)
//  - Invoice  ≈ pagu/api/dto/InvoiceDto (+ linhas, prazo e projeto, a acrescentar no módulo terra)
// Ver docs/API.md para a lista completa de endpoints.

export type Session = {
  userId: string;
  email: string;
  name: string;
  company: string;
};

export type ProjectStatus =
  | "PROPOSTA"
  | "EM_CURSO"
  | "EM_REVISAO"
  | "ENTREGUE"
  | "MANUTENCAO"
  | "PAUSADO";

export type Milestone = {
  id: string;
  title: string;
  description?: string;
  due: string; // ISO date
  doneAt?: string; // ISO date — presente quando concluída
};

export type ProjectUpdate = {
  date: string; // ISO datetime
  author: string;
  text: string;
};

export type Deliverable = {
  name: string;
  kind: "ambiente" | "documento" | "codigo" | "app";
  url?: string;
  note?: string;
};

export type Sla = {
  availabilityTarget: number; // ex.: 99.5
  availabilityLastMonth: number;
  openTickets: number;
  lastBackupAt: string;
  lastRestoreTestAt: string;
};

export type Project = {
  id: string;
  code: string; // ex.: SAS07 — o mesmo id das propostas comerciais
  name: string;
  summary: string;
  status: ProjectStatus;
  progress: number; // 0–100
  startedAt: string;
  dueAt?: string;
  deliveredAt?: string;
  stack: string[];
  milestones: Milestone[];
  updates: ProjectUpdate[];
  deliverables: Deliverable[];
  sla?: Sla;
};

// Igual ao enum pagu/domain/InvoiceStatus.
export type InvoiceStatus = "PENDING" | "PAID" | "FAILED" | "CANCELLED";

export type InvoiceLine = {
  description: string;
  quantity: number;
  unitAmount: number;
};

export type Invoice = {
  id: number;
  merchantRef: string;
  number: string; // número fiscal visível ao cliente, ex.: FT 2026/014
  projectId?: string;
  amount: number;
  currency: "CVE";
  description: string;
  originModule: "terra";
  status: InvoiceStatus;
  createdAt: string;
  dueAt: string;
  paidAt?: string;
  lines: InvoiceLine[];
};

// ---------- Suporte (pedidos por projeto) ----------
// Prioridade e tempos de resposta seguem o contrato de manutenção (content/arquivo/engenharia/sla.md).
export type TicketStatus = "ABERTO" | "EM_ANALISE" | "AGUARDA_CLIENTE" | "RESOLVIDO";
export type TicketPriority = "BAIXA" | "MEDIA" | "ALTA" | "CRITICA";

export type TicketMessage = {
  date: string; // ISO datetime
  author: string;
  from: "cliente" | "terrasystem";
  text: string;
};

export type Ticket = {
  id: string;
  number: string; // ex.: SUP-0142
  projectId: string;
  subject: string;
  status: TicketStatus;
  priority: TicketPriority;
  createdAt: string;
  updatedAt: string;
  firstResponseAt?: string;
  resolvedAt?: string;
  messages: TicketMessage[];
};

// ---------- Documentos do cliente ----------
export type DocumentKind = "contrato" | "proposta" | "ata" | "relatorio" | "manual" | "tecnico";

export type ClientDocument = {
  id: string;
  projectId?: string;
  title: string;
  kind: DocumentKind;
  date: string; // ISO date
  format: "PDF" | "DOCX" | "XLSX" | "ZIP";
  sizeKb: number;
  signed?: boolean;
};
