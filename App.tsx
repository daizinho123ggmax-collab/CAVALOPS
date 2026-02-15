import React, { useMemo, useState } from 'react';

type Category = 'Atendimento' | 'Produto' | 'Ambiente';

type Post = {
  id: number;
  title: string;
  report: string;
  category: Category;
  score: number;
  city: string;
  createdAt: string;
};

const seedPosts: Post[] = [
  {
    id: 1,
    title: 'Fila muito lenta no atendimento',
    report: 'Demorou quase 1h para resolver algo simples. A equipe foi educada, mas faltava organização.',
    category: 'Atendimento',
    score: 3,
    city: 'São Paulo',
    createdAt: 'Hoje, 09:12'
  },
  {
    id: 2,
    title: 'Produto bom, entrega ruim',
    report: 'A qualidade foi ótima, porém o prazo não foi cumprido e faltou comunicação durante o atraso.',
    category: 'Produto',
    score: 6,
    city: 'Recife',
    createdAt: 'Ontem, 18:40'
  },
  {
    id: 3,
    title: 'Ambiente agradável e limpo',
    report: 'O espaço era confortável e organizado. Boa experiência para trabalhar durante a tarde.',
    category: 'Ambiente',
    score: 8,
    city: 'Curitiba',
    createdAt: 'Ontem, 11:04'
  }
];

const cardStyle: React.CSSProperties = {
  background: '#121826',
  border: '1px solid #25304a',
  borderRadius: 16,
  padding: 18
};

const App: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>(seedPosts);
  const [categoryFilter, setCategoryFilter] = useState<'Todos' | Category>('Todos');
  const [title, setTitle] = useState('');
  const [report, setReport] = useState('');
  const [city, setCity] = useState('');
  const [category, setCategory] = useState<Category>('Atendimento');
  const [score, setScore] = useState(5);

  const filteredPosts = useMemo(() => {
    if (categoryFilter === 'Todos') return posts;
    return posts.filter(post => post.category === categoryFilter);
  }, [posts, categoryFilter]);

  const ranking = useMemo(() => {
    const groups = new Map<Category, number[]>();
    posts.forEach(post => {
      const current = groups.get(post.category) ?? [];
      groups.set(post.category, [...current, post.score]);
    });
    return (['Atendimento', 'Produto', 'Ambiente'] as Category[])
      .map(item => {
        const values = groups.get(item) ?? [];
        const avg = values.length ? values.reduce((a, b) => a + b, 0) / values.length : 0;
        return { item, avg };
      })
      .sort((a, b) => b.avg - a.avg);
  }, [posts]);

  const submitPost = (event: React.FormEvent) => {
    event.preventDefault();
    if (!title.trim() || !report.trim() || !city.trim()) return;

    const blocked = /(nome|cpf|telefone|instagram|@|rua|avenida)\s*[:=]?/i;
    if (blocked.test(report) || blocked.test(title)) {
      alert('Evite dados pessoais. Fale apenas da experiência.');
      return;
    }

    setPosts(prev => [
      {
        id: Date.now(),
        title,
        report,
        city,
        category,
        score,
        createdAt: 'Agora'
      },
      ...prev
    ]);

    setTitle('');
    setReport('');
    setCity('');
    setScore(5);
    setCategory('Atendimento');
  };

  return (
    <main
      style={{
        minHeight: '100vh',
        fontFamily: 'Inter, system-ui, Arial, sans-serif',
        color: '#f4f7ff',
        background: 'linear-gradient(180deg, #060910 0%, #0d1322 100%)',
        padding: '28px 20px 60px'
      }}
    >
      <div style={{ maxWidth: 1080, margin: '0 auto' }}>
        <header style={{ marginBottom: 24 }}>
          <span style={{ color: '#74d4ff', fontWeight: 700 }}>OPINEAQUI</span>
          <h1 style={{ margin: '8px 0 10px', fontSize: 38 }}>Crítica inteligente, sem perseguição.</h1>
          <p style={{ color: '#a9b4cc', maxWidth: 720 }}>
            Compartilhe relatos anônimos sobre atendimento, produtos e ambientes. Não cite nomes de pessoas nem dados
            privados.
          </p>
        </header>

        <section style={{ ...cardStyle, marginBottom: 20 }}>
          <h2 style={{ marginTop: 0 }}>Regras rápidas</h2>
          <ul style={{ margin: 0, paddingLeft: 18, color: '#bfd0f5', lineHeight: 1.5 }}>
            <li>✅ Relate o que você viveu, sem expor pessoas físicas.</li>
            <li>✅ Foque em fatos e experiência.</li>
            <li>❌ Proibido incluir nome completo, telefone, endereço ou acusações sem prova.</li>
          </ul>
        </section>

        <section style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 20, alignItems: 'start' }}>
          <div style={{ display: 'grid', gap: 20 }}>
            <form onSubmit={submitPost} style={cardStyle}>
              <h2 style={{ marginTop: 0 }}>Novo desabafo anônimo</h2>
              <div style={{ display: 'grid', gap: 10 }}>
                <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Título da experiência" style={inputStyle} />
                <textarea
                  value={report}
                  onChange={e => setReport(e.target.value)}
                  placeholder="Descreva o que aconteceu (sem dados pessoais)."
                  rows={5}
                  style={inputStyle}
                />
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
                  <select value={category} onChange={e => setCategory(e.target.value as Category)} style={inputStyle}>
                    <option>Atendimento</option>
                    <option>Produto</option>
                    <option>Ambiente</option>
                  </select>
                  <input value={city} onChange={e => setCity(e.target.value)} placeholder="Cidade" style={inputStyle} />
                  <input
                    type="number"
                    min={0}
                    max={10}
                    value={score}
                    onChange={e => setScore(Number(e.target.value))}
                    style={inputStyle}
                  />
                </div>
                <button type="submit" style={buttonStyle}>Publicar relato</button>
              </div>
            </form>

            <div style={cardStyle}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
                <h2 style={{ margin: 0 }}>Feed de opiniões</h2>
                <select value={categoryFilter} onChange={e => setCategoryFilter(e.target.value as 'Todos' | Category)} style={inputStyle}>
                  <option>Todos</option>
                  <option>Atendimento</option>
                  <option>Produto</option>
                  <option>Ambiente</option>
                </select>
              </div>
              <div style={{ display: 'grid', gap: 12, marginTop: 14 }}>
                {filteredPosts.map(post => (
                  <article key={post.id} style={{ border: '1px solid #263451', borderRadius: 12, padding: 12, background: '#0f1628' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                      <strong>{post.title}</strong>
                      <span style={{ color: '#7fd7ff' }}>Nota {post.score}/10</span>
                    </div>
                    <p style={{ color: '#c7d3ef', marginBottom: 8 }}>{post.report}</p>
                    <small style={{ color: '#91a2c7' }}>{post.category} • {post.city} • {post.createdAt}</small>
                  </article>
                ))}
              </div>
            </div>
          </div>

          <aside style={{ display: 'grid', gap: 20 }}>
            <div style={cardStyle}>
              <h3 style={{ marginTop: 0 }}>Ranking por categoria</h3>
              <ol style={{ margin: 0, paddingLeft: 18, color: '#ced9f5' }}>
                {ranking.map((item, index) => (
                  <li key={item.item} style={{ marginBottom: 8 }}>
                    #{index + 1} {item.item} — média {item.avg.toFixed(1)}
                  </li>
                ))}
              </ol>
            </div>

            <div style={cardStyle}>
              <h3 style={{ marginTop: 0 }}>Moderação</h3>
              <p style={{ color: '#bac9e7', marginTop: 0 }}>
                Todo post pode ser denunciado e removido por violar os termos. Mantenha foco em comportamento e experiência.
              </p>
              <button style={{ ...buttonStyle, width: '100%' }}>Abrir painel de denúncias</button>
            </div>
          </aside>
        </section>
      </div>
    </main>
  );
};

const inputStyle: React.CSSProperties = {
  width: '100%',
  border: '1px solid #2c3d62',
  borderRadius: 10,
  background: '#0c1322',
  color: '#edf2ff',
  padding: '10px 12px'
};

const buttonStyle: React.CSSProperties = {
  border: 0,
  borderRadius: 10,
  padding: '10px 14px',
  fontWeight: 700,
  color: '#071018',
  background: 'linear-gradient(90deg, #61d9ff 0%, #7bf6c8 100%)',
  cursor: 'pointer'
};

export default App;
