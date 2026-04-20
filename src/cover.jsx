const Cover = () => {
  const c = window.CONTENT.cover;
  return (
    <section className="cover wrap" style={{position:'relative'}}>
      <div className="cover-mark fade-up">{c.kicker.zh}</div>
      <h1 className="fade-up d1">
        {c.title.zh[0]}
        <em>{c.title.zh[1]}</em>
      </h1>
      <div className="cover-sub fade-up d2">
        A gentle guide for anyone making a medical decision on behalf of someone they love.
      </div>
      <p className="fade-up d3" style={{maxWidth:'50ch', marginTop:28, color:'var(--ink-2)', fontSize:16}}>
        {c.sub.zh}
      </p>
      <div className="cover-meta fade-up d4">
        {c.meta.map((m, i) => (
          <span key={i}>
            {i===0 && <window.Icon.Bookmark size={14}/>}
            {i===1 && <window.Icon.Pause size={14}/>}
            {i===2 && <window.Icon.Leaf size={14}/>}
            {m.zh} <span className="en">· {m.en}</span>
          </span>
        ))}
      </div>
      <div style={{marginTop:56, display:'flex', gap:10, flexWrap:'wrap'}} className="fade-up d4 no-print">
        <button className="btn primary" onClick={() => document.getElementById('p1')?.scrollIntoView({behavior:'smooth', block:'start'})}>
          开始阅读 <span className="en" style={{marginLeft:6, color:'rgba(255,255,255,0.8)'}}>Begin</span>
        </button>
        <button className="btn" onClick={() => document.getElementById('summary')?.scrollIntoView({behavior:'smooth', block:'start'})}>
          直接查看小结 · Jump to summary
        </button>
      </div>
    </section>
  );
};

window.Cover = Cover;
