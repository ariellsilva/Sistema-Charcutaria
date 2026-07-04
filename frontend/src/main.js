import './style.css'

// ── Dados mock ────────────────────────────────────────────
const data = {
  products: [
    { id: 'p1', name: 'Presunto Cru Ibérico', category: 'Presuntos', emoji: '🥩', basePrice: 89.90, stockQuantity: 42, inCuringProcess: false },
    { id: 'p2', name: 'Salame Tipo Milano', category: 'Embutidos', emoji: '🌭', basePrice: 34.50, stockQuantity: 18, inCuringProcess: false },
    { id: 'p3', name: 'Copa Defumada', category: 'Embutidos', emoji: '🥓', basePrice: 47.00, stockQuantity: 5, inCuringProcess: false },
    { id: 'p4', name: 'Pancetta Artesanal', category: 'Especiais', emoji: '🍖', basePrice: 62.00, stockQuantity: 0, inCuringProcess: true },
    { id: 'p5', name: 'Linguiça Toscana', category: 'Embutidos', emoji: '🌶️', basePrice: 28.00, stockQuantity: 67, inCuringProcess: false },
    { id: 'p6', name: 'Queijo Pecorino', category: 'Queijos', emoji: '🧀', basePrice: 55.00, stockQuantity: 24, inCuringProcess: false },
    { id: 'p7', name: 'Bresaola', category: 'Especiais', emoji: '🥩', basePrice: 94.00, stockQuantity: 9, inCuringProcess: true },
    { id: 'p8', name: 'Mortadela Bolonha', category: 'Embutidos', emoji: '🍖', basePrice: 22.00, stockQuantity: 80, inCuringProcess: false },
  ],

  orders: [
    { id: 'PED-001', client: 'Mercado São Paulo', clientType: 'ATACADO', date: '19/05/2026', total: 1240.00, items: 8, status: 'PAGO' },
    { id: 'PED-002', client: 'Fernanda Mota', clientType: 'CLIENTE_PF', date: '19/05/2026', total: 287.50, items: 3, status: 'AGUARDANDO' },
    { id: 'PED-003', client: 'Restaurante Bella Napoli', clientType: 'ATACADO', date: '18/05/2026', total: 3480.00, items: 14, status: 'DESPACHADO' },
    { id: 'PED-004', client: 'Carlos Henrique', clientType: 'CLIENTE_PF', date: '18/05/2026', total: 115.00, items: 2, status: 'PAGO' },
    { id: 'PED-005', client: 'Empório Gourmet', clientType: 'ATACADO', date: '17/05/2026', total: 2120.00, items: 11, status: 'ENTREGUE' },
    { id: 'PED-006', client: 'Ana Lucia Ferreira', clientType: 'CLIENTE_PF', date: '17/05/2026', total: 436.00, items: 4, status: 'CANCELADO' },
    { id: 'PED-007', client: 'Delicatessen Central', clientType: 'ATACADO', date: '16/05/2026', total: 1870.00, items: 9, status: 'ENTREGUE' },
  ],

  clients: [
    { id: 'c1', name: 'Mercado São Paulo', type: 'ATACADO', phone: '(11) 3456-7890', orders: 24, total: 18400, color: '#1A5E8A' },
    { id: 'c2', name: 'Restaurante Bella Napoli', type: 'ATACADO', phone: '(11) 98765-4321', orders: 18, total: 12960, color: '#2E7D52' },
    { id: 'c3', name: 'Fernanda Mota', type: 'CLIENTE_PF', phone: '(11) 99887-6655', orders: 6, total: 1240, color: '#7B1D1D' },
    { id: 'c4', name: 'Empório Gourmet', type: 'ATACADO', phone: '(11) 3321-9988', orders: 31, total: 24500, color: '#B8891A' },
    { id: 'c5', name: 'Carlos Henrique', type: 'CLIENTE_PF', phone: '(11) 97654-3210', orders: 4, total: 680, color: '#7B1D1D' },
    { id: 'c6', name: 'Delicatessen Central', type: 'ATACADO', phone: '(11) 3210-5566', orders: 15, total: 9800, color: '#1A5E8A' },
    { id: 'c7', name: 'Ana Lucia Ferreira', type: 'CLIENTE_PF', phone: '(11) 96543-2109', orders: 3, total: 520, color: '#7B1D1D' },
  ],

  conversations: [
    { id: 'cv1', name: 'João Alves', phone: '(11) 99123-4567', preview: 'Quero ver o cardápio...', intent: 'comprar', time: '14:32', initials: 'JA' },
    { id: 'cv2', name: 'Maria Clara', phone: '(11) 98876-5432', preview: 'Onde está meu pedido?', intent: 'status', time: '13:55', initials: 'MC' },
    { id: 'cv3', name: 'Roberto Lima', phone: '(11) 97765-4321', preview: 'Quero falar com um atendente', intent: 'humano', time: '13:10', initials: 'RL' },
    { id: 'cv4', name: 'Patrícia Souza', phone: '(11) 96654-3210', preview: 'Olá! Qual o preço do salame?', intent: 'comprar', time: '12:44', initials: 'PS' },
    { id: 'cv5', name: 'Fernando Costa', phone: '(11) 95543-2109', preview: 'Bom dia!', intent: 'saudacao', time: 'ontem', initials: 'FC' },
  ],
}

// ── Utilitários ───────────────────────────────────────────
const fmt = (n) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
const fmtPF = (p) => fmt(p * 1.15)

function badge(status) {
  const map = {
    PAGO: ['badge-green', 'Pago'],
    AGUARDANDO: ['badge-yellow', 'Aguardando'],
    DESPACHADO: ['badge-blue', 'Despachado'],
    ENTREGUE: ['badge-gray', 'Entregue'],
    CANCELADO: ['badge-red', 'Cancelado'],
    ATACADO: ['badge-blue', 'Atacado'],
    CLIENTE_PF: ['badge-orange', 'Pessoa Física'],
  }
  const [cls, label] = map[status] || ['badge-gray', status]
  return `<span class="badge ${cls}">${label}</span>`
}

function stockClass(qty, max = 80) {
  const pct = (qty / max) * 100
  if (pct > 40) return 'high'
  if (pct > 15) return 'mid'
  return 'low'
}

function stockPct(qty, max = 80) {
  return Math.min(100, Math.round((qty / max) * 100))
}

function initials(name) {
  return name.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase()
}

// ── Toast ─────────────────────────────────────────────────
function showToast(msg, type = 'success') {
  let container = document.querySelector('.toast-container')
  if (!container) {
    container = document.createElement('div')
    container.className = 'toast-container'
    document.body.appendChild(container)
  }
  const t = document.createElement('div')
  t.className = `toast ${type}`
  t.innerHTML = `
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
      ${type === 'success' ? '<polyline points="20 6 9 17 4 12"/>' : type === 'error' ? '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>' : '<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>'}
    </svg>
    ${msg}
  `
  container.appendChild(t)
  setTimeout(() => t.remove(), 3000)
}

// ── Modal ─────────────────────────────────────────────────
function openModal(title, bodyHtml, footerHtml = '') {
  document.getElementById('modalTitle').textContent = title
  document.getElementById('modalBody').innerHTML = bodyHtml
  document.getElementById('modalFooter').innerHTML = footerHtml
  document.getElementById('modalOverlay').classList.add('open')
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open')
}

// ── Páginas ───────────────────────────────────────────────
function renderDashboard() {
  const pago = data.orders.filter(o => o.status === 'PAGO').length
  const receita = data.orders.reduce((s, o) => s + o.total, 0)
  const baixoEstoque = data.products.filter(p => p.stockQuantity > 0 && p.stockQuantity < 10).length
  const emCura = data.products.filter(p => p.inCuringProcess).length

  return `
  <div class="page-fade">
    <div class="page-header">
      <div class="page-header-left">
        <h1>Dashboard</h1>
        <p>Visão geral do sistema — ${new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
      </div>
    </div>

    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-header">
          <span class="stat-label">Receita Total</span>
          <div class="stat-icon orange">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></svg>
          </div>
        </div>
        <div class="stat-value">${fmt(receita)}</div>
        <div class="stat-delta"><strong>↑ 12%</strong> vs. semana passada</div>
      </div>
      <div class="stat-card">
        <div class="stat-header">
          <span class="stat-label">Pedidos Ativos</span>
          <div class="stat-icon red">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="1"/></svg>
          </div>
        </div>
        <div class="stat-value">${pago + 1}</div>
        <div class="stat-delta">${pago} aguardando despacho</div>
      </div>
      <div class="stat-card">
        <div class="stat-header">
          <span class="stat-label">Clientes</span>
          <div class="stat-icon green">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>
          </div>
        </div>
        <div class="stat-value">${data.clients.length}</div>
        <div class="stat-delta">${data.clients.filter(c => c.type === 'ATACADO').length} atacado · ${data.clients.filter(c => c.type === 'CLIENTE_PF').length} PF</div>
      </div>
      <div class="stat-card">
        <div class="stat-header">
          <span class="stat-label">Estoque Crítico</span>
          <div class="stat-icon blue">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          </div>
        </div>
        <div class="stat-value">${baixoEstoque}</div>
        <div class="stat-delta">${emCura} produto(s) em cura</div>
      </div>
    </div>

    <div class="dash-grid">
      <div class="recent-orders">
        <div class="table-header">
          <h2>Pedidos Recentes</h2>
          <a href="#" class="btn btn-secondary btn-sm" data-page="pedidos">Ver todos</a>
        </div>
        <table>
          <thead>
            <tr>
              <th>Pedido</th>
              <th>Cliente</th>
              <th>Total</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            ${data.orders.slice(0, 5).map(o => `
              <tr>
                <td class="td-mono">${o.id}</td>
                <td>
                  <div class="td-bold">${o.client}</div>
                  <div style="font-size:11px;color:var(--text-3)">${o.clientType === 'ATACADO' ? 'Atacado' : 'Pessoa Física'}</div>
                </td>
                <td class="td-bold">${fmt(o.total)}</td>
                <td>${badge(o.status)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>

      <div class="quick-panel">
        <div class="alert-card">
          <div class="alert-card-title">
            Alertas de Estoque
            <span class="badge badge-red">${baixoEstoque + emCura}</span>
          </div>
          ${data.products.filter(p => p.stockQuantity < 10).map(p => `
            <div class="alert-item">
              <div class="alert-dot ${p.stockQuantity === 0 || p.inCuringProcess ? 'red' : 'yellow'}"></div>
              <span class="alert-item-text">${p.name}</span>
              <span class="alert-item-meta">${p.inCuringProcess ? 'Em cura' : `${p.stockQuantity} un.`}</span>
            </div>
          `).join('')}
        </div>

        <div class="alert-card">
          <div class="alert-card-title">
            Pedidos Prontos para Despacho
            <span class="badge badge-green">${pago}</span>
          </div>
          ${data.orders.filter(o => o.status === 'PAGO').map(o => `
            <div class="alert-item">
              <div class="alert-dot blue"></div>
              <span class="alert-item-text">${o.client}</span>
              <button class="btn btn-success btn-sm" onclick="handleDispatch('${o.id}')">Despachar</button>
            </div>
          `).join('')}
        </div>

        <div class="alert-card">
          <div class="alert-card-title">Chatbot hoje</div>
          <div class="alert-item">
            <div class="alert-dot blue"></div>
            <span class="alert-item-text">Conversas ativas</span>
            <span class="alert-item-meta">${data.conversations.length}</span>
          </div>
          <div class="alert-item">
            <div class="alert-dot yellow"></div>
            <span class="alert-item-text">Transferidas p/ humano</span>
            <span class="alert-item-meta">2</span>
          </div>
          <div class="alert-item">
            <div class="alert-dot red"></div>
            <span class="alert-item-text">Sem resposta</span>
            <span class="alert-item-meta">0</span>
          </div>
        </div>
      </div>
    </div>
  </div>`
}

function renderProdutos() {
  return `
  <div class="page-fade">
    <div class="page-header">
      <div class="page-header-left">
        <h1>Produtos</h1>
        <p>${data.products.length} produtos cadastrados · ${data.products.filter(p => p.inCuringProcess).length} em cura</p>
      </div>
      <button class="btn btn-primary" onclick="openModalNovoProduto()">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
        Novo Produto
      </button>
    </div>

    <div class="cards-grid">
      ${data.products.map(p => {
        const pct = p.inCuringProcess ? 0 : stockPct(p.stockQuantity)
        const cls = p.inCuringProcess ? 'low' : stockClass(p.stockQuantity)
        return `
        <div class="product-card">
          <div class="product-card-header">
            <span class="product-emoji">${p.emoji}</span>
            <div class="product-badges">
              ${p.inCuringProcess ? '<span class="badge badge-curing">Em cura</span>' : p.stockQuantity === 0 ? '<span class="badge badge-red">Sem estoque</span>' : p.stockQuantity < 10 ? '<span class="badge badge-yellow">Estoque baixo</span>' : '<span class="badge badge-green">Disponível</span>'}
            </div>
          </div>
          <div class="product-name">${p.name}</div>
          <div class="product-category">${p.category}</div>

          <div class="product-price-row">
            <div>
              <div class="price-label">Atacado</div>
              <div class="price-value">${fmt(p.basePrice)}</div>
            </div>
            <div style="text-align:right">
              <div class="price-label">PF (+15%)</div>
              <div class="price-pf"><span>${fmtPF(p.basePrice)}</span></div>
            </div>
          </div>

          <div class="stock-bar-wrap">
            <div class="stock-label-row">
              <span class="stock-label">Estoque</span>
              <span class="stock-qty">${p.inCuringProcess ? '— em cura' : `${p.stockQuantity} unidades`}</span>
            </div>
            <div class="stock-bar">
              <div class="stock-bar-fill ${cls}" style="width:${pct}%"></div>
            </div>
          </div>

          <div class="product-actions">
            <button class="btn btn-secondary btn-sm" onclick="openModalEditarProduto('${p.id}')">Editar</button>
            <button class="btn btn-primary btn-sm" onclick="openModalEstoque('${p.id}')">Estoque</button>
          </div>
        </div>`
      }).join('')}
    </div>
  </div>`
}

function renderPedidos() {
  return `
  <div class="page-fade">
    <div class="page-header">
      <div class="page-header-left">
        <h1>Pedidos</h1>
        <p>${data.orders.length} pedidos no período</p>
      </div>
      <button class="btn btn-primary" onclick="openModalNovoPedido()">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
        Novo Pedido
      </button>
    </div>

    <div class="table-card">
      <div class="table-header">
        <h2>Todos os Pedidos</h2>
        <div class="table-header-right">
          <div class="search-wrap">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <input class="search-input" id="searchPedidos" placeholder="Buscar pedido..." oninput="filterPedidos(this.value)">
          </div>
          <select class="filter-select" id="filterStatus" onchange="filterPedidos()">
            <option value="">Todos os status</option>
            <option value="AGUARDANDO">Aguardando</option>
            <option value="PAGO">Pago</option>
            <option value="DESPACHADO">Despachado</option>
            <option value="ENTREGUE">Entregue</option>
            <option value="CANCELADO">Cancelado</option>
          </select>
        </div>
      </div>
      <table>
        <thead>
          <tr>
            <th>Pedido</th>
            <th>Cliente</th>
            <th>Tipo</th>
            <th>Data</th>
            <th>Itens</th>
            <th>Total</th>
            <th>Status</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody id="tbodyPedidos">
          ${renderRowsPedidos(data.orders)}
        </tbody>
      </table>
      <div class="table-footer">
        <span>Mostrando ${data.orders.length} de ${data.orders.length} pedidos</span>
        <div class="pagination">
          <button class="page-btn active">1</button>
          <button class="page-btn">2</button>
          <button class="page-btn">›</button>
        </div>
      </div>
    </div>
  </div>`
}

function renderRowsPedidos(orders) {
  return orders.map(o => `
    <tr>
      <td class="td-mono">${o.id}</td>
      <td class="td-bold">${o.client}</td>
      <td>${badge(o.clientType)}</td>
      <td style="color:var(--text-3);font-size:13px">${o.date}</td>
      <td style="color:var(--text-3)">${o.items} itens</td>
      <td class="td-bold">${fmt(o.total)}</td>
      <td>${badge(o.status)}</td>
      <td>
        <div class="td-actions">
          <button class="btn btn-secondary btn-sm" onclick="openModalDetalhePedido('${o.id}')">Ver</button>
          ${o.status === 'PAGO' ? `<button class="btn btn-success btn-sm" onclick="handleDispatch('${o.id}')">Despachar</button>` : ''}
          ${o.status === 'AGUARDANDO' ? `<button class="btn btn-primary btn-sm" onclick="handleConfirmPagamento('${o.id}')">Confirmar Pgto</button>` : ''}
        </div>
      </td>
    </tr>
  `).join('')
}

function renderClientes() {
  return `
  <div class="page-fade">
    <div class="page-header">
      <div class="page-header-left">
        <h1>Clientes</h1>
        <p>${data.clients.length} clientes cadastrados</p>
      </div>
      <button class="btn btn-primary" onclick="openModalNovoCliente()">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
        Novo Cliente
      </button>
    </div>

    <div class="table-card">
      <div class="table-header">
        <h2>Todos os Clientes</h2>
        <div class="table-header-right">
          <div class="search-wrap">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <input class="search-input" placeholder="Buscar cliente...">
          </div>
          <select class="filter-select">
            <option value="">Todos os tipos</option>
            <option value="ATACADO">Atacado</option>
            <option value="CLIENTE_PF">Pessoa Física</option>
          </select>
        </div>
      </div>
      <table>
        <thead>
          <tr>
            <th>Cliente</th>
            <th>Tipo</th>
            <th>Telefone</th>
            <th>Pedidos</th>
            <th>Total Gasto</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          ${data.clients.map(c => `
            <tr>
              <td>
                <div class="client-avatar-cell">
                  <div class="client-avatar" style="background:${c.color}">${initials(c.name)}</div>
                  <span class="td-bold">${c.name}</span>
                </div>
              </td>
              <td>${badge(c.type)}</td>
              <td style="color:var(--text-3)">${c.phone}</td>
              <td>${c.orders}</td>
              <td class="td-bold">${fmt(c.total)}</td>
              <td>
                <div class="td-actions">
                  <button class="btn btn-secondary btn-sm" onclick="openModalDetalheCliente('${c.id}')">Ver</button>
                  <button class="btn btn-primary btn-sm" onclick="openModalNovoPedidoCliente('${c.id}')">Novo Pedido</button>
                </div>
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
      <div class="table-footer">
        <span>Mostrando ${data.clients.length} de ${data.clients.length} clientes</span>
        <div class="pagination">
          <button class="page-btn active">1</button>
        </div>
      </div>
    </div>
  </div>`
}

const intentLabels = { comprar: 'Comprar', status: 'Status pedido', humano: 'Falar c/ humano', saudacao: 'Saudação', estoque: 'Estoque', financeiro: 'Financeiro', cliente: 'Clientes', duvida: 'Dúvida' }
const intentColors = { comprar: 'var(--primary)', status: 'var(--blue)', humano: 'var(--yellow)', saudacao: 'var(--green)' }
const intentPcts = { comprar: 58, status: 24, humano: 11, saudacao: 7 }

function renderChatbot() {
  chatStack = [] // reinicia o histórico de navegação ao abrir a página
  return `
  <div class="page-fade">
    <div class="page-header">
      <div class="page-header-left">
        <h1>Chatbot WhatsApp</h1>
        <p>Monitoramento e simulação de atendimento</p>
      </div>
      <div style="display:flex;gap:8px">
        <span class="badge badge-green" style="padding:6px 12px;font-size:12px">
          <span class="status-dot"></span> Online
        </span>
      </div>
    </div>

    <div class="chatbot-grid">
      <div>
        <div class="chat-window">
          <div class="chat-header">
            <div class="chat-bot-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>
            </div>
            <div>
              <div class="chat-bot-name">Assistente Mantovani</div>
              <div class="chat-bot-status"><span class="status-dot"></span> Online agora</div>
            </div>
          </div>
          <div class="chat-messages" id="chatMessages">
            <div class="chat-msg bot">
              <div>
                <div class="msg-bubble">Olá! 👋 Sou o <strong>Assistente Mantovani</strong>. Conheço seu estoque, pedidos, clientes e faturamento. O que você quer saber?</div>
                <div class="msg-time">Agora</div>
              </div>
            </div>
            <div class="assist-chips">
              <button class="assist-chip" data-q="estoque crítico">📦 Estoque crítico</button>
              <button class="assist-chip" data-q="faturamento">💰 Faturamento</button>
              <button class="assist-chip" data-q="pedidos para despachar">🚚 Pedidos a despachar</button>
              <button class="assist-chip" data-q="como criar um pedido">➕ Como criar um pedido</button>
              <button class="assist-chip" data-q="ajuda">❓ Ajuda</button>
            </div>
          </div>
          <div class="chat-input-row">
            <input class="chat-input" id="chatInput" placeholder="Digite uma mensagem..." onkeydown="if(event.key==='Enter') sendChatMessage()">
            <button class="chat-send" onclick="sendChatMessage()">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
            </button>
          </div>
        </div>
        <p style="font-size:11.5px;color:var(--text-3);margin-top:10px;text-align:center">Pergunte sobre estoque, faturamento, pedidos ou clientes — ou use os botões.</p>
      </div>

      <div class="chat-stats-col">
        <div class="intent-chart">
          <div class="intent-chart-title">Intenções detectadas hoje</div>
          ${Object.entries(intentPcts).map(([key, pct]) => `
            <div class="intent-item">
              <span class="intent-label">${intentLabels[key]}</span>
              <div class="intent-bar-wrap">
                <div class="intent-bar" style="width:${pct}%;background:${intentColors[key]}"></div>
              </div>
              <span class="intent-pct">${pct}%</span>
            </div>
          `).join('')}
        </div>

        <div class="conv-log">
          <div class="conv-log-header">
            <span class="conv-log-title">Conversas recentes</span>
            <span class="badge badge-blue" id="convCount">${data.conversations.length}</span>
          </div>
          <div id="convLogItems">${renderConvItems()}</div>
        </div>
      </div>
    </div>
  </div>`
}

// ── Chatbot lógica ────────────────────────────────────────
// Usa o mesmo motor auto-consciente do assistente flutuante.
function sendChatMessage(text) {
  const input = document.getElementById('chatInput')
  const val = (text !== undefined ? text : input.value).trim()
  if (!val) return

  appendMsg(escapeHtml(val), 'user')
  if (text === undefined) input.value = ''
  logConversation(val)
  chatStack.push(val)

  const ans = assistAnswer(val)
  setTimeout(() => {
    appendMsg(ans.html, 'bot')
    appendChatChips(ans.chips)
  }, 500)
}

function chatReplay(query) {
  const ans = assistAnswer(query)
  setTimeout(() => {
    appendMsg(ans.html, 'bot')
    appendChatChips(ans.chips)
  }, 300)
}

function chatBack() {
  chatStack.pop()
  const prev = chatStack[chatStack.length - 1]
  if (!prev) { chatMenu(); return }
  chatReplay(prev)
}

function chatMenu() {
  chatStack = []
  chatReplay('ajuda')
}

function appendChatChips(chips) {
  if (!chips || !chips.length) return
  const container = document.getElementById('chatMessages')
  if (!container) return
  const c = document.createElement('div')
  c.className = 'assist-chips'
  chips.forEach(ch => {
    const b = document.createElement('button')
    b.className = 'assist-chip'
    b.textContent = ch.label
    if (ch.act) b.dataset.act = ch.act
    else if (ch.back) b.dataset.back = '1'
    else if (ch.menu) b.dataset.menu = '1'
    else b.dataset.q = ch.q
    c.appendChild(b)
  })
  container.appendChild(c)
  container.scrollTop = container.scrollHeight
}

function appendMsg(text, type) {
  const container = document.getElementById('chatMessages')
  if (!container) return
  const now = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
  const div = document.createElement('div')
  div.className = `chat-msg ${type}`
  div.innerHTML = `<div><div class="msg-bubble">${text}</div><div class="msg-time">${now}</div></div>`
  container.appendChild(div)
  container.scrollTop = container.scrollHeight
}

// ── Persistência (localStorage) ───────────────────────────
const STORE_KEY = 'mantovani_data'

function saveAll() {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify({
      products: data.products,
      orders: data.orders,
      clients: data.clients,
      conversations: data.conversations,
    }))
  } catch { /* ignora */ }
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORE_KEY)
    if (!raw) return
    const saved = JSON.parse(raw)
    for (const key of ['products', 'orders', 'clients', 'conversations']) {
      if (Array.isArray(saved[key])) data[key] = saved[key]
    }
  } catch { /* localStorage indisponível ou corrompido — segue com os dados mock */ }
}

function detectIntent(text) {
  const t = text.toLowerCase()
  if (/\b(oi|olá|ola|bom dia|boa tarde|boa noite|eai|hey)\b/.test(t)) return 'saudacao'
  if (/atend|humano|reclam|socorro|problema/.test(t)) return 'humano'
  if (/cliente|atacado|comprador|pessoa f/.test(t)) return 'cliente'
  if (/fatur|receita|venda|faturei|ticket|lucro|preço|preco|valor|margem/.test(t)) return 'financeiro'
  if (/despach|pagamento|aguard|status|entrega|pedido/.test(t)) return 'status'
  if (/estoque|produto|cura|repor|catálogo|catalogo|cardápio|cardapio/.test(t)) return 'estoque'
  if (/comprar/.test(t)) return 'comprar'
  return 'duvida'
}

function logConversation(text) {
  const clean = text.trim()
  if (!clean) return
  const preview = clean.length > 40 ? clean.slice(0, 40) + '…' : clean
  const now = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
  data.conversations.unshift({
    id: 'cv-' + Date.now(),
    name: 'Você (painel)',
    phone: '—',
    preview,
    intent: detectIntent(clean),
    time: now,
    initials: 'VC',
  })
  if (data.conversations.length > 30) data.conversations.length = 30
  saveAll()
  refreshConvLog()
}

function renderConvItems() {
  return data.conversations.map(cv => `
    <div class="conv-item">
      <div class="conv-avatar">${escapeHtml(cv.initials)}</div>
      <div class="conv-info">
        <div class="conv-name">${escapeHtml(cv.name)}</div>
        <div class="conv-preview">${escapeHtml(cv.preview)}</div>
      </div>
      <div class="conv-meta">
        <div class="conv-time">${escapeHtml(cv.time)}</div>
        <div class="conv-intent"><span class="badge badge-gray" style="font-size:10px;padding:2px 6px">${intentLabels[cv.intent] || cv.intent}</span></div>
      </div>
    </div>
  `).join('')
}

function refreshConvLog() {
  const items = document.getElementById('convLogItems')
  if (items) items.innerHTML = renderConvItems()
  const count = document.getElementById('convCount')
  if (count) count.textContent = data.conversations.length
}

// ── Modais ────────────────────────────────────────────────
window.openModalNovoProduto = () => {
  openModal('Novo Produto', `
    <div class="form-row">
      <div class="form-group"><label class="form-label">Nome do produto</label><input class="form-input" id="prodNome" placeholder="Ex: Salame Milano"></div>
      <div class="form-group"><label class="form-label">Categoria</label>
        <select class="form-select" id="prodCategoria"><option>Embutidos</option><option>Presuntos</option><option>Queijos</option><option>Especiais</option></select>
      </div>
    </div>
    <div class="form-row">
      <div class="form-group"><label class="form-label">Preço base (Atacado)</label><input class="form-input" id="prodPreco" type="number" step="0.01" min="0" placeholder="0,00"></div>
      <div class="form-group"><label class="form-label">Quantidade em estoque</label><input class="form-input" id="prodEstoque" type="number" min="0" placeholder="0"></div>
    </div>
    <div class="form-group">
      <label class="form-check">
        <input type="checkbox" id="prodCura"> Em processo de cura
      </label>
      <div class="form-note">Produtos em cura não ficam disponíveis para venda imediata.</div>
    </div>
  `, `
    <button class="btn btn-secondary" onclick="closeModal()">Cancelar</button>
    <button class="btn btn-primary" onclick="handleSalvarProduto()">Salvar Produto</button>
  `)
}

window.handleSalvarProduto = () => {
  const name = document.getElementById('prodNome').value.trim()
  const category = document.getElementById('prodCategoria').value
  const basePrice = parseFloat(document.getElementById('prodPreco').value) || 0
  const stock = parseInt(document.getElementById('prodEstoque').value) || 0
  const curing = document.getElementById('prodCura').checked
  if (!name) { showToast('Informe o nome do produto.', 'error'); return }
  if (basePrice <= 0) { showToast('Informe um preço de atacado válido.', 'error'); return }
  const emojis = { Embutidos: '🌭', Presuntos: '🥩', Queijos: '🧀', Especiais: '🍖' }
  data.products.push({
    id: 'p' + Date.now(),
    name,
    category,
    emoji: emojis[category] || '🍖',
    basePrice,
    stockQuantity: curing ? 0 : stock,
    inCuringProcess: curing,
  })
  saveAll()
  closeModal()
  showToast('Produto cadastrado com sucesso!')
  navigate(currentPage)
}

window.openModalEditarProduto = (id) => {
  const p = data.products.find(x => x.id === id)
  if (!p) return
  openModal(`Editar: ${p.name}`, `
    <div class="form-row">
      <div class="form-group"><label class="form-label">Nome do produto</label><input class="form-input" id="editNome" value="${p.name}"></div>
      <div class="form-group"><label class="form-label">Categoria</label>
        <select class="form-select" id="editCategoria"><option ${p.category==='Embutidos'?'selected':''}>Embutidos</option><option ${p.category==='Presuntos'?'selected':''}>Presuntos</option><option ${p.category==='Queijos'?'selected':''}>Queijos</option><option ${p.category==='Especiais'?'selected':''}>Especiais</option></select>
      </div>
    </div>
    <div class="form-row">
      <div class="form-group"><label class="form-label">Preço base (Atacado)</label><input class="form-input" id="editPreco" type="number" step="0.01" min="0" value="${p.basePrice}"></div>
      <div class="form-group"><label class="form-label">Quantidade em estoque</label><input class="form-input" id="editEstoque" type="number" min="0" value="${p.stockQuantity}" ${p.inCuringProcess?'disabled':''}></div>
    </div>
    <div class="form-group">
      <label class="form-check"><input type="checkbox" id="editCura" ${p.inCuringProcess?'checked':''} onchange="document.getElementById('editEstoque').disabled = this.checked"> Em processo de cura</label>
      <div class="form-note">Preço PF calculado automaticamente: ${fmtPF(p.basePrice)} (+15%)</div>
    </div>
  `, `
    <button class="btn btn-danger btn-sm" style="margin-right:auto" onclick="handleExcluirProduto('${p.id}')">Excluir</button>
    <button class="btn btn-secondary" onclick="closeModal()">Cancelar</button>
    <button class="btn btn-primary" onclick="handleAtualizarProduto('${p.id}')">Salvar</button>
  `)
}

window.handleAtualizarProduto = (id) => {
  const p = data.products.find(x => x.id === id)
  if (!p) return
  const name = document.getElementById('editNome').value.trim()
  if (!name) { showToast('Informe o nome do produto.', 'error'); return }
  p.name = name
  p.category = document.getElementById('editCategoria').value
  p.basePrice = parseFloat(document.getElementById('editPreco').value) || p.basePrice
  p.inCuringProcess = document.getElementById('editCura').checked
  p.stockQuantity = p.inCuringProcess ? 0 : (parseInt(document.getElementById('editEstoque').value) || 0)
  saveAll()
  closeModal()
  showToast('Produto atualizado!')
  navigate(currentPage)
}

window.handleExcluirProduto = (id) => {
  const i = data.products.findIndex(x => x.id === id)
  if (i < 0) return
  data.products.splice(i, 1)
  saveAll()
  closeModal()
  showToast('Produto removido.', 'error')
  navigate(currentPage)
}

window.openModalEstoque = (id) => {
  const p = data.products.find(x => x.id === id)
  if (!p) return
  openModal(`Ajustar Estoque: ${p.name}`, `
    <div style="display:flex;align-items:center;gap:16px;margin-bottom:20px;padding:14px;background:var(--bg);border-radius:8px">
      <span style="font-size:32px">${p.emoji}</span>
      <div>
        <div style="font-weight:600">${p.name}</div>
        <div style="font-size:13px;color:var(--text-3)">Estoque atual: <strong style="color:var(--text)">${p.inCuringProcess ? '— em cura' : p.stockQuantity + ' unidades'}</strong></div>
      </div>
    </div>
    <div class="form-row">
      <div class="form-group">
        <label class="form-label">Tipo de movimentação</label>
        <select class="form-select" id="estoqueTipo"><option value="entrada">Entrada (recebimento)</option><option value="saida">Saída (ajuste manual)</option></select>
      </div>
      <div class="form-group">
        <label class="form-label">Quantidade</label>
        <input class="form-input" id="estoqueQtd" type="number" min="1" placeholder="0">
      </div>
    </div>
    <div class="form-group">
      <label class="form-label">Observação (opcional)</label>
      <input class="form-input" id="estoqueObs" placeholder="Motivo da movimentação...">
    </div>
  `, `
    <button class="btn btn-secondary" onclick="closeModal()">Cancelar</button>
    <button class="btn btn-primary" onclick="handleAjustarEstoque('${p.id}')">Confirmar</button>
  `)
}

window.handleAjustarEstoque = (id) => {
  const p = data.products.find(x => x.id === id)
  if (!p) return
  if (p.inCuringProcess) { showToast('Produto em cura não permite movimentação.', 'error'); return }
  const tipo = document.getElementById('estoqueTipo').value
  const qtd = parseInt(document.getElementById('estoqueQtd').value) || 0
  if (qtd <= 0) { showToast('Informe uma quantidade válida.', 'error'); return }
  if (tipo === 'entrada') p.stockQuantity += qtd
  else p.stockQuantity = Math.max(0, p.stockQuantity - qtd)
  saveAll()
  closeModal()
  showToast('Estoque atualizado!')
  navigate(currentPage)
}

window.openModalNovoPedido = (preClientId) => {
  const disponiveis = data.products.filter(p => !p.inCuringProcess && p.stockQuantity > 0)
  openModal('Novo Pedido', `
    <div class="form-group">
      <label class="form-label">Cliente</label>
      <select class="form-select" id="pedidoCliente">
        ${data.clients.map(c => `<option value="${c.id}" ${c.id === preClientId ? 'selected' : ''}>${c.name} (${c.type === 'ATACADO' ? 'Atacado' : 'PF'})</option>`).join('')}
      </select>
    </div>
    <div class="form-group">
      <label class="form-label">Produtos</label>
      ${disponiveis.length ? disponiveis.map(p => `
        <div style="display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid var(--border)">
          <span>${p.emoji}</span>
          <span style="flex:1;font-size:13px">${p.name}</span>
          <span style="font-size:12px;color:var(--text-3)">${fmt(p.basePrice)}</span>
          <input type="number" min="0" max="${p.stockQuantity}" placeholder="0" data-prod-id="${p.id}" style="width:60px;padding:4px 8px;border:1px solid var(--border);border-radius:6px;font-size:13px;text-align:center">
        </div>
      `).join('') : '<div class="form-note">Nenhum produto disponível em estoque.</div>'}
    </div>
  `, `
    <button class="btn btn-secondary" onclick="closeModal()">Cancelar</button>
    <button class="btn btn-primary" onclick="handleSalvarPedido()">Criar Pedido</button>
  `)
}

window.handleSalvarPedido = () => {
  const clientId = document.getElementById('pedidoCliente')?.value
  const client = data.clients.find(c => c.id === clientId)
  if (!client) { showToast('Selecione um cliente.', 'error'); return }

  let items = 0, total = 0
  const usados = []
  document.querySelectorAll('#modalBody [data-prod-id]').forEach(inp => {
    const qty = parseInt(inp.value) || 0
    if (qty <= 0) return
    const p = data.products.find(x => x.id === inp.dataset.prodId)
    if (!p) return
    const unit = client.type === 'CLIENTE_PF' ? p.basePrice * 1.15 : p.basePrice
    items += qty
    total += unit * qty
    usados.push({ p, qty })
  })
  if (items === 0) { showToast('Adicione ao menos um produto.', 'error'); return }

  // Baixa o estoque dos produtos vendidos
  usados.forEach(({ p, qty }) => { p.stockQuantity = Math.max(0, p.stockQuantity - qty) })

  data.orders.unshift({
    id: 'PED-' + String(data.orders.length + 1).padStart(3, '0'),
    client: client.name,
    clientType: client.type,
    date: new Date().toLocaleDateString('pt-BR'),
    total,
    items,
    status: 'AGUARDANDO',
  })
  client.orders += 1
  client.total += total

  saveAll()
  closeModal()
  showToast('Pedido criado com sucesso!')
  navigate(currentPage)
}

window.openModalDetalhePedido = (id) => {
  const o = data.orders.find(x => x.id === id)
  if (!o) return
  openModal(`Pedido ${o.id}`, `
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:18px">
      <div style="padding:12px;background:var(--bg);border-radius:8px">
        <div style="font-size:11px;color:var(--text-3);text-transform:uppercase;letter-spacing:.5px;margin-bottom:4px">Cliente</div>
        <div style="font-weight:600">${o.client}</div>
        <div style="font-size:12px;color:var(--text-3)">${o.clientType === 'ATACADO' ? 'Atacado' : 'Pessoa Física'}</div>
      </div>
      <div style="padding:12px;background:var(--bg);border-radius:8px">
        <div style="font-size:11px;color:var(--text-3);text-transform:uppercase;letter-spacing:.5px;margin-bottom:4px">Status</div>
        <div>${badge(o.status)}</div>
        <div style="font-size:12px;color:var(--text-3);margin-top:4px">${o.date}</div>
      </div>
    </div>
    <div style="padding:14px;background:var(--accent-light);border-radius:8px;display:flex;justify-content:space-between;align-items:center">
      <span style="font-size:13px;color:var(--text-2)">${o.items} itens no pedido</span>
      <span style="font-size:18px;font-weight:700;color:var(--primary)">${fmt(o.total)}</span>
    </div>
    ${o.status === 'AGUARDANDO' ? `<div style="margin-top:14px;padding:10px 14px;background:var(--yellow-light);border-radius:8px;font-size:13px;color:var(--yellow)">⚠ Aguardando confirmação de pagamento para liberar o despacho.</div>` : ''}
  `, `
    <button class="btn btn-secondary" onclick="closeModal()">Fechar</button>
    ${o.status === 'PAGO' ? `<button class="btn btn-success" onclick="closeModal();handleDispatch('${o.id}')">Despachar Pedido</button>` : ''}
    ${o.status === 'AGUARDANDO' ? `<button class="btn btn-primary" onclick="closeModal();handleConfirmPagamento('${o.id}')">Confirmar Pagamento</button>` : ''}
  `)
}

window.openModalDetalheCliente = (id) => {
  const c = data.clients.find(x => x.id === id)
  if (!c) return
  openModal(c.name, `
    <div style="display:flex;align-items:center;gap:14px;margin-bottom:20px">
      <div class="client-avatar" style="background:${c.color};width:48px;height:48px;font-size:16px">${initials(c.name)}</div>
      <div>
        <div style="font-size:16px;font-weight:700">${c.name}</div>
        <div style="margin-top:4px">${badge(c.type)}</div>
      </div>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px">
      <div style="padding:12px;background:var(--bg);border-radius:8px;text-align:center">
        <div style="font-size:20px;font-weight:700;color:var(--primary)">${c.orders}</div>
        <div style="font-size:11px;color:var(--text-3)">Pedidos</div>
      </div>
      <div style="padding:12px;background:var(--bg);border-radius:8px;text-align:center">
        <div style="font-size:16px;font-weight:700;color:var(--primary)">${fmt(c.total)}</div>
        <div style="font-size:11px;color:var(--text-3)">Total Gasto</div>
      </div>
      <div style="padding:12px;background:var(--bg);border-radius:8px;text-align:center">
        <div style="font-size:16px;font-weight:700;color:var(--primary)">${fmt(c.total / c.orders)}</div>
        <div style="font-size:11px;color:var(--text-3)">Ticket Médio</div>
      </div>
    </div>
    <div style="margin-top:14px;padding:12px;background:var(--bg);border-radius:8px">
      <div style="font-size:11px;color:var(--text-3);margin-bottom:4px">Telefone</div>
      <div style="font-weight:500">${c.phone}</div>
    </div>
    ${c.type === 'CLIENTE_PF' ? `<div style="margin-top:10px;padding:10px 14px;background:var(--accent-light);border-radius:8px;font-size:12.5px;color:var(--text-2)">Este cliente é Pessoa Física — preços com acréscimo de 15% sobre o valor de atacado.</div>` : ''}
  `, `
    <button class="btn btn-secondary" onclick="closeModal()">Fechar</button>
    <button class="btn btn-primary" onclick="closeModal();openModalNovoPedido()">Novo Pedido</button>
  `)
}

window.openModalNovoCliente = () => {
  openModal('Novo Cliente', `
    <div class="form-row">
      <div class="form-group"><label class="form-label">Nome completo / Razão Social</label><input class="form-input" id="clienteNome" placeholder="Nome..."></div>
      <div class="form-group"><label class="form-label">Tipo de cliente</label>
        <select class="form-select" id="clienteTipo"><option value="ATACADO">Atacado (B2B)</option><option value="CLIENTE_PF">Pessoa Física</option></select>
      </div>
    </div>
    <div class="form-row">
      <div class="form-group"><label class="form-label">Telefone / WhatsApp</label><input class="form-input" id="clienteTelefone" placeholder="(11) 99999-9999"></div>
      <div class="form-group"><label class="form-label">E-mail</label><input class="form-input" id="clienteEmail" type="email" placeholder="email@exemplo.com"></div>
    </div>
    <div class="form-group"><label class="form-label">Endereço de entrega</label><input class="form-input" id="clienteEndereco" placeholder="Rua, número, cidade..."></div>
    <div class="form-note" style="margin-top:-8px">Clientes PF terão preços 15% acima do valor de atacado automaticamente.</div>
  `, `
    <button class="btn btn-secondary" onclick="closeModal()">Cancelar</button>
    <button class="btn btn-primary" onclick="handleSalvarCliente()">Salvar Cliente</button>
  `)
}

window.handleSalvarCliente = () => {
  const name = document.getElementById('clienteNome').value.trim()
  const type = document.getElementById('clienteTipo').value
  const phone = document.getElementById('clienteTelefone').value.trim()
  if (!name) { showToast('Informe o nome do cliente.', 'error'); return }
  const colors = { ATACADO: '#1A5E8A', CLIENTE_PF: '#7B1D1D' }
  data.clients.push({
    id: 'c' + Date.now(),
    name,
    type,
    phone: phone || '—',
    orders: 0,
    total: 0,
    color: colors[type] || '#7B1D1D',
  })
  saveAll()
  closeModal()
  showToast('Cliente cadastrado com sucesso!')
  navigate(currentPage)
}

window.openModalNovoPedidoCliente = (id) => {
  const c = data.clients.find(x => x.id === id)
  if (c) { closeModal(); window.openModalNovoPedido(id) }
}

window.handleDispatch = (id) => {
  const o = data.orders.find(x => x.id === id)
  if (!o || o.status !== 'PAGO') {
    showToast('Despacho só permitido com pagamento confirmado.', 'error')
    return
  }
  o.status = 'DESPACHADO'
  saveAll()
  showToast(`Pedido ${id} despachado com sucesso!`)
  navigate(currentPage)
}

window.handleConfirmPagamento = (id) => {
  const o = data.orders.find(x => x.id === id)
  if (!o) return
  o.status = 'PAGO'
  saveAll()
  showToast(`Pagamento do pedido ${id} confirmado!`)
  navigate(currentPage)
}

window.filterPedidos = () => {
  const search = (document.getElementById('searchPedidos')?.value || '').toLowerCase()
  const status = document.getElementById('filterStatus')?.value || ''
  const filtered = data.orders.filter(o => {
    const matchText = o.id.toLowerCase().includes(search) || o.client.toLowerCase().includes(search)
    const matchStatus = !status || o.status === status
    return matchText && matchStatus
  })
  const tbody = document.getElementById('tbodyPedidos')
  if (tbody) tbody.innerHTML = renderRowsPedidos(filtered)
}

window.closeModal = closeModal
window.sendChatMessage = sendChatMessage

// ── Roteamento ────────────────────────────────────────────
const pages = {
  dashboard: { title: 'Dashboard', render: renderDashboard },
  produtos: { title: 'Produtos', render: renderProdutos },
  pedidos: { title: 'Pedidos', render: renderPedidos },
  clientes: { title: 'Clientes', render: renderClientes },
  chatbot: { title: 'Chatbot', render: renderChatbot },
}

let currentPage = 'dashboard'

function navigate(page) {
  if (!pages[page]) return
  currentPage = page
  document.getElementById('pageContent').innerHTML = pages[page].render()
  document.getElementById('topbarTitle').textContent = pages[page].title
  document.querySelectorAll('.nav-item').forEach(el => {
    el.classList.toggle('active', el.dataset.page === page)
  })
  document.getElementById('sidebar')?.classList.remove('open')
}

document.addEventListener('DOMContentLoaded', () => {
  loadState()
  navigate('dashboard')

  document.querySelectorAll('.nav-item').forEach(el => {
    el.addEventListener('click', e => {
      e.preventDefault()
      navigate(el.dataset.page)
    })
  })

  document.getElementById('pageContent').addEventListener('click', e => {
    const pageLink = e.target.closest('[data-page]')
    if (pageLink && !pageLink.classList.contains('nav-item')) {
      e.preventDefault()
      navigate(pageLink.dataset.page)
    }
  })

  document.getElementById('menuToggle')?.addEventListener('click', () => {
    document.getElementById('sidebar')?.classList.toggle('open')
  })

  document.getElementById('modalClose')?.addEventListener('click', closeModal)
  document.getElementById('modalOverlay')?.addEventListener('click', e => {
    if (e.target === document.getElementById('modalOverlay')) closeModal()
  })

  initAssistant()
})

// ── Assistente flutuante (auto-consciente, sem IA) ─────────
// Conhece os dados reais do sistema e ajuda o operador do painel.
// Responde a texto livre (regras por palavra-chave) e a botões prontos.
const assist = { open: false, greeted: false }
let assistStack = [] // histórico de menus do assistente flutuante (para "Voltar")
let chatStack = []   // histórico de menus da página Chatbot (para "Voltar")

const escapeHtml = (s) => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))

// Acrescenta os botões de navegação ("Voltar" / "Menu") às respostas
// que não são o próprio menu principal (marcadas com _root).
function assistAnswer(raw) {
  const res = assistAnswerCore(raw)
  if (!res._root) {
    res.chips = (res.chips || []).concat([
      { label: '⬅ Voltar', back: true },
      { label: '🏠 Menu', menu: true },
    ])
  }
  return res
}

function assistAnswerCore(raw) {
  const t = (raw || '').toLowerCase()
  const has = (...words) => words.some(w => t.includes(w))
  const ul = (arr) => `<ul>${arr.map(x => `<li>${x}</li>`).join('')}</ul>`

  // Recalcula sempre a partir dos dados vivos (mudam com despacho/pagamento)
  const lowStock = data.products.filter(p => !p.inCuringProcess && p.stockQuantity > 0 && p.stockQuantity < 10)
  const outStock = data.products.filter(p => !p.inCuringProcess && p.stockQuantity === 0)
  const curing = data.products.filter(p => p.inCuringProcess)
  const receita = data.orders.reduce((s, o) => s + o.total, 0)
  const aguardando = data.orders.filter(o => o.status === 'AGUARDANDO')
  const prontos = data.orders.filter(o => o.status === 'PAGO')
  const atacado = data.clients.filter(c => c.type === 'ATACADO')
  const pf = data.clients.filter(c => c.type === 'CLIENTE_PF')

  const menuChips = [
    { label: '📦 Estoque crítico', q: 'estoque crítico' },
    { label: '💰 Faturamento', q: 'faturamento' },
    { label: '🚚 Pedidos a despachar', q: 'pedidos para despachar' },
    { label: '➕ Como criar um pedido', q: 'como criar um pedido' },
  ]

  // Saudação
  if (has('oi', 'olá', 'ola', 'bom dia', 'boa tarde', 'boa noite', 'eai', 'e aí', 'hello', 'hey'))
    return { _root: true, html: `Olá! 👋 Sou o <strong>Assistente Mantovani</strong>. Conheço o que acontece no seu sistema — estoque, pedidos, clientes e faturamento. O que você quer saber?`, chips: menuChips }

  // Agradecimento
  if (has('obrigad', 'valeu', 'vlw', 'agradeç', 'agradec', 'show', 'top', 'perfeito'))
    return { _root: true, html: `Disponível sempre que precisar! 😊`, chips: menuChips }

  // Ajuda / menu
  if (has('ajuda', 'help', 'socorro', 'o que voce', 'o que você', 'o que faz', 'o que vc', 'como funciona', 'menu', 'comando', 'opções', 'opcoes', 'não sei', 'nao sei', 'tudo que faz', 'ver tudo'))
    return {
      _root: true,
      html: `Posso te ajudar com:${ul(['📦 Estoque e produtos', '🧾 Pedidos (a pagar / a despachar)', '👥 Clientes', '💰 Faturamento', '➕ Como cadastrar produto, pedido ou cliente'])}Pergunte com suas palavras ou use os botões abaixo. 👇`,
      chips: menuChips.concat([{ label: '👥 Clientes', q: 'clientes' }, { label: '🌡️ Em cura', q: 'produtos em cura' }]),
    }

  // Como cadastrar (verbo de criação + substantivo)
  const wantCreate = has('como', 'criar', 'cadastr', 'adicion', 'registr', 'novo', 'nova', 'fazer', 'incluir')
  if (wantCreate && has('produto'))
    return { html: `Para cadastrar um produto:${ul(['Vá em <strong>Produtos</strong>', 'Clique em <strong>Novo Produto</strong>', 'Preencha nome, categoria, preço de atacado e estoque'])}O preço PF (+15%) é calculado automaticamente. Quer que eu abra o cadastro?`, chips: [{ label: '➕ Abrir cadastro de produto', act: 'new:produto' }, { label: 'Ir para Produtos', act: 'go:produtos' }] }
  if (wantCreate && has('pedido', 'venda', 'comanda'))
    return { html: `Para criar um pedido:${ul(['Vá em <strong>Pedidos</strong> e clique em <strong>Novo Pedido</strong>', 'Escolha o cliente', 'Defina as quantidades dos produtos'])}Posso abrir agora pra você.`, chips: [{ label: '➕ Abrir novo pedido', act: 'new:pedido' }, { label: 'Ir para Pedidos', act: 'go:pedidos' }] }
  if (wantCreate && has('cliente', 'comprador'))
    return { html: `Para cadastrar um cliente:${ul(['Vá em <strong>Clientes</strong> → <strong>Novo Cliente</strong>', 'Informe nome, tipo (Atacado ou PF), contato e endereço'])}Clientes PF recebem +15% no preço automaticamente.`, chips: [{ label: '➕ Abrir novo cliente', act: 'new:cliente' }, { label: 'Ir para Clientes', act: 'go:clientes' }] }

  // Estoque crítico
  if (has('estoque', 'crítico', 'critico', 'baixo', 'acabando', 'repor', 'repos', 'falta', 'esgotad', 'zerado')) {
    if (!lowStock.length && !outStock.length)
      return { html: `✅ Tudo certo com o estoque! Nenhum produto está esgotado ou abaixo de 10 unidades.${curing.length ? ` (${curing.length} em cura)` : ''}`, chips: [{ label: 'Ver produtos', act: 'go:produtos' }] }
    const lines = []
    outStock.forEach(p => lines.push(`${p.emoji} <strong>${p.name}</strong> — <span style="color:var(--red)">esgotado</span>`))
    lowStock.forEach(p => lines.push(`${p.emoji} <strong>${p.name}</strong> — ${p.stockQuantity} un.`))
    return { html: `Encontrei <strong>${outStock.length + lowStock.length}</strong> produto(s) que precisam de atenção:${ul(lines)}`, chips: [{ label: '📦 Repor estoque', act: 'go:produtos' }, { label: '🌡️ Em cura', q: 'produtos em cura' }] }
  }

  // Em cura
  if (has('cura', 'curando', 'curado', 'maturaç', 'maturac')) {
    if (!curing.length) return { html: `Nenhum produto em processo de cura agora.`, chips: menuChips }
    return { html: `🌡️ <strong>${curing.length}</strong> produto(s) em cura (indisponíveis para venda até finalizar):${ul(curing.map(p => `${p.emoji} <strong>${p.name}</strong>`))}`, chips: [{ label: 'Ver produtos', act: 'go:produtos' }] }
  }

  // Faturamento
  if (has('faturamento', 'faturei', 'receita', 'vendas', 'vendi', 'ganho', 'ganhei', 'lucro', 'dinheiro', 'caixa', 'ticket')) {
    const ticket = receita / data.orders.length
    return { html: `💰 Faturamento do período: <strong>${fmt(receita)}</strong> em ${data.orders.length} pedidos.<br>Ticket médio: <strong>${fmt(ticket)}</strong>.`, chips: [{ label: 'Ver pedidos', act: 'go:pedidos' }, { label: '📊 Dashboard', act: 'go:dashboard' }] }
  }

  // Pedidos aguardando pagamento
  if (has('aguardando', 'pendente', 'pagamento', 'pagar', 'a pagar', 'não pago', 'nao pago', 'confirmar pag')) {
    if (!aguardando.length) return { html: `Nenhum pedido aguardando pagamento no momento. 👍`, chips: menuChips }
    return { html: `⏳ <strong>${aguardando.length}</strong> pedido(s) aguardando pagamento:${ul(aguardando.map(o => `${o.id} — <strong>${o.client}</strong> (${fmt(o.total)})`))}Confirme o pagamento na tela de Pedidos para liberar o despacho.`, chips: [{ label: 'Abrir Pedidos', act: 'go:pedidos' }] }
  }

  // Pedidos prontos para despacho
  if (has('despach', 'despacho', 'pronto', 'enviar', 'envio', 'expedir', 'entregar')) {
    if (!prontos.length) return { html: `Nenhum pedido pronto para despacho. Um pedido precisa estar <strong>Pago</strong> para ser despachado.`, chips: [{ label: 'Ver pedidos', act: 'go:pedidos' }] }
    return { html: `🚚 <strong>${prontos.length}</strong> pedido(s) pago(s) prontos para despacho:${ul(prontos.map(o => `${o.id} — <strong>${o.client}</strong> (${fmt(o.total)})`))}`, chips: [{ label: 'Abrir Pedidos', act: 'go:pedidos' }] }
  }

  // Clientes
  if (has('cliente', 'atacado', 'pessoa física', 'pessoa fisica', 'comprador', 'b2b'))
    return { html: `👥 Você tem <strong>${data.clients.length}</strong> clientes: ${atacado.length} de atacado (B2B) e ${pf.length} pessoa(s) física(s).<br>Clientes PF pagam <strong>+15%</strong> sobre o preço de atacado.`, chips: [{ label: 'Abrir Clientes', act: 'go:clientes' }, { label: '➕ Novo cliente', act: 'new:cliente' }] }

  // Preço / PF / margem
  if (has('preço', 'preco', 'valor', '15%', '15 %', 'margem'))
    return { html: `💵 O preço de <strong>atacado</strong> é o valor base que você cadastra. Para clientes <strong>Pessoa Física (PF)</strong> o sistema aplica <strong>+15%</strong> automaticamente.`, chips: [{ label: 'Ver produtos', act: 'go:produtos' }] }

  // Chatbot WhatsApp (página)
  if (has('whatsapp', 'chatbot', 'atendimento', 'conversa'))
    return { html: `💬 A página <strong>Chatbot WhatsApp</strong> mostra o atendimento automático aos seus clientes e simula a conversa. ${data.conversations.length} conversas recentes registradas.`, chips: [{ label: 'Abrir Chatbot', act: 'go:chatbot' }] }

  // Produtos (geral / contagem)
  if (has('produto', 'catálogo', 'catalogo', 'cardápio', 'cardapio'))
    return { html: `📦 Há <strong>${data.products.length}</strong> produtos cadastrados — ${curing.length} em cura, ${outStock.length} esgotado(s) e ${lowStock.length} com estoque baixo.`, chips: [{ label: 'Abrir Produtos', act: 'go:produtos' }, { label: '➕ Novo produto', act: 'new:produto' }, { label: '📦 Estoque crítico', q: 'estoque crítico' }] }

  // Pedidos (geral / status)
  if (has('pedido', 'status', 'venda', 'comanda')) {
    const by = {}
    data.orders.forEach(o => { by[o.status] = (by[o.status] || 0) + 1 })
    const label = { PAGO: 'Pago', AGUARDANDO: 'Aguardando', DESPACHADO: 'Despachado', ENTREGUE: 'Entregue', CANCELADO: 'Cancelado' }
    return { html: `🧾 <strong>${data.orders.length}</strong> pedidos no período:${ul(Object.entries(by).map(([s, n]) => `${label[s] || s}: <strong>${n}</strong>`))}`, chips: [{ label: 'Abrir Pedidos', act: 'go:pedidos' }, { label: '⏳ Aguardando pgto', q: 'pedidos aguardando pagamento' }, { label: '🚚 A despachar', q: 'pedidos para despachar' }] }
  }

  // Navegação direta
  if (has('dashboard', 'painel', 'início', 'inicio', 'visão geral', 'visao geral', 'resumo'))
    return { html: `📊 O <strong>Dashboard</strong> traz a visão geral: receita, pedidos ativos, clientes e alertas de estoque.`, chips: [{ label: 'Abrir Dashboard', act: 'go:dashboard' }] }

  // Fallback
  return { _root: true, html: `Hmm, não entendi muito bem. 🤔 Mas posso ajudar com <strong>estoque</strong>, <strong>pedidos</strong>, <strong>clientes</strong>, <strong>faturamento</strong> e <strong>cadastros</strong>. Escolha uma opção:`, chips: menuChips.concat([{ label: '❓ Ver tudo que faço', q: 'ajuda' }]) }
}

function assistAppend(type, html) {
  const m = document.getElementById('assistMessages')
  if (!m) return
  const d = document.createElement('div')
  d.className = `assist-msg ${type}`
  d.innerHTML = `<div class="assist-bubble">${html}</div>`
  m.appendChild(d)
  m.scrollTop = m.scrollHeight
}

function assistAppendChips(chips) {
  if (!chips || !chips.length) return
  const m = document.getElementById('assistMessages')
  if (!m) return
  const c = document.createElement('div')
  c.className = 'assist-chips'
  chips.forEach(ch => {
    const b = document.createElement('button')
    b.className = 'assist-chip'
    b.textContent = ch.label
    if (ch.act) b.dataset.act = ch.act
    else if (ch.back) b.dataset.back = '1'
    else if (ch.menu) b.dataset.menu = '1'
    else b.dataset.q = ch.q
    c.appendChild(b)
  })
  m.appendChild(c)
  m.scrollTop = m.scrollHeight
}

function assistTyping() {
  const m = document.getElementById('assistMessages')
  if (!m) return
  const d = document.createElement('div')
  d.className = 'assist-msg bot'
  d.id = 'assistTyping'
  d.innerHTML = `<div class="assist-typing"><span></span><span></span><span></span></div>`
  m.appendChild(d)
  m.scrollTop = m.scrollHeight
}

function assistSend(text) {
  const input = document.getElementById('assistInput')
  const val = (text !== undefined ? text : input.value).trim()
  if (!val) return
  assistAppend('user', escapeHtml(val))
  if (text === undefined) input.value = ''
  logConversation(val)
  assistStack.push(val)

  const ans = assistAnswer(val)
  assistTyping()
  setTimeout(() => {
    document.getElementById('assistTyping')?.remove()
    assistAppend('bot', ans.html)
    assistAppendChips(ans.chips)
  }, 500)
}

// Reexibe uma resposta (sem balão do usuário e sem empilhar de novo).
function assistReplay(query) {
  const ans = assistAnswer(query)
  assistTyping()
  setTimeout(() => {
    document.getElementById('assistTyping')?.remove()
    assistAppend('bot', ans.html)
    assistAppendChips(ans.chips)
  }, 300)
}

function assistBack() {
  assistStack.pop() // remove a tela atual
  const prev = assistStack[assistStack.length - 1]
  if (!prev) { assistMenu(); return }
  assistReplay(prev)
}

function assistMenu() {
  assistStack = []
  assistReplay('ajuda')
}

function assistAction(act) {
  toggleAssist(false)
  const [kind, arg] = act.split(':')
  if (kind === 'go') navigate(arg)
  else if (kind === 'new') {
    const map = { produto: 'openModalNovoProduto', pedido: 'openModalNovoPedido', cliente: 'openModalNovoCliente' }
    window[map[arg]]?.()
  }
}

function toggleAssist(force) {
  const panel = document.getElementById('assistPanel')
  const fab = document.getElementById('assistFab')
  if (!panel || !fab) return
  assist.open = force !== undefined ? force : !assist.open
  panel.classList.toggle('open', assist.open)
  fab.classList.toggle('open', assist.open)
  if (assist.open) {
    document.getElementById('assistBadge')?.remove()
    if (!assist.greeted) {
      assist.greeted = true
      const a = assistAnswer('olá')
      assistAppend('bot', a.html)
      assistAppendChips(a.chips)
    }
    setTimeout(() => document.getElementById('assistInput')?.focus(), 120)
  }
}

function initAssistant() {
  if (document.getElementById('assistFab')) return

  const fab = document.createElement('button')
  fab.className = 'assist-fab'
  fab.id = 'assistFab'
  fab.title = 'Assistente Mantovani'
  fab.innerHTML = `
    <span class="icon-chat"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"/></svg></span>
    <span class="icon-close"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></span>
    <span class="assist-fab-badge" id="assistBadge">1</span>`

  const panel = document.createElement('div')
  panel.className = 'assist-panel'
  panel.id = 'assistPanel'
  panel.innerHTML = `
    <div class="assist-header">
      <div class="assist-header-icon">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="10" rx="2"/><circle cx="12" cy="5" r="2"/><path d="M12 7v4"/><line x1="8" y1="16" x2="8" y2="16"/><line x1="16" y1="16" x2="16" y2="16"/></svg>
      </div>
      <div>
        <div class="assist-header-name">Assistente Mantovani</div>
        <div class="assist-header-status"><span class="status-dot"></span> Online · conhece seu sistema</div>
      </div>
      <button class="assist-header-close" id="assistClose" title="Fechar">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
      </button>
    </div>
    <div class="assist-messages" id="assistMessages"></div>
    <div class="assist-input-row">
      <input class="assist-input" id="assistInput" placeholder="Pergunte algo sobre o sistema...">
      <button class="assist-send" id="assistSend" title="Enviar">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
      </button>
    </div>`

  document.body.appendChild(fab)
  document.body.appendChild(panel)

  fab.addEventListener('click', () => toggleAssist())
  document.getElementById('assistClose').addEventListener('click', () => toggleAssist(false))
  document.getElementById('assistSend').addEventListener('click', () => assistSend())
  document.getElementById('assistInput').addEventListener('keydown', e => { if (e.key === 'Enter') assistSend() })
  document.getElementById('assistMessages').addEventListener('click', e => {
    const chip = e.target.closest('.assist-chip')
    if (!chip) return
    if (chip.dataset.back) assistBack()
    else if (chip.dataset.menu) assistMenu()
    else if (chip.dataset.act) assistAction(chip.dataset.act)
    else if (chip.dataset.q) assistSend(chip.dataset.q)
  })

  // Botões da página "Chatbot WhatsApp" (recriada a cada navegação → delegação no document)
  document.addEventListener('click', e => {
    const chip = e.target.closest('#chatMessages .assist-chip')
    if (!chip) return
    if (chip.dataset.back) chatBack()
    else if (chip.dataset.menu) chatMenu()
    else if (chip.dataset.act) assistAction(chip.dataset.act)
    else if (chip.dataset.q) sendChatMessage(chip.dataset.q)
  })
}
