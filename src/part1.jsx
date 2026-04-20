const Part1 = ({state, setState}) => {
  const d = window.CONTENT.p1;
  const {Icon, SectHeader, PartOpener, Note, IlluTrachVsTube} = window;
  const ans = state.selfCheck || {};
  const set = (id, v) => setState(s => ({...s, selfCheck: {...(s.selfCheck||{}), [id]: v}}));

  // Feedback based on answers
  const firstThree = ['know','risks','wish'].map(k => ans[k]);
  const anyLow = firstThree.some(v => v !== undefined && v <= 1);
  const allClear = firstThree.every(v => v !== undefined && v >= 2);

  return (
    <section id="p1" className="sect wrap">
      <PartOpener num={1} titleZh={d.s11 ? "认识您的处境" : ""} titleEn="Where you are" intro={d.intro.zh} />

      {/* 1.1 */}
      <SectHeader num={d.s11.num} titleZh={d.s11.title.zh} titleEn={d.s11.title.en} />
      <div className="card fade-up">
        {d.s11.body.map((t, i) => <p key={i} style={{marginBottom: i === d.s11.body.length-1 ? 4 : 14}}>{t}</p>)}
        <div style={{color:'var(--ink-2)', margin:'20px 0 6px'}}>
          <IlluTrachVsTube/>
          <div className="illu-cap">两种辅助呼吸方式 · Two ways to support breathing</div>
        </div>
        <div className="soft-quote" style={{marginBottom:0}}>
          {d.s11.pull.zh}
          <div className="en" style={{fontSize:14, marginTop:8, fontStyle:'italic'}}>{d.s11.pull.en}</div>
        </div>
      </div>

      {/* 1.2 */}
      <div className="mt-32">
        <SectHeader num={d.s12.num} titleZh={d.s12.title.zh} titleEn={d.s12.title.en}/>
        <div className="card fade-up">
          {d.s12.body.map((t, i) => <p key={i}>{t}</p>)}
          <div className="soft-quote" style={{marginBottom:0}}>
            {d.s12.quote.zh}
            <div className="en" style={{fontSize:14, marginTop:8, fontStyle:'italic'}}>{d.s12.quote.en}</div>
          </div>
        </div>
      </div>

      {/* 1.3 */}
      <div className="mt-32">
        <SectHeader num={d.s13.num} titleZh={d.s13.title.zh} titleEn={d.s13.title.en}/>
        <div className="card muted fade-up">
          {d.s13.body.map((t, i) => <p key={i}>{t}</p>)}
          <p style={{color:'var(--ink)', marginBottom:8}}>在这段时间里，您可以：</p>
          <div style={{display:'grid', gap:10, gridTemplateColumns:'repeat(auto-fit, minmax(220px,1fr))'}}>
            {d.s13.bullets.map((b, i) => (
              <div key={i} style={{display:'flex', gap:10, alignItems:'flex-start', fontSize:14, color:'var(--ink-2)'}}>
                <span style={{flexShrink:0, marginTop:2, color:'var(--accent-deep)'}}><Icon.Leaf size={14}/></span>
                <div>
                  <div>{b.zh}</div>
                  <div className="en" style={{fontSize:12}}>{b.en}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 1.4 self-check */}
      <div className="mt-32">
        <SectHeader num={d.s14.num} titleZh={d.s14.title.zh} titleEn={d.s14.title.en}/>
        <p className="small" style={{maxWidth:'56ch'}}>{d.s14.intro.zh}</p>
        <div className="card fade-up">
          {d.s14.qs.map(q => (
            <div key={q.id} className="q-row">
              <div>
                <div className="q-text">{q.zh}</div>
                <div className="en" style={{fontSize:12, marginTop:2}}>{q.en}</div>
              </div>
              <div className="q-opts">
                {q.opts.map(o => (
                  <button key={o.v} className="q-opt"
                          data-selected={ans[q.id] === o.v}
                          onClick={() => set(q.id, ans[q.id] === o.v ? undefined : o.v)}>
                    {o.zh}
                  </button>
                ))}
              </div>
            </div>
          ))}
          {(anyLow || allClear) && (
            <div className="feedback">
              <span style={{color:'var(--accent-deep)', marginTop:2}}><Icon.Leaf size={16}/></span>
              <span>
                {anyLow && <>如果您在前三个问题中选了「不太了解」或「不太清楚」，不用担心——<strong>接下来的第 2、3 部分</strong>会一步步帮您补齐这些信息。</>}
                {!anyLow && allClear && <>您对情况已经有了不错的了解。您可以重点看一下第 3 部分的<strong>价值观梳理</strong>，和第 5 部分的<strong>沟通清单</strong>。</>}
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

window.Part1 = Part1;
