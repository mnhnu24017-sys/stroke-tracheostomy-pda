// Minimal, restrained line icons.
const Icon = {
  Heart: ({size=16, stroke="currentColor"}) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>
    </svg>
  ),
  Clock: ({size=16}) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>
    </svg>
  ),
  Pause: ({size=16}) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
      <path d="M9 6v12M15 6v12"/>
    </svg>
  ),
  Leaf: ({size=16}) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 19c0-8 6-14 14-14 0 8-6 14-14 14z"/><path d="M5 19c4-4 8-6 14-14"/>
    </svg>
  ),
  Phone: ({size=18}) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 5c0-.6.4-1 1-1h3l2 5-2 1a11 11 0 0 0 6 6l1-2 5 2v3c0 .6-.4 1-1 1A16 16 0 0 1 4 5z"/>
    </svg>
  ),
  Print: ({size=14}) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 9V4h12v5"/><rect x="4" y="9" width="16" height="8" rx="1"/><path d="M7 17v3h10v-3"/>
    </svg>
  ),
  Download: ({size=14}) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 4v12m0 0 4-4m-4 4-4-4"/><path d="M4 20h16"/>
    </svg>
  ),
  Check: ({size=14}) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12l5 5 9-11"/>
    </svg>
  ),
  Dot: () => <span style={{display:'inline-block', width:4, height:4, borderRadius:'50%', background:'currentColor', margin:'0 8px', opacity:.4}}/>,
  Palette: ({size=14}) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3a9 9 0 1 0 3 17.5c1.3-.4 1.5-2 .5-3a2 2 0 0 1 1.5-3.5H19a3 3 0 0 0 3-3.4A10 10 0 0 0 12 3z"/>
      <circle cx="8" cy="10" r="1"/><circle cx="12" cy="7" r="1"/><circle cx="16" cy="10" r="1"/>
    </svg>
  ),
  Bookmark: ({size=16}) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 4h12v17l-6-4-6 4z"/>
    </svg>
  ),
};

// Illustrations — using provided watercolor medical illustrations
const IlluTrachVsTube = () => (
  <img src="assets/side-by-side.png" alt="口腔插管 vs 气管切开 对比图" className="illu" style={{maxWidth: 560, borderRadius: 12}}/>
);

const IlluTrachStoma = () => (
  <img src="assets/neck-tracheostomy.png" alt="气管切开示意图" className="illu" style={{maxWidth: 440, borderRadius: 12}}/>
);

window.Icon = Icon;
window.IlluTrachVsTube = IlluTrachVsTube;
window.IlluTrachStoma = IlluTrachStoma;
