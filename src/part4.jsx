const Part4 = ({state, setState}) => {
  const d = window.CONTENT.p4;
  const {Icon, SectHeader, PartOpener, Note} = window;
  return (
    <section id="p4" className="sect wrap">
      <PartOpener num={4} titleZh="情感支持与资源" titleEn="Caring for yourself" intro={d.intro.zh}/>

      {/* 4.1 */}
      <SectHeader num={d.s41.num} titleZh={d.s41.title.zh} titleEn={d.s41.title.en}/>
      <p className="small" style={{maxWidth:'58ch'}}>{d.s41.intro.zh}</p>
      <div className="emotion-grid mt-24">
        {d.s41.emotions.map((e, i) => (
          <div key={i} className="emo-card">
            <div className="emo-name">
              {e.zh}
              <span className="emo-name-en">{e.en}</span>
            </div>
            <div className="emo-body">
              {e.body.zh}
              <div className="en" style={{fontSize:11, marginTop:4}}>{e.body.en}</div>
            </div>
          </div>
        ))}
      </div>
      <div className="soft-quote">
        {d.s41.quote.zh}
        <div className="en" style={{fontSize:14, marginTop:8, fontStyle:'italic'}}>{d.s41.quote.en}</div>
      </div>

      {/* 4.2 */}
      <div className="mt-32">
        <SectHeader num={d.s42.num} titleZh={d.s42.title.zh} titleEn={d.s42.title.en}/>
        <div className="card">
          {d.s42.rows.map((r, i) => (
            <div key={i} style={{padding:'16px 0', borderBottom: i < d.s42.rows.length-1 ? '1px dashed var(--line)' : 'none',
                                 display:'grid', gridTemplateColumns:'minmax(160px, 1fr) 2fr', gap:'20px'}}>
              <div>
                <div style={{fontFamily:'var(--serif)', fontSize:16, color:'var(--ink)'}}>{r.when.zh}</div>
                <div className="en" style={{fontSize:11}}>{r.when.en}</div>
              </div>
              <div style={{fontSize:14, color:'var(--ink-2)'}}>
                {r.then.zh}
                <div className="en" style={{fontSize:11, marginTop:4}}>{r.then.en}</div>
              </div>
            </div>
          ))}
        </div>

        <h4 style={{marginTop:28, fontFamily:'"Playfair Display", serif', fontStyle:'italic', color:'var(--accent-deep)', fontSize:15, textTransform:'uppercase', letterSpacing:'.08em'}}>
          免费心理援助热线 · Free helplines
        </h4>
        <div className="hotlines">
          {d.s42.hotlines.map((h, i) => (
            <a key={i} href={`tel:${h.number}`} className="hotline">
              <span className="hotline-ico"><Icon.Phone size={20}/></span>
              <div>
                <div className="hotline-num">{h.number}</div>
                <div className="hotline-name">{h.label.zh}</div>
                <div className="en" style={{fontSize:11}}>{h.label.en}</div>
              </div>
            </a>
          ))}
        </div>
        <p className="small mt-12" style={{fontStyle:'italic'}}>
          {d.s42.hotlineFoot.zh} <span className="en">· {d.s42.hotlineFoot.en}</span>
        </p>
      </div>

      {/* 4.3 */}
      <div className="mt-32">
        <SectHeader num={d.s43.num} titleZh={d.s43.title.zh} titleEn={d.s43.title.en}/>
        <div className="card">
          <ul style={{listStyle:'none', padding:0, margin:0}}>
            {d.s43.items.map((it, i) => (
              <li key={i} style={{padding:'12px 0', borderBottom: i < d.s43.items.length-1 ? '1px dashed var(--line)' : 'none',
                                   display:'flex', gap:12, alignItems:'flex-start'}}>
                <span style={{color:'var(--sage)', marginTop:2, flexShrink:0}}><Icon.Leaf size={16}/></span>
                <span>
                  <div>{it.zh}</div>
                  <div className="en" style={{fontSize:11}}>{it.en}</div>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* 4.4 */}
      <div className="mt-32">
        <SectHeader num={d.s44.num} titleZh={d.s44.title.zh} titleEn={d.s44.title.en}/>
        <div style={{display:'grid', gap:10, gridTemplateColumns:'repeat(auto-fit, minmax(260px, 1fr))'}}>
          {d.s44.rows.map((r, i) => (
            <div key={i} className="card" style={{padding:'16px 18px'}}>
              <div style={{fontFamily:'var(--serif)', fontSize:16, color:'var(--ink)'}}>{r.name.zh}</div>
              <div className="en" style={{fontSize:11, marginBottom:6}}>{r.name.en}</div>
              <div style={{fontSize:13, color:'var(--ink-2)'}}>{r.body.zh}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

window.Part4 = Part4;
