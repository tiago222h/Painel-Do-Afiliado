
import React, { useState, useEffect } from 'react';
import { supabase } from './supabase.js';

export default function App() {
  const [modo, setModo] = useState('login');
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [mensagem, setMensagem] = useState('');
  const [carregando, setCarregando] = useState(false);
  const [usuario, setUsuario] = useState(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setUsuario(data.session?.user ?? null);
    });

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUsuario(session?.user ?? null);
      }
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
          options: {
            data: { full_name: nome }
          }
        });

        if (error) throw error;

        setMensagem(
          'Cadastro realizado! Confira seu e-mail para confirmar a conta.'
        );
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

  if (usuario) {
    return (
      <div style={{
        minHeight: '100vh',
        background: '#f1f5f9',
        display: 'grid',
        placeItems: 'center',
        fontFamily: 'Arial'
      }}>
        <div style={{
          background: 'white',
          padding: 35,
          borderRadius: 15,
          textAlign: 'center',
          maxWidth: 400,
          width: '85%'
        }}>
          <h1>Painel do Afiliado</h1>
          <p>Bem-vindo!</p>
          <p>{usuario.email}</p>
          <button onClick={sair} style={{
            padding: 12,
            background: '#0f172a',
            color: 'white',
            border: 0,
            borderRadius: 8,
            cursor: 'pointer'
          }}>
            Sair da conta
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: '#0f172a',
      display: 'grid',
      placeItems: 'center',
      padding: 20,
      fontFamily: 'Arial, sans-serif'
    }}>
      <div style={{
        background: 'white',
        padding: 35,
        borderRadius: 16,
        width: '100%',
        maxWidth: 400,
        boxSizing: 'border-box'
      }}>
        <h1 style={{ textAlign: 'center', color: '#0284c7' }}>
          Painel do Afiliado
        </h1>

        <h2 style={{ textAlign: 'center' }}>
          {modo === 'login' ? 'Entrar na sua conta' : 'Criar sua conta'}
        </h2>

        <form onSubmit={acessar}>
          {modo === 'cadastro' && (
            <input
              placeholder="Seu nome completo"
              value={nome}
              onChange={e => setNome(e.target.value)}
              required
              style={estilo}
            />
          )}

          <input
            type="email"
            placeholder="Seu e-mail"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
            style={estilo}
          />

          <input
            type="password"
            placeholder="Sua senha (mínimo 6 caracteres)"
            value={senha}
            onChange={e => setSenha(e.target.value)}
            minLength={6}
            required
            style={estilo}
          />

          <button
            type="submit"
            disabled={carregando}
            style={{
              ...estilo,
              background: '#0284c7',
              color: 'white',
              border: 0,
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
          >
            {carregando ? 'Aguarde...' :
              modo === 'login' ? 'Entrar' : 'Cadastrar'}
          </button>
        </form>

        {mensagem && (
          <p style={{ color: '#b45309', textAlign: 'center' }}>
            {mensagem}
          </p>
        )}

        <p style={{ textAlign: 'center', marginTop: 25 }}>
          {modo === 'login' ? 'Ainda não tem conta?' : 'Já tem uma conta?'}
        </p>

        <button
          onClick={() => {
            setModo(modo === 'login' ? 'cadastro' : 'login');
            setMensagem('');
          }}
          style={{
            width: '100%',
            padding: 12,
            background: 'white',
            color: '#0284c7',
            border: '1px solid #0284c7',
            borderRadius: 8,
            cursor: 'pointer'
          }}
        >
          {modo === 'login' ? 'Criar cadastro' : 'Voltar para entrar'}
        </button>
      </div>
    </div>
  );
}

const estilo = {
  display: 'block',
  width: '100%',
  boxSizing: 'border-box',
  padding: 13,
  marginTop: 15,
  border: '1px solid #cbd5e1',
  borderRadius: 8,
  fontSize: 15
};
