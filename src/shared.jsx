// Shared primitives
const L = (ctx, node) => {
  // Returns zh text only (strips English for single-line outputs)
  if (typeof node === 'string') return node;
  if (!node) return '';
  if (node.zh) return ctx.lang === 'en' ? (node.en || node.zh) : node.zh;
  return node;
};

const Bi = ({zh, en, tag='span'}) => {
  const Tag = tag;
  return (
    <Tag className="bi">
      <span className="zh">{zh}</span>
      {en && <span className="en">{en}</span>}
    </Tag>
  );
};

const SectHeader = ({num, titleZh, titleEn, sub}) => (
  <div className="fade-up">
    <div className="sect-title">
      <h2>
        <span className="sect-num">{num}</span>
        {titleZh}
      </h2>
    </div>
    {titleEn && <div className="sect-sub">{titleEn}{sub ? ` — ${sub}` : ''}</div>}
  </div>
);

const PartOpener = ({num, titleZh, titleEn, intro}) => (
  <div style={{margin:'0 0 36px', paddingTop: 8}}>
    <div className="sect-label fade-up">Part {num} · 第{['一','二','三','四','五'][num-1]}部分</div>
    <h2 style={{fontSize:'clamp(32px,4.5vw,48px)', fontWeight:500, lineHeight:1.15, marginBottom:10}} className="fade-up d1">
      {titleZh}
    </h2>
    <div style={{fontFamily:'"Playfair Display", serif', fontStyle:'italic', color:'var(--ink-3)', fontSize:18, marginBottom:18}} className="fade-up d2">
      {titleEn}
    </div>
    <p className="fade-up d3" style={{color:'var(--ink-2)', maxWidth:'60ch'}}>{intro}</p>
    <hr className="hr-soft"/>
  </div>
);

const Note = ({children, label}) => (
  <div className="note">
    <span className="tag">{label || "提示 · Note"}</span>
    <span>{children}</span>
  </div>
);

window.L = L;
window.Bi = Bi;
window.SectHeader = SectHeader;
window.PartOpener = PartOpener;
window.Note = Note;
