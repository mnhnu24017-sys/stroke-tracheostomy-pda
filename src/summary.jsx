const Summary = ({state}) => {
  const D = window.CONTENT;
  const {Icon} = window;
  const today = new Date().toLocaleDateString('zh-CN', {year:'numeric', month:'long', day:'numeric'});

  const vals = state.values || {good: [], risk: [], priority: null};
  const fam = state.family || {};
  const ready = state.ready || {};
  const checklist = state.checklist || {};
  const shares = state.shares || [];

  const readyMap = {yes: "已准备好", wait: "仍需时间"};
  const readyRows = D.p5.s51.rows;

  const pri = D.p3.s32.priority.opts.find(o => o.id === vals.priority);
  const famText = (id) => {
    const row = D.p3.s33.rows.find(r => r.id === id);
    if (!row) return null;
    const opt = row.opts.find(o => o.v === fam[id]);
    return opt ? opt.zh : null;
  };

  const toAsk = [];
  D.p5.s52.groups.forEach((g, gi) => {
    g.qs.forEach((q, qi) => {
      if (checklist[`${gi}-${qi}`] === 'star') toAsk.push({group: g.title.zh, q});
    });
  });
  const shareItems = shares.map(i => D.p5.s53.items[i]).filter(Boolean);
  const empty = (text) => <span className="empty">— {text}</span>;

  const download = () => {
    const el = document.getElementById('summary-preview');
    if (!el) return;
    const text = el.innerText;
    const blob = new Blob([text], {type:'text/plain;charset=utf-8'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `给医疗团队的小结-${today}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section id="summary" className="sect wrap">
      <div style={{margin:'0 0 36px'}}>
        <div className="sect-label">Summary · 给医疗团队的小结</div>
        <h2 style={{fontSize:'clamp(32px,4.5vw,48px)', fontWeight:500, lineHeight:1.15, marginBottom:10}}>
          一份可以带给医疗团队的小结
        </h2>
        <div style={{fontFamily:'"Playfair Display", serif', fontStyle:'italic', color:'var(--ink-3)', fontSize:18, marginBottom:18}}>
          A clinical handoff you can bring to the care team
        </div>
        <p style={{color:'var(--ink-2)', maxWidth:'60ch'}}>
          为便于沟通，以下内容按医疗团队最关心的顺序排列在前面；对您个人的陪伴与资源，放在最后一段以便参考。
        </p>
        <div style={{display:'flex', gap:10, flexWrap:'wrap', marginTop:18}} className="no-print">
          <button className="btn primary" onClick={() => window.print()}>
            <Icon.Print/> 打印 / 保存为 PDF <span style={{marginLeft:6, fontStyle:'italic', opacity:.85}}>Print</span>
          </button>
          <button className="btn" onClick={download}>
            <Icon.Download/> 下载文本 <span style={{marginLeft:6, fontStyle:'italic', color:'var(--ink-3)'}}>Download .txt</span>
          </button>
        </div>
      </div>

      <div id="summary-preview" className="summary-preview">
        {/* ============ CLINICAL HANDOFF — upfront ============ */}
        <div className="stamp">For the care team · 给医疗团队</div>
        <h2>代理决策沟通小结</h2>
        <p style={{color:'#5C5348', fontSize:13, margin:'0 0 4px'}}>日期 / Date：{today}</p>
        <p style={{color:'#5C5348', fontSize:13, margin:'0 0 12px'}}>患者：_________________　代理决策者：_________________　与患者关系：_________________</p>

        <h3>1 · 我想重点问医生的问题 · Questions I want to raise</h3>
        {toAsk.length ? (
          <ul>
            {toAsk.map((x, i) => (
              <li key={i}>
                <em style={{color:'#93503F', fontStyle:'italic'}}>[{x.group}]</em> {x.q}
              </li>
            ))}
          </ul>
        ) : <p>{empty("尚未在沟通清单上标记问号")}</p>}

        <h3>2 · 我目前倾向与准备度 · My leaning & readiness</h3>
        <ul>
          {readyRows.map(r => {
            const v = ready[r.id];
            return (
              <li key={r.id}>
                {r.zh}：<strong>{v ? readyMap[v] : <span className="empty">未选</span>}</strong>
              </li>
            );
          })}
        </ul>

        <h3>3 · 家人的价值观与意愿 · Patient's values as I understand them</h3>
        <p style={{margin:'4px 0 6px'}}>
          <strong>可以接受的状态：</strong>
          {vals.good.length ? vals.good.join('；') : empty("未勾选")}
        </p>
        <p style={{margin:'4px 0 6px'}}>
          <strong>难以接受的状态：</strong>
          {vals.risk.length ? vals.risk.join('；') : empty("未勾选")}
        </p>
        <p style={{margin:'4px 0 6px'}}>
          <strong>在延长生命与生活质量之间，家人更看重：</strong>
          {pri ? pri.zh : empty("未选")}
        </p>

        <h3>4 · 家庭的实际情况 · Family context</h3>
        <ul>
          <li>长期照护能力：<strong>{famText('care') || empty("未选")}</strong></li>
          <li>经济承受能力：<strong>{famText('money') || empty("未选")}</strong></li>
          <li>家人意见一致性：<strong>{famText('agree') || empty("未选")}</strong></li>
        </ul>

        <h3>5 · 我希望主动告知医生的信息 · What I will share</h3>
        {shareItems.length ? (
          <ul>{shareItems.map((s, i) => <li key={i}>{s}</li>)}</ul>
        ) : <p>{empty("尚未选择")}</p>}

        {/* divider */}
        <div style={{borderTop:'1px dashed #D9CDB7', margin:'28px 0 14px'}}/>

        {/* ============ PERSONAL SUPPORT — condensed tail ============ */}
        <div style={{fontFamily:'"Playfair Display", serif', fontStyle:'italic', color:'#93503F', fontSize:12, letterSpacing:'.08em', textTransform:'uppercase', marginBottom:6}}>
          For you · 陪伴您的一段话
        </div>
        <p style={{fontSize:13, color:'#3A342D', margin:'0 0 10px'}}>
          无论最终选择什么，只要是基于对家人的了解与爱、基于认真思考，就是一个好的决定。
          医疗决策并非一成不变——情况变化或您有了新的想法时，都可以随时与团队再讨论。
        </p>
        <p style={{fontSize:12, color:'#5C5348', margin:'0 0 4px'}}>
          <strong>如感到难以承受，可拨打：</strong>
          12356（全国心理援助 · 24 小时）　·　400-161-9995（希望 24 · 24 小时）
        </p>
        <p style={{fontSize:12, color:'#5C5348', margin:0}}>
          <strong>政策与资源：</strong>
          12345 政务服务　·　12320 卫生健康　·　医院社工 / 医保办
        </p>
      </div>

      <div className="mt-32 center" style={{padding:'40px 20px 20px'}}>
        <div style={{fontFamily:'"Playfair Display", serif', fontStyle:'italic', color:'var(--accent-deep)', fontSize:15, letterSpacing:'.06em', textTransform:'uppercase', marginBottom:14}}>
          A closing note · 写在最后
        </div>
        <div style={{maxWidth:'58ch', margin:'0 auto', color:'var(--ink-2)'}}>
          {D.closing.body.map((t, i) => <p key={i} style={{fontFamily: i === 0 ? 'var(--serif)' : 'var(--sans)', fontSize: i === 0 ? 20 : 15, color: i === 0 ? 'var(--ink)' : 'var(--ink-2)'}}>{t}</p>)}
          <div className="en" style={{fontSize:14, marginTop:16}}>
            {D.closing.en.map((t, i) => <div key={i} style={{marginBottom:6}}>{t}</div>)}
          </div>
        </div>
      </div>
    </section>
  );
};

window.Summary = Summary;
