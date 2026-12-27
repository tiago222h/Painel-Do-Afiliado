import React from 'react';
import {
  LayoutDashboard,
  ShoppingBag,
  TrendingUp,
  DollarSign,
  Users,
  Settings,
  Bell
} from 'lucide-react';

export default function App() {
  return (
    <div style={{
      display: 'flex',
      minHeight: '100vh',
      background: '#f1f5f9',
      fontFamily: 'Arial, sans-serif',
      color: '#1e293b'
    }}>
      <aside style={{
        width: '240px',
        background: '#0f172a',
        color: 'white',
        padding: '25px 20px'
      }}>
        <h2 style={{color: '#38bdf8'}}>Painel do Afiliado</h2>
        <p style={{color: '#94a3b8'}}>MENU PRINCIPAL</p>

        <p><LayoutDashboard size={18} /> Visão geral</p>
        <p><ShoppingBag size={18} /> Minhas vendas</p>
        <p><TrendingUp size={18} /> Relatórios</p>
        <p><Users size={18} /> Integrações</p>
        <p><Settings size={18} /> Configurações</p>
      </aside>

      <main style={{flex: 1, padding: '35px'}}>
        <h1>Visão geral</h1>
        <p style={{color: '#64748b'}}>
          Acompanhe suas vendas e comissões em um só lugar.
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '20px',
          marginTop: '30px'
        }}>
          {[
            ['Vendas hoje', '0', ShoppingBag],
            ['Comissões', 'R$ 0,00', DollarSign],
            ['Total de vendas', '0', TrendingUp],
            ['Plataformas', '0 conectadas', Users]
          ].map(([title, value, Icon]) => (
            <div key={title} style={{
              background: 'white',
              padding: '25px',
              borderRadius: '12px',
              boxShadow: '0 2px 8px #00000010'
            }}>
              <Icon color="#0284c7" size={25} />
              <p style={{color: '#64748b'}}>{title}</p>
              <h2>{value}</h2>
            </div>
          ))}
        </div>

        <div style={{
          background: 'white',
          padding: '25px',
          borderRadius: '12px',
          marginTop: '30px'
        }}>
          <h2>Bem-vindo ao seu painel!</h2>
          <p style={{color: '#64748b'}}>
            Quando suas plataformas estiverem conectadas,
            suas vendas e comissões aparecerão aqui.
          </p>
          <p style={{color: '#94a3b8', fontSize: '13px'}}>
            Os valores exibidos são apenas demonstração.
          </p>
        </div>
      </main>
    </div>
  );
}
