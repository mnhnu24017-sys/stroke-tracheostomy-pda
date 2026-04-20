const Part5 = ({state, setState}) => {
  const d = window.CONTENT.p5;
  const {Icon, SectHeader, PartOpener, Note} = window;
  const ready = state.ready || {};
  const setReady = (id, v) => setState(s => ({...s, ready: {...(s.ready||{}), [id]: v}}));
  const checkState = state.checklist || {}; // keyed by `${gi}-${qi}` -> 'check' | 'star' | null
  const toggle = (key) => {
    setState(s => {
      const c = {...(s.checklist||{})};
      const cur = c[key];
      c[key] = cur === 'check' ? 'star' : cur === 'star' ? null : 'check';
      return {...s, checklist: c};
    });
  };
  const toggleShare = (i) => {
    setState(s => {
      const cur = s.shares || [];
      const has = cur.includes(i);
      return {...s, shares: has ? cur.filter(x => x !== i) : [...cur, i]};
    });
  };

  const doneCount = d.s51.rows.filter(r => ready[r.id] === 'yes').length;
  const total = d.s51.rows.length;

  return (
    <section id="p5" className="sect wrap">
      <PartOpener num={5} titleZh="准备做出决定" titleEn="Ready to decide" intro={d.intro.zh}/>

      {/* 5.1 */}
      <SectHeader num={d.s51.num} titleZh={d.s51.title.zh} titleEn={d.s51.title.en}/>
      <div className="card fade-up">
        <div className="ready-progress">
          {Array.from({length: total}).map((_, i) => (
            <span key={i} className={`ready-dot ${i < doneCount ? 'done' : ''}`}/>
          ))}
          <span className="small" style={{marginLeft:10, fontFamily:'var(--serif)', color:'var(--ink-3)', whiteSpace:'nowrap'}}>
            {doneCount} / {total}
          </span>
        </div>
        {d.s51.rows.map(r => (
          <div key={r.id} className="q-row">
            <div>
              <div className="q-text">{r.zh}</div>
              <div className="en" style={{fontSize:12, marginTop:2}}>{r.en}</div>
            </div>
            <div className="q-opts">
              {[{v:'yes', zh:'是', en:'Yes'}, {v:'wait', zh:'还需要时间', en:'Not yet'}].map(o => (
                <button key={o.v} className="q-opt"
                        data-selected={ready[r.id] === o.v}
                        onClick={() => setReady(r.id, ready[r.id] === o.v ? undefined : o.v)}>
                  {o.zh}<span className="en" style={{marginLeft:4}}>{o.en}</span>
                </button>
              ))}
            </div>
          </div>
        ))}
        {doneCount === total && (
          <div className="feedback" style={{marginTop:16}}>
            <span style={{color:'var(--sage-deep)', marginTop:2}}><Icon.Check size={16}/></span>
            <span>您已准备好与医疗团队沟通。可以直接查看下方「小结」并打印带给医生。<span className="en" style={{display:'block', fontSize:12, marginTop:4}}>You are ready. Scroll to the summary below to print.</span></span>
          </div>
        )}
      </div>

      {/* 5.2 checklist */}
      <div className="mt-32">
        <SectHeader num={d.s52.num} titleZh={d.s52.title.zh} titleEn={d.s52.title.en}/>
        <p className="small" style={{maxWidth:'60ch'}}>
          {d.s52.intro.zh}
          <span className="en" style={{marginLeft:4}}>{d.s52.intro.en}</span>
        </p>
        <div className="checklist">
          {d.s52.groups.map((g, gi) => (
            <div key={gi}>
              <h4>{g.title.zh} <span className="en" style={{fontSize:12, marginLeft:8, fontStyle:'italic', textTransform:'none', letterSpacing:'normal'}}>{g.title.en}</span></h4>
              {g.qs.map((q, qi) => {
                const key = `${gi}-${qi}`;
                const st = checkState[key];
                return (
                  <div key={qi} className="check-row" data-state={st || 'none'}>
                    <div className="check-state">
                      <button className="check-btn" data-kind="check" data-on={st === 'check'}
                              onClick={() => {
                                setState(s => {
                                  const c = {...(s.checklist||{})};
                                  c[key] = c[key] === 'check' ? null : 'check';
                                  return {...s, checklist: c};
                                });
                              }} title="已了解 · answered">✓</button>
                      <button className="check-btn" data-kind="star" data-on={st === 'star'}
                              onClick={() => {
                                setState(s => {
                                  const c = {...(s.checklist||{})};
                                  c[key] = c[key] === 'star' ? null : 'star';
                                  return {...s, checklist: c};
                                });
                              }} title="要问医生 · ask the doctor">?</button>
                    </div>
                    <span>{q}</span>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* 5.3 */}
      <div className="mt-32">
        <SectHeader num={d.s53.num} titleZh={d.s53.title.zh} titleEn={d.s53.title.en}/>
        <div className="card">
          <div style={{display:'grid', gap:8}}>
            {d.s53.items.map((it, i) => (
              <div key={i} className="val-row" data-kind="good"
                   data-selected={(state.shares||[]).includes(i)}
                   onClick={() => toggleShare(i)}>
                <span className="val-check"/>
                <span>{it}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 5.4 */}
      <div className="mt-32">
        <SectHeader num={d.s54.num} titleZh={d.s54.title.zh} titleEn={d.s54.title.en}/>
        <div style={{display:'grid', gap:14, gridTemplateColumns:'repeat(auto-fit, minmax(280px, 1fr))'}}>
          <div className="card" style={{borderLeft:'3px solid var(--sage)'}}>
            <h4>{d.s54.proceed.heading.zh}</h4>
            <div className="en" style={{fontSize:12, marginBottom:10}}>{d.s54.proceed.heading.en}</div>
            <ul style={{margin:0, paddingLeft:18, color:'var(--ink-2)', fontSize:14}}>
              {d.s54.proceed.items.map((it, i) => <li key={i} style={{margin:'6px 0'}}>{it}</li>)}
            </ul>
          </div>
          <div className="card" style={{borderLeft:'3px solid var(--blue)'}}>
            <h4>{d.s54.decline.heading.zh}</h4>
            <div className="en" style={{fontSize:12, marginBottom:10}}>{d.s54.decline.heading.en}</div>
            <ul style={{margin:0, paddingLeft:18, color:'var(--ink-2)', fontSize:14}}>
              {d.s54.decline.items.map((it, i) => <li key={i} style={{margin:'6px 0'}}>{it}</li>)}
            </ul>
          </div>
        </div>
        <Note label="重要提醒 · Important">
          {d.s54.remind.zh}
          <div className="en" style={{fontSize:12, marginTop:6}}>{d.s54.remind.en}</div>
        </Note>
      </div>
    </section>
  );
};

window.Part5 = Part5;
