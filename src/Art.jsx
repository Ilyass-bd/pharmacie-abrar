// Product drawings made for this demo. A real client replaces them with photos.
const dark = '#2f4858'
const shapes = {
  tube: (c) => (<><path d="M28 6h44l-8 70H36z" fill={c} /><rect x="37" y="76" width="26" height="16" rx="3" fill={dark} /></>),
  pump: (c) => (<><path d="M36 6h28v7H54v12h7v10H39V25h7V13H36z" fill={dark} /><rect x="30" y="35" width="40" height="60" rx="11" fill={c} stroke={dark} strokeOpacity=".25" /></>),
  jar: (c) => (<><rect x="24" y="34" width="52" height="18" rx="4" fill={dark} /><rect x="18" y="50" width="64" height="40" rx="12" fill={c} /></>),
  paste: (c) => (<><rect x="8" y="34" width="72" height="34" rx="3" fill="#fff" stroke={dark} strokeOpacity=".25" /><rect x="8" y="34" width="18" height="34" fill={c} /><rect x="80" y="43" width="14" height="16" rx="3" fill={dark} /></>),
  brush: (c) => (<><rect x="45" y="30" width="10" height="66" rx="5" fill={c} /><rect x="42" y="6" width="16" height="28" rx="5" fill={dark} /><path d="M58 9h9M58 16h9M58 23h9M58 30h9" stroke={dark} strokeWidth="3" /></>),
  thermo: (c) => (<><rect x="38" y="4" width="24" height="92" rx="12" fill="#fff" stroke={dark} strokeWidth="2" /><rect x="43" y="16" width="14" height="24" rx="3" fill={c} /><circle cx="50" cy="74" r="6" fill={dark} /></>),
  monitor: (c) => (<><rect x="14" y="20" width="56" height="62" rx="10" fill="#fff" stroke={dark} strokeWidth="2" /><rect x="22" y="30" width="40" height="30" rx="3" fill={c} /><circle cx="42" cy="71" r="6" fill={dark} /><path d="M70 50c24 0 24 38-4 38" fill="none" stroke={dark} strokeWidth="4" /></>),
}

export default function Art({ shape, color }) {
  return <svg width="92" height="92" viewBox="0 0 100 100" aria-hidden="true">{shapes[shape](color)}</svg>
}
