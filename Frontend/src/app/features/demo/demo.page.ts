import { Component, computed, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { DemoSession } from './demo-session';

type Status = 'Aberto' | 'Em atendimento' | 'Resolvido';
type Priority = 'Alta' | 'Média' | 'Baixa';
interface Ticket { id: string; title: string; area: string; category: string; priority: Priority; status: Status; date: string; description: string; }

const initial: Ticket[] = [
  { id: 'SD-108', title: 'Sem acesso à rede interna', area: 'Financeiro', category: 'Infraestrutura', priority: 'Alta', status: 'Aberto', date: 'Hoje, 09:42', description: 'A estação não consegue acessar os recursos da rede interna. Verificar conectividade e configuração.' },
  { id: 'SD-107', title: 'Configurar e-mail corporativo', area: 'Comercial', category: 'Acessos', priority: 'Média', status: 'Em atendimento', date: 'Hoje, 09:15', description: 'Configuração da caixa de e-mail em uma nova estação de trabalho.' },
  { id: 'SD-106', title: 'Impressora não responde', area: 'Administrativo', category: 'Hardware', priority: 'Média', status: 'Aberto', date: 'Hoje, 08:57', description: 'Documentos permanecem na fila de impressão. Verificar driver e conexão.' },
  { id: 'SD-105', title: 'Solicitar acesso ao sistema', area: 'Recursos Humanos', category: 'Acessos', priority: 'Baixa', status: 'Em atendimento', date: 'Ontem, 16:30', description: 'Liberar acesso ao sistema interno após validação do responsável.' },
  { id: 'SD-104', title: 'Atualizar aplicativo de gestão', area: 'Operações', category: 'Software', priority: 'Baixa', status: 'Resolvido', date: 'Ontem, 14:12', description: 'Atualização instalada e funcionamento validado.' },
  { id: 'SD-103', title: 'Computador não inicializa', area: 'Logística', category: 'Hardware', priority: 'Alta', status: 'Aberto', date: 'Ontem, 11:04', description: 'Estação apresenta falha na inicialização. Necessário diagnóstico.' },
  { id: 'SD-102', title: 'Redefinição de senha', area: 'Financeiro', category: 'Acessos', priority: 'Média', status: 'Resolvido', date: 'Ontem, 10:18', description: 'Senha redefinida e acesso restabelecido.' },
];
@Component({
  selector: 'app-demo',
  imports: [RouterLink],
  templateUrl: './demo.page.html',
  styleUrl: './demo.page.css',
})
export class DemoPage {
  private readonly session = inject(DemoSession);
  private readonly router = inject(Router);

  signOut(): void {
    this.session.signOut();
    this.router.navigateByUrl('/demo/login', { replaceUrl: true });
  }

  readonly tickets = signal(initial.map(ticket => ({ ...ticket })));
  readonly query = signal('');
  readonly status = signal('Todos');
  readonly priority = signal('Todas');
  readonly selected = signal<string | null>(null);
  readonly statuses: Status[] = ['Aberto', 'Em atendimento', 'Resolvido'];
  readonly priorities: Priority[] = ['Alta', 'Média', 'Baixa'];
  readonly metrics = computed(() => [
    { label: 'Total de chamados', value: this.tickets().length, tone: 'total' },
    { label: 'Abertos', value: this.tickets().filter(t => t.status === 'Aberto').length, tone: 'open' },
    { label: 'Em atendimento', value: this.tickets().filter(t => t.status === 'Em atendimento').length, tone: 'progress' },
    { label: 'Resolvidos', value: this.tickets().filter(t => t.status === 'Resolvido').length, tone: 'done' },
  ]);
  readonly filtered = computed(() => {
    const q = this.query().trim().toLocaleLowerCase('pt-BR');
    return this.tickets().filter(t => (this.status() === 'Todos' || t.status === this.status()) &&
      (this.priority() === 'Todas' || t.priority === this.priority()) &&
      [t.id, t.title, t.area, t.category].some(v => v.toLocaleLowerCase('pt-BR').includes(q)));
  });
  readonly detail = computed(() => this.tickets().find(t => t.id === this.selected()));
  updateStatus(id: string, status: string) {
    if (!this.statuses.includes(status as Status)) return;
    this.tickets.update(tickets => tickets.map(t => t.id === id ? { ...t, status: status as Status } : t));
  }
  reset() {
    this.tickets.set(initial.map(ticket => ({ ...ticket })));
    this.query.set(''); this.status.set('Todos'); this.priority.set('Todas'); this.selected.set(null);
  }
  exportCsv() {
    const escape = (value: string) => '"' + value.replaceAll('"', '""') + '"';
    const rows = [['Código', 'Chamado', 'Setor', 'Categoria', 'Prioridade', 'Status', 'Registrado em'],
      ...this.filtered().map(t => [t.id, t.title, t.area, t.category, t.priority, t.status, t.date])];
    const blob = new Blob(['\uFEFF' + rows.map(row => row.map(escape).join(';')).join('\r\n')], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a'); link.href = url; link.download = 'stormdesk-chamados.csv'; link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
}
