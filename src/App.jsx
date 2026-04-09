import { useState } from 'react'
import './App.css'

const series = [
  { id: 1, titulo: 'The Last of Us',       emoji: '🍄', meta: '2023 · Drama',    badge: 'NOVO', badgeClass: 'novo' },
  { id: 2, titulo: 'House of the Dragon',  emoji: '🐉', meta: '2022 · Fantasia', badge: 'HBO',  badgeClass: ''     },
  { id: 3, titulo: 'Succession',           emoji: '👔', meta: '2018 · Drama',    badge: 'HBO',  badgeClass: ''     },
  { id: 4, titulo: 'Euphoria',             emoji: '✨', meta: '2019 · Drama',    badge: 'HBO',  badgeClass: ''     },
]

const filmes = [
  { id: 5, titulo: 'Duna: Parte 2',  emoji: '🏜️', meta: '2024 · Ficção',  badge: 'NOVO', badgeClass: 'novo' },
  { id: 6, titulo: 'Barbie',         emoji: '👗', meta: '2023 · Comédia', badge: 'MAX',  badgeClass: ''     },
  { id: 7, titulo: 'Oppenheimer',    emoji: '💣', meta: '2023 · Drama',   badge: 'MAX',  badgeClass: ''     },
  { id: 8, titulo: 'Aquaman 2',      emoji: '🌊', meta: '2023 · Ação',    badge: 'DC',   badgeClass: ''     },
]

const documentarios = [
  { id: 9,  titulo: 'Wild Wild Country',  emoji: '🕉️', meta: '2018 · True Crime', badge: '',    badgeClass: '' },
  { id: 10, titulo: 'Making a Murderer',  emoji: '🔍', meta: '2015 · Crime',      badge: '',    badgeClass: '' },
  { id: 11, titulo: 'The Jinx',           emoji: '🎩', meta: '2015 · True Crime', badge: 'HBO', badgeClass: '' },
  { id: 12, titulo: 'Allen v. Farrow',    emoji: '🎬', meta: '2021 · Doc',        badge: 'HBO', badgeClass: '' },
]

const planos = [
  {
    nome: 'Básico',   preco: 'R$ 19,90', periodo: '/mês',
    features: ['Full HD', '1 tela', 'Sem anúncios'],
    destaque: false,
  },
  {
    nome: 'Standard', preco: 'R$ 34,90', periodo: '/mês',
    features: ['Full HD', '2 telas', 'Downloads', 'Sem anúncios'],
    destaque: true,
  },
  {
    nome: 'Premium',  preco: 'R$ 49,90', periodo: '/mês',
    features: ['4K + HDR', '4 telas', 'Downloads ilimitados', 'Áudio espacial'],
    destaque: false,
  },
]

const categorias = [
  { id: 'series',        label: 'Séries',        icon: '📺' },
  { id: 'filmes',        label: 'Filmes',         icon: '🎬' },
  { id: 'documentarios', label: 'Docs',           icon: '🎥' },
  { id: 'planos',        label: 'Planos',         icon: '💎' },
]

function App() {
  // useStates de tipos diferentes
  const [categoria, setCategoria]       = useState('series') // String
  const [minhaLista, setMinhaLista]     = useState([])        // Array de Objetos
  const [listaAberta, setListaAberta]   = useState(false)     // Boolean
  const [assistidos, setAssistidos]     = useState(0)         // Number

  function adicionarLista(item) {
    if (minhaLista.find(i => i.id === item.id)) return
    setMinhaLista(prev => [...prev, item])
  }

  function removerLista(id) {
    setMinhaLista(prev => prev.filter(i => i.id !== id))
  }

  function assistir() {
    setAssistidos(n => n + 1)
  }

  return (
    <div className="app">

      {/* Cabeçalho */}
      <div className="header">
        <div className="brand">HBO<span>MAX</span></div>
        <div className="perfil">U</div>
      </div>

      {/* Navegação */}
      <div className="nav">
        {categorias.map(cat => (
          <button
            key={cat.id}
            className={`nav-btn ${categoria === cat.id ? 'ativo' : ''}`}
            onClick={() => setCategoria(cat.id)}
          >
            {cat.icon} {cat.label}
          </button>
        ))}
      </div>

      {/* Conteúdo */}
      <div className="content">

        {/* Séries */}
        {categoria === 'series' && (
          <>
            <h2 className="section-title">📺 Séries</h2>
            <div className="grid">
              {series.map(p => (
                <CardConteudo key={p.id} item={p} onAssistir={assistir} onAdicionar={adicionarLista} salvo={!!minhaLista.find(i=>i.id===p.id)} />
              ))}
            </div>
          </>
        )}

        {/* Filmes */}
        {categoria === 'filmes' && (
          <>
            <h2 className="section-title">🎬 Filmes</h2>
            <div className="grid">
              {filmes.map(p => (
                <CardConteudo key={p.id} item={p} onAssistir={assistir} onAdicionar={adicionarLista} salvo={!!minhaLista.find(i=>i.id===p.id)} />
              ))}
            </div>
          </>
        )}

        {/* Documentários */}
        {categoria === 'documentarios' && (
          <>
            <h2 className="section-title">🎥 Documentários</h2>
            {documentarios.map(p => (
              <div key={p.id} className={`lista-btn ${minhaLista.find(i=>i.id===p.id) ? 'adicionado' : ''}`}>
                <div className="lista-info">
                  <span className="lista-emoji">{p.emoji}</span>
                  <div>
                    <div className="lista-titulo">{p.titulo}</div>
                    <div className="lista-meta">{p.meta}</div>
                  </div>
                </div>
                <button
                  className={`lista-add ${minhaLista.find(i=>i.id===p.id) ? 'adicionado' : ''}`}
                  onClick={() => adicionarLista(p)}
                >
                  {minhaLista.find(i => i.id === p.id) ? '✓ Salvo' : '+ Lista'}
                </button>
              </div>
            ))}
          </>
        )}

        {/* Planos */}
        {categoria === 'planos' && (
          <>
            <h2 className="section-title">💎 Planos</h2>
            <div className="planos-grid">
              {planos.map(p => (
                <div key={p.nome} className={`plano ${p.destaque ? 'destaque' : ''}`}>
                  {p.destaque && <div className="plano-badge">Mais popular</div>}
                  <div className="plano-nome">{p.nome}</div>
                  <div className="plano-preco">{p.preco}<span>{p.periodo}</span></div>
                  <ul className="plano-features">
                    {p.features.map(f => <li key={f}>{f}</li>)}
                  </ul>
                  <button className="assinar-btn">Assinar {p.nome}</button>
                </div>
              ))}
            </div>
          </>
        )}

        {/* Minha Lista */}
        {categoria !== 'planos' && (
          <div className="minha-lista">
            <div className="minha-lista-header" onClick={() => setListaAberta(a => !a)}>
              <span>📌 Minha Lista ({minhaLista.length})</span>
              <span>{listaAberta ? '▲' : '▼'}</span>
            </div>
            {listaAberta && (
              minhaLista.length === 0
                ? <p className="vazio">Nenhum título salvo ainda</p>
                : minhaLista.map(i => (
                  <div key={i.id} className="minha-lista-item">
                    <span>{i.emoji} {i.titulo}</span>
                    <button className="rem-btn" onClick={() => removerLista(i.id)}>×</button>
                  </div>
                ))
            )}
          </div>
        )}

        {/* Contador de assistidos */}
        {assistidos > 0 && (
          <p className="contador">▶ {assistidos} título{assistidos > 1 ? 's' : ''} assistido{assistidos > 1 ? 's' : ''} nesta sessão</p>
        )}

      </div>
    </div>
  )
}

function CardConteudo({ item, onAssistir, onAdicionar, salvo }) {
  return (
    <div className="card">
      <div className="card-thumb">
        {item.badge && <div className={`card-badge ${item.badgeClass}`}>{item.badge}</div>}
        {item.emoji}
      </div>
      <div className="card-info">
        <div className="card-titulo">{item.titulo}</div>
        <div className="card-meta">{item.meta}</div>
        <div className="card-acoes">
          <button className="play-btn" onClick={onAssistir}>▶ Assistir</button>
          <button
            className={`save-btn ${salvo ? 'salvo' : ''}`}
            onClick={() => onAdicionar(item)}
          >
            {salvo ? '✓' : '+'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default App