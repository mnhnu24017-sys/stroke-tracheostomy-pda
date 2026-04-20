const TweaksPanel = ({theme, setTheme, typeScale, setTypeScale, visible}) => {
  if (!visible) return null;
  const themes = [
    {id:'paper', label:'暖米纸本', sub:'Warm paper', color:'#7A9080'},
    {id:'ward',  label:'淡蓝病房', sub:'Cool ward', color:'#3E5A74'},
    {id:'dusk',  label:'暮色赭红', sub:'Dusk rose', color:'#93503F'},
  ];
  return (
    <div className="tweaks-panel no-print">
      <h4>Theme · 风格</h4>
      <div className="tweak-row">
        {themes.map(t => (
          <button key={t.id} className="swatch-btn" data-on={theme === t.id} onClick={() => setTheme(t.id)}>
            <span className="swatch-dot" style={{background:t.color}}/>
            <span>
              <div style={{fontSize:12, color:'var(--ink)'}}>{t.label}</div>
              <div style={{fontSize:10, color:'var(--ink-3)', fontFamily:'"Playfair Display", serif', fontStyle:'italic'}}>{t.sub}</div>
            </span>
          </button>
        ))}
      </div>
      <h4>Text size · 字号</h4>
      <div className="tweak-row">
        {[
          {v:0.95, label:'较小'},
          {v:1, label:'标准'},
          {v:1.1, label:'较大'},
          {v:1.2, label:'大'},
        ].map(s => (
          <button key={s.v} className="swatch-btn" data-on={typeScale === s.v} onClick={() => setTypeScale(s.v)}>
            <span style={{fontSize: 10 + s.v*4, lineHeight:1}}>Aa</span>
            <span style={{fontSize:11, color:'var(--ink-3)'}}>{s.label}</span>
          </button>
        ))}
      </div>
      <div style={{borderTop:'1px dashed var(--line)', marginTop:12, paddingTop:10, fontSize:11, color:'var(--ink-3)', fontStyle:'italic'}}>
        Tweaks 开启时可调整外观 · Change appearance while Tweaks is on.
      </div>
    </div>
  );
};

window.TweaksPanel = TweaksPanel;
