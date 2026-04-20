// Root application
const {useState, useEffect, useRef} = React;

function readDefaults() {
  try {
    const el = document.getElementById('tweak-defaults');
    const txt = (el?.textContent || '').match(/\/\*EDITMODE-BEGIN\*\/([\s\S]+?)\/\*EDITMODE-END\*\//);
    return txt ? JSON.parse(txt[1]) : {theme:'paper', typeScale:1};
  } catch (_) { return {theme:'paper', typeScale:1}; }
}

function App() {
  const defaults = readDefaults();
  const [theme, setTheme] = useState(defaults.theme || 'paper');
  const [typeScale, setTypeScale] = useState(defaults.typeScale || 1);
  const [tweaksVisible, setTweaksVisible] = useState(false);
  const [state, setState] = useState({});
  const [activeChapter, setActiveChapter] = useState('p1');
  const [progress, setProgress] = useState(0);

  // Apply theme + scale
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('theme-paper', 'theme-ward', 'theme-dusk');
    root.classList.add(`theme-${theme}`);
    root.style.setProperty('--s', String(typeScale));
  }, [theme, typeScale]);

  // Tweak mode wiring
  useEffect(() => {
    const onMsg = (e) => {
      if (e.data?.type === '__activate_edit_mode') setTweaksVisible(true);
      if (e.data?.type === '__deactivate_edit_mode') setTweaksVisible(false);
    };
    window.addEventListener('message', onMsg);
    window.parent.postMessage({type:'__edit_mode_available'}, '*');
    return () => window.removeEventListener('message', onMsg);
  }, []);

  // Persist tweaks
  useEffect(() => {
    window.parent.postMessage({type:'__edit_mode_set_keys', edits: {theme, typeScale}}, '*');
  }, [theme, typeScale]);

  // Progress + active chapter
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const scrolled = h.scrollTop;
      const height = h.scrollHeight - h.clientHeight;
      setProgress(height > 0 ? Math.min(1, scrolled / height) : 0);
      // Find current section
      const ids = ['p1','p2','p3','p4','p5','summary'];
      let active = 'p1';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120) active = id;
        }
      }
      setActiveChapter(active);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, {passive:true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const chapters = window.CONTENT.chapters;

  return (
    <div className="app" data-screen-label="PDA Booklet">
      <div className="topbar no-print">
        <div className="progress"><span style={{width: `${progress*100}%`}}/></div>
        <div className="topbar-inner">
          <div className="brand">
            <span className="brand-dot"/>
            <span style={{fontFamily:'var(--serif)'}}>陪伴您做决定</span>
            <span className="en" style={{marginLeft:6, fontSize:13}}>A Companion</span>
          </div>
          <div className="chapters">
            {chapters.map(c => (
              <button key={c.id} className="chap" data-active={activeChapter === c.id ? "true" : "false"}
                      aria-current={activeChapter === c.id ? "true" : "false"}
                      onClick={() => document.getElementById(c.id)?.scrollIntoView({behavior:'smooth', block:'start'})}>
                <span className="chap-num">{c.num}</span>{c.zh}
              </button>
            ))}
            <button className="chap" data-active={activeChapter === 'summary' ? "true" : "false"}
                    onClick={() => document.getElementById('summary')?.scrollIntoView({behavior:'smooth', block:'start'})}>
              <span className="chap-num">§</span>小结
            </button>
          </div>
          <div className="topbar-actions">
            <button className="btn-icon" onClick={() => window.print()}>
              <window.Icon.Print/> 打印
            </button>
          </div>
        </div>
      </div>

      <window.Cover />

      <window.Part1 state={state} setState={setState}/>
      <window.Part2 state={state} setState={setState}/>
      <window.Part3 state={state} setState={setState}/>
      <window.Part4 state={state} setState={setState}/>
      <window.Part5 state={state} setState={setState}/>

      <window.Summary state={state}/>

      <div className="footer">
        <div className="mark">— · —</div>
        <div>脑卒中患者气管切开 · 代理决策辅助工具</div>
        <div className="en" style={{marginTop:4}}>Shared Decision Aid · Family companion edition</div>
      </div>

      <window.TweaksPanel
        theme={theme} setTheme={setTheme}
        typeScale={typeScale} setTypeScale={setTypeScale}
        visible={tweaksVisible}
      />
    </div>
  );
}

// Apply chap active class via CSS attribute selector
const styleTag = document.createElement('style');
styleTag.textContent = `.chap[data-active="true"] { color: var(--accent-deep); background: color-mix(in oklab, var(--accent) 14%, var(--paper-3)); }`;
document.head.appendChild(styleTag);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App/>);
