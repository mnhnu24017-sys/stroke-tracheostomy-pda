const Part3 = ({state, setState}) => {
  const d = window.CONTENT.p3;
  const {SectHeader, PartOpener, Note, Icon} = window;
  const vals = state.values || {good: [], risk: [], priority: null};
  const toggle = (kind, label) => {
    setState(s => {
      const cur = s.values || {good: [], risk: [], priority: null};
      const arr = cur[kind] || [];
      const next = arr.includes(label) ? arr.filter(x => x !== label) : [...arr, label];
      return {...s, values: {...cur, [kind]: next}};
    });
  };
  const setPriority = (id) => setState(s => ({...s, values: {...(s.values||{good:[],risk:[]}), priority: id}}));
  const fam = state.family || {};
  const setFam = (id, v) => setState(s => ({...s, family: {...(s.family||{}), [id]: v}}));

  const [skipMemory, setSkipMemory] = React.useState(false);

  return (
    <section id="p3" className="sect wrap">
      <PartOpener num={3} titleZh="明确什么是重要的" titleEn="What matters most" intro={d.intro.zh}/>

      {/* 3.1 */}
      <SectHeader num={d.s31.num} titleZh={d.s31.title.zh} titleEn={d.s31.title.en}/>
      <p className="small" style={{maxWidth:'58ch'}}>{d.s31.intro.zh}</p>
      <div style={{display:'flex', gap:8, margin:'6px 0 18px'}}>
        <button className="btn" onClick={() => setSkipMemory(v => !v)}
          style={{fontSize:13, padding:'6px 14px'}}>
          {skipMemory ? '展开提示 · Show prompts' : '我想跳过这一部分 · Skip these prompts'}
        </button>
      </div>
      {!skipMemory && (
        <div className="fade-up" style={{display:'grid', gap:14}}>
          {d.s31.groups.map((g, gi) => (
            <div key={gi} className="card" style={{padding:'20px 22px'}}>
              <div style={{fontFamily:'"Playfair Display", serif', fontStyle:'italic', color:'var(--accent-deep)', fontSize:13, letterSpacing:'.06em', textTransform:'uppercase', marginBottom:8}}>
                {g.title.en}
              </div>
              <h4>{g.title.zh}</h4>
              <ul style={{listStyle:'none', padding:0, margin:'12px 0 0'}}>
                {g.qs.map((q, qi) => (
                  <li key={qi} style={{padding:'10px 0', borderBottom: qi < g.qs.length-1 ? '1px dashed var(--line)' : 'none',
                                       fontSize:15, color:'var(--ink-2)', fontStyle:'italic', fontFamily:'var(--serif)'}}>
                    · {q.zh}
                    <div className="en" style={{fontSize:12, marginTop:2, fontStyle:'italic'}}>{q.en}</div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      {/* 3.2 */}
      <div className="mt-32">
        <SectHeader num={d.s32.num} titleZh={d.s32.title.zh} titleEn={d.s32.title.en}/>
        <p className="small" style={{maxWidth:'56ch'}}>{d.s32.intro.zh}</p>

        <div style={{display:'grid', gap:18, gridTemplateColumns:'repeat(auto-fit, minmax(280px, 1fr))'}} className="mt-24">
          <div className="card" style={{borderLeft:'3px solid var(--sage)'}}>
            <div style={{fontFamily:'"Playfair Display", serif', fontStyle:'italic', color:'var(--sage-deep)', fontSize:13, marginBottom:4, textTransform:'uppercase', letterSpacing:'.06em'}}>
              {d.s32.good.heading.en}
            </div>
            <h4>{d.s32.good.heading.zh}</h4>
            <div className="values-grid mt-12">
              {d.s32.good.items.map((it, i) => (
                <div key={i} className="val-row" data-kind="good"
                     data-selected={vals.good.includes(it.zh)}
                     onClick={() => toggle('good', it.zh)}>
                  <span className="val-check"/>
                  <span>
                    <div>{it.zh}</div>
                    <div className="en" style={{fontSize:11}}>{it.en}</div>
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="card" style={{borderLeft:'3px solid var(--blush)'}}>
            <div style={{fontFamily:'"Playfair Display", serif', fontStyle:'italic', color:'var(--blush-deep)', fontSize:13, marginBottom:4, textTransform:'uppercase', letterSpacing:'.06em'}}>
              {d.s32.risk.heading.en}
            </div>
            <h4>{d.s32.risk.heading.zh}</h4>
            <div className="values-grid mt-12">
              {d.s32.risk.items.map((it, i) => (
                <div key={i} className="val-row" data-kind="risk"
                     data-selected={vals.risk.includes(it.zh)}
                     onClick={() => toggle('risk', it.zh)}>
                  <span className="val-check"/>
                  <span>
                    <div>{it.zh}</div>
                    <div className="en" style={{fontSize:11}}>{it.en}</div>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="card muted mt-24">
          <div style={{fontFamily:'"Playfair Display", serif', fontStyle:'italic', color:'var(--ink-3)', fontSize:12, textTransform:'uppercase', letterSpacing:'.08em', marginBottom:4}}>
            Priority
          </div>
          <h4>{d.s32.priority.heading.zh}</h4>
          <div className="en" style={{fontSize:12, marginBottom:12}}>{d.s32.priority.heading.en}</div>
          <div style={{display:'grid', gap:8}}>
            {d.s32.priority.opts.map(o => (
              <div key={o.id} className="val-row" data-kind="good"
                   data-selected={vals.priority === o.id}
                   onClick={() => setPriority(vals.priority === o.id ? null : o.id)}>
                <span className="val-check"/>
                <span>
                  <div>{o.zh}</div>
                  <div className="en" style={{fontSize:11}}>{o.en}</div>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 3.3 */}
      <div className="mt-32">
        <SectHeader num={d.s33.num} titleZh={d.s33.title.zh} titleEn={d.s33.title.en}/>
        <p className="small" style={{maxWidth:'60ch'}}>{d.s33.intro.zh}</p>
        <div className="card mt-24">
          {d.s33.rows.map(r => (
            <div key={r.id} className="radio-row">
              <div className="q">
                {r.q.zh}
                <div className="en" style={{fontSize:12, marginTop:2}}>{r.q.en}</div>
              </div>
              <div className="radio-grp">
                {r.opts.map(o => (
                  <button key={o.v} className="q-opt"
                          data-selected={fam[r.id] === o.v}
                          onClick={() => setFam(r.id, fam[r.id] === o.v ? undefined : o.v)}>
                    {o.zh}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
        <Note label="温馨提示 · A gentle reminder">
          {d.s33.note.zh}
          <div className="en" style={{fontSize:12, marginTop:6}}>{d.s33.note.en}</div>
        </Note>
      </div>
    </section>
  );
};

window.Part3 = Part3;
