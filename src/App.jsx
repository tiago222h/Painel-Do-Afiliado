
import React, { useState, useEffect } from 'react';
import {
  LayoutDashboard,
  ShoppingBag,
  TrendingUp,
  DollarSign,
  Settings,
  LogOut,
  Menu,
  Store,
  Bell
} from 'lucide-react';
import { supabase } from './supabase.js';

export default function App() {
  const [usuario, setUsuario] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [modo, setModo] = useState('login');
  const [nome, setNome] = useState('');
  const [mensagem, setMensagem] = useState('');
  const [aba, setAba] = useState('Visão geral');

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setUsuario(data.session?.user ?? null);
      setCarregando(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => setUsuario(session?.user ?? null)
    );

    return () => listener.subscription.unsubscribe();
  }, []);

  async function acessar(e) {
    e.preventDefault();
    setMensagem('');
    setCarregando(true);

    try {
      if (modo === 'cadastro') {
        const { error } = await supabase.auth.signUp({
          email,
          password: senha,
          options: { data: { full_name: nome } }
        });
        if (error) throw error;
        setMensagem('Cadastro realizado! Confira seu e-mail para confirmar.');
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password: senha
        });
        if (error) throw error;
      }
    } catch (error) {
      setMensagem(error.message);
    } finally {
      setCarregando(false);
    }
  }

  async function sair() {
    await supabase.auth.signOut();
  }

  if (carregando) {
    return <div style={{padding: 40, textAlign: 'center'}}>Carregando...</div>;
  }

  if (!usuario) {
    return (
      <div style={styles.loginPage}>
        <div style={styles.loginCard}>
          <h1 style={{color: '#0284c7'}}>Painel do Afiliado</h1>
          <h2>{modo === 'login' ? 'Entrar na sua conta' : 'Criar sua conta'}</h2>
          <form onSubmit={acessar}>
            {modo === 'cadastro' && (
              <input style={styles.input} placeholder="Nome completo"
                value={nome} onChange={e => setNome(e.target.value)} required />
            )}
            <input style={styles.input} type="email" placeholder="E-mail"
              value={email} onChange={e => setEmail(e.target.value)} required />
            <input style={styles.input} type="password" placeholder="Senha"
              value={senha} onChange={e => setSenha(e.target.value)}
              minLength={6} required />
            <button style={styles.primaryButton} disabled={carregando}>
              {carregando ? 'Aguarde...' : modo === 'login' ? 'Entrar' : 'Cadastrar'}
            </button>
          </form>
          {mensagem && <p style={{color: '#b45309'}}>{mensagem}</p>}
          <button style={styles.linkButton}
            onClick={() => {
              setModo(modo === 'login' ? 'cadastro' : 'login');
              setMensagem('');
            }}>
            {modo === 'login' ? 'Criar cadastro' : 'Voltar para entrar'}
          </button>
        </div>
      </div>
    );
  }

  const menu = [
    { nome: 'Visão geral', icone: LayoutDashboard },
    { nome: 'Minhas vendas', icone: ShoppingBag },
    { nome: 'Relatórios', icone: TrendingUp },
    { nome: 'Integrações', icone: Store },
    { nome: 'Configurações', icone: Settings }
  ];

  return (
    <div style={styles.app}>
      <aside style={styles.sidebar}>
        <h2 style={{color: '#38bdf8', marginBottom: 35}}>Painel do Afiliado</h2>
        <p style={{color: '#94a3b8', fontSize: 12}}>MENU PRINCIPAL</p>

        {menu.map(item => {
          const Icon = item.icone;
          return (
            <button key={item.nome}
              onClick={() => setAba(item.nome)}
              style={{
                ...styles.menuButton,
                background: aba === item.nome ? '#1e3a5f' : 'transparent'
              }}>
              <Icon size={19} /> {item.nome}
            </button>
          );
        })}

        <button onClick={sair} style={{...styles.menuButton, marginTop: 35}}>
          <LogOut size={19} /> Sair da conta
        </button>
      </aside>

      <main style={styles.main}>
        <header style={styles.header}>
          <div>
            <h1>{aba}</h1>
            <p style={{color: '#64748b'}}>
              Acompanhe suas vendas e comissões em um só lugar.
            </p>
          </div>
          <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
            <Bell color="#64748b" />
            <span style={{fontSize: 13}}>{usuario.email}</span>
          </div>
        </header>

        {aba === 'Visão geral' && (
          <>
            <div style={styles.cards}>
              {[
                ['Vendas hoje', '0', ShoppingBag],
                ['Comissões', 'R$ 0,00', DollarSign],
                ['Total de vendas', '0', TrendingUp],
                ['Plataformas', '0 conectadas', Store]
              ].map(([titulo, valor, Icon]) => (
                <div key={titulo} style={styles.card}>
                  <Icon color="#0284c7" size={27} />
                  <p style={{color: '#64748b'}}>{titulo}</p>
                  <h2>{valor}</h2>
                </div>
              ))}
            </div>

            <section style={styles.section}>
              <h2>Bem-vindo ao seu painel!</h2>
              <p style={{color: '#64748b'}}>
                Aqui você poderá acompanhar suas vendas e comissões.
              </p>
              <p style={{fontSize: 13, color: '#94a3b8'}}>
                Os números atuais são apenas demonstração. Nenhuma venda real
                está sendo contabilizada ainda.
              </p>
            </section>
          </>
        )}

        {aba === 'Minhas vendas' && (
          <section style={styles.section}>
            <h2>Minhas vendas</h2>
            <p style={{color: '#64748b'}}>Nenhuma venda registrada ainda.</p>
          </section>
        )}

        {aba === 'Relatórios' && (
          <section style={styles.section}>
            <h2>Relatórios</h2>
            <p style={{color: '#64748b'}}>Seus relatórios aparecerão aqui quando houver dados.</p>
          </section>
        )}

        {aba === 'Integrações' && (
          <section style={styles.section}>
            <h2>Conectar plataformas</h2>
            <p style={{color: '#64748b'}}>As integrações serão configuradas nas próximas etapas.</p>
            <div style={styles.integration}>Shopee — Em preparação</div>
            <div style={styles.integration}>Mercado Livre — Em preparação</div>
          </section>
        )}

        {aba === 'Configurações' && (
          <section style={styles.section}>
            <h2>Minha conta</h2>
            <p>E-mail: {usuario.email}</p>
            <button onClick={sair} style={styles.primaryButton}>Sair da conta</button>
          </section>
        )}
      </main>
    </div>
  );
}

const styles = {
  app: {
    display: 'flex',
    minHeight: '100vh',
    background: '#f1f5f9',
    fontFamily: 'Arial, sans-serif',
    color: '#1e293b'
  },
  sidebar: {
    width: 240,
    flexShrink: 0,
    background: '#0f172a',
    color: 'white',
    padding: 22
  },
  menuButton: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    width: '100%',
    padding: 13,
    color: 'white',
    border: 0,
    borderRadius: 8,
    cursor: 'pointer',
    textAlign: 'left',
    marginTop: 8,
    fontSize: 14
  },
  main: {
    flex: 1,
    minWidth: 0,
    padding: 35
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 15,
    marginBottom: 30
  },
  cards: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
    gap: 20
  },
  card: {
    background: 'white',
    padding: 24,
    borderRadius: 12,
    boxShadow: '0 2px 8px #00000010'
  },
  section: {
    background: 'white',
    padding: 25,
    borderRadius: 12,
    marginTop: 25
  },
  integration: {
    padding: 15,
    background: '#f1f5f9',
    borderRadius: 8,
    marginTop: 12
  },
  loginPage: {
    minHeight: '100vh',
    background: '#0f172a',
    display: 'grid',
    placeItems: 'center',
    padding: 20,
    fontFamily: 'Arial, sans-serif'
  },
  loginCard: {
    background: 'white',
    padding: 30,
    borderRadius: 15,
    width: '100%',
    maxWidth: 400,
    boxSizing: 'border-box',
    textAlign: 'center'
  },
  input: {
    display: 'block',
    width: '100%',
    boxSizing: 'border-box',
    padding: 13,
    marginTop: 15,
    border: '1px solid #cbd5e1',
    borderRadius: 8,
    fontSize: 15
  },
  primaryButton: {
    width: '100%',
    padding: 13,
    marginTop: 18,
    background: '#0284c7',
    color: 'white',
    border: 0,
    borderRadius: 8,
    cursor: 'pointer',
    fontWeight: 'bold'
  },
  linkButton: {
    marginTop: 20,
    padding: 10,
    color: '#0284c7',
    background: 'white',
    border: 0,
    cursor: 'pointer'
  }
};
