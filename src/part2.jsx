const Part2 = ({state, setState}) => {
  const d = window.CONTENT.p2;
  const {Icon, SectHeader, PartOpener, Note, IlluTrachStoma} = window;
  const openOpt = state.openOpt ?? null;
  const openFaq = state.openFaq ?? null;

  return (
    <section id="p2" className="sect wrap">
      <PartOpener num={2} titleZh="了解气管切开" titleEn="Understanding the choice" intro={d.intro.zh}/>

      {/* 2.1 */}
      <SectHeader num={d.s21.num} titleZh={d.s21.title.zh} titleEn={d.s21.title.en}/>
      <div className="card fade-up">
        {d.s21.body.map((t, i) => <p key={i}>{t}</p>)}
        <div style={{margin:'14px 0 6px', color:'var(--ink)', fontWeight:500}}>严重时可能出现的情况：</div>
        <div style={{display:'flex', flexWrap:'wrap', gap:8}}>
          {d.s21.symptoms.map((s, i) => (
            <span key={i} className="pill" style={{background:'color-mix(in oklab, var(--blush) 10%, var(--paper-3))', borderColor:'color-mix(in oklab, var(--blush) 25%, var(--line))', color:'var(--blush-deep)'}}>
              {s.zh} <span style={{opacity:.6, fontStyle:'italic'}}>· {s.en}</span>
            </span>
          ))}
        </div>
      </div>

      {/* 2.2 */}
      <div className="mt-32">
        <SectHeader num={d.s22.num} titleZh={d.s22.title.zh} titleEn={d.s22.title.en}/>
        <div className="card fade-up">
          {d.s22.body.map((t, i) => <p key={i}>{t}</p>)}
          <div style={{margin:'8px 0', color:'var(--ink-2)'}}>
            <IlluTrachStoma/>
            <div className="illu-cap">颈部剖面示意 · neck cross-section</div>
          </div>
          <div style={{display:'grid', gap:10, gridTemplateColumns:'repeat(auto-fit, minmax(140px, 1fr))', marginTop:18}}>
            {d.s22.facts.map((f, i) => (
              <div key={i} style={{background:'var(--paper-2)', borderRadius:10, padding:'12px 14px'}}>
                <div className="small" style={{fontSize:12, textTransform:'uppercase', letterSpacing:'.08em'}}>
                  {f.label.en}
                </div>
                <div style={{fontFamily:'var(--serif)', fontSize:20, color:'var(--ink)', marginTop:2}}>
                  {typeof f.value === 'string' ? f.value : f.value.zh}
                </div>
                <div className="en" style={{fontSize:12}}>{f.label.zh}</div>
              </div>
            ))}
          </div>
          <div style={{marginTop:14, fontSize:13, color:'var(--ink-3)'}}>
            手术有两种做法——传统的外科切开与经皮穿刺扩张。医生会为您的家人选择合适的方式，<em>您不需要为此做选择</em>。
          </div>
        </div>
      </div>

      {/* 2.3 options */}
      <div className="mt-32">
        <SectHeader num={d.s23.num} titleZh={d.s23.title.zh} titleEn={d.s23.title.en}/>
        <Note label="请注意 · Note">{d.s23.note.zh}<br/><span className="en">{d.s23.note.en}</span></Note>
        <div className="opts-grid mt-24">
          {d.s23.options.map((o, i) => {
            const open = openOpt === i;
            return (
              <div key={o.letter} className="opt-card" data-open={open}
                   onClick={() => setState(s => ({...s, openOpt: open ? null : i}))}>
                <div style={{display:'flex', alignItems:'baseline', gap:12}}>
                  <div className="opt-letter">{o.letter}</div>
                  <div style={{flex:1}}>
                    <div className="opt-name">{o.name.zh}</div>
                    <div className="en" style={{fontSize:12}}>{o.name.en}</div>
                  </div>
                </div>
                <div className="opt-when">时机：{o.when.zh} · {o.when.en}</div>
                <div className="opt-body">{o.body.zh}</div>
                {open && (
                  <div className="opt-expand" onClick={e => e.stopPropagation()}>
                    <div className="opt-col">
                      <h5>好处 · Benefits</h5>
                      <ul>{o.pros.map((p,j) => <li key={j}>{p.zh}<span className="en" style={{fontSize:11, marginLeft:4}}>· {p.en}</span></li>)}</ul>
                    </div>
                    <div className="opt-col">
                      <h5>权衡 · Trade-offs</h5>
                      <ul>{o.cons.map((p,j) => <li key={j}>{p.zh}<span className="en" style={{fontSize:11, marginLeft:4}}>· {p.en}</span></li>)}</ul>
                    </div>
                  </div>
                )}
                <div className="small" style={{marginTop:6, fontStyle:'italic', color:'var(--accent-deep)', opacity:.8}}>
                  {open ? '点击收起 · tap to collapse' : '点击展开利弊 · tap to see pros & cons'}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 2.4 */}
      <div className="mt-32">
        <SectHeader num={d.s24.num} titleZh={d.s24.title.zh} titleEn={d.s24.title.en}/>
        <p className="small" style={{maxWidth:'56ch'}}>{d.s24.intro.zh}</p>
        <div className="split fade-up mt-24">
          <div className="split-col good">
            <h4><Icon.Leaf size={18}/> 气管切开的好处 <span className="en" style={{fontSize:13, marginLeft:4}}>Benefits</span></h4>
            <ul>{d.s24.good.map((t,i) => (
              <li key={i}><span>{t.zh}<div className="en" style={{fontSize:11}}>{t.en}</div></span></li>
            ))}</ul>
          </div>
          <div className="split-col risk">
            <h4><Icon.Heart size={18}/> 气管切开的风险 <span className="en" style={{fontSize:13, marginLeft:4}}>Risks</span></h4>
            <ul>{d.s24.risks.map((t,i) => (
              <li key={i}><span>{t.zh}<div className="en" style={{fontSize:11}}>{t.en}</div></span></li>
            ))}</ul>
          </div>
        </div>
      </div>

      {/* 2.5 FAQ */}
      <div className="mt-32">
        <SectHeader num={d.s25.num} titleZh={d.s25.title.zh} titleEn={d.s25.title.en}/>
        <div className="card">
          {d.s25.faqs.map((f, i) => {
            const open = openFaq === i;
            return (
              <div key={i} className="faq-item" data-open={open}>
                <button className="faq-q" onClick={() => setState(s => ({...s, openFaq: open ? null : i}))}>
                  <span>
                    {f.q.zh}
                    <div className="en" style={{fontSize:12, marginTop:2}}>{f.q.en}</div>
                  </span>
                  <span className="faq-mark">+</span>
                </button>
                <div className="faq-a">
                  <div style={{paddingRight:20}}>
                    {f.a.zh}
                    <div className="en" style={{fontSize:12, marginTop:6}}>{f.a.en}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

window.Part2 = Part2;
