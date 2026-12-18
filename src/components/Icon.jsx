// One set of simple line icons for the whole site, used instead of emoji
// (emoji look different on every phone and computer and read as unpolished).
// <Icon name="calendar" size={20} color="#00c07a" />
const PATHS = {
  calendar:      <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></>,
  calendarCheck: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M9 15.5l2 2 4-4"/></>,
  monitor:       <><rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4"/></>,
  barChart:      <><path d="M3 3v18h18"/><path d="M8 17v-5M13 17V8M18 17v-9"/></>,
  trendUp:       <><path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 6-6"/><path d="M16 8h4v4"/></>,
  users:         <><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.7-3.5 3.3-5.5 6.5-5.5s5.8 2 6.5 5.5"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14.8c2 .7 3.2 2.5 3.5 5.2"/></>,
  user:          <><circle cx="12" cy="8" r="4"/><path d="M4 21c.8-4 4-6.5 8-6.5s7.2 2.5 8 6.5"/></>,
  link:          <><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></>,
  sparkles:      <><path d="M11 3l1.8 4.7L17.5 9.5l-4.7 1.8L11 16l-1.8-4.7L4.5 9.5l4.7-1.8z"/><path d="M18 14v6M15 17h6"/></>,
  layout:        <><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 10h8M11 3v18M11 14h10"/></>,
  mail:          <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></>,
  checkCircle:   <><circle cx="12" cy="12" r="9"/><path d="M8 12.5l3 3 5-6"/></>,
  tag:           <><path d="M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9z"/><circle cx="7.5" cy="7.5" r="1.5"/></>,
  timer:         <><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9 2h6"/></>,
  video:         <><rect x="2" y="6" width="14" height="12" rx="2"/><path d="M16 10l6-3v10l-6-3z"/></>,
  ban:           <><circle cx="12" cy="12" r="9"/><path d="M5.6 5.6l12.8 12.8"/></>,
  lock:          <><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></>,
  unlock:        <><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 7.5-2"/></>,
  settings:      <><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9L7 7M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1L7 17M17 7l2.1-2.1"/></>,
  refresh:       <><path d="M20 11a8 8 0 0 0-14.5-4.5L3 9"/><path d="M3 4v5h5"/><path d="M4 13a8 8 0 0 0 14.5 4.5L21 15"/><path d="M21 20v-5h-5"/></>,
  trash:         <><path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"/></>,
  alert:         <><path d="M12 3l10 18H2z"/><path d="M12 10v4M12 17.5v.01"/></>,
  zap:           <><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></>,
  lightbulb:     <><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></>,
  thumbsUp:      <><path d="M7 10v11H3V10z"/><path d="M7 10l4-7a2 2 0 0 1 2 2v4h6a2 2 0 0 1 2 2.3l-1.3 7A2 2 0 0 1 17.7 21H7"/></>,
  rocket:        <><path d="M5 15c-1.5 1.5-2 5-2 5s3.5-.5 5-2"/><path d="M9 15l-3-3c1.5-5 6-9 13-9 0 7-4 11.5-9 13z"/><circle cx="15" cy="9" r="1.5"/></>,
  mapPin:        <><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></>,
  phone:         <><rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/></>,
  globe:         <><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></>,
  message:       <><path d="M4 5h16v11H9l-5 4z"/></>,
  ghost:         <><path d="M5 21V10a7 7 0 0 1 14 0v11l-2.5-2-2.5 2-2-2-2 2-2.5-2z"/><path d="M9.5 10h.01M14.5 10h.01"/></>,
  briefcase:     <><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/></>,
  coins:         <><circle cx="9" cy="9" r="6"/><path d="M15.5 8.2a6 6 0 1 1-7.3 7.3"/></>,
  building:      <><rect x="4" y="3" width="16" height="18" rx="1.5"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2M10 21v-3h4v3"/></>,
  landmark:      <><path d="M3 21h18M5 21V10M9.5 21V10M14.5 21V10M19 21V10M2 10l10-7 10 7z"/></>,
  expand:        <><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></>,
  home:          <><path d="M3 11l9-8 9 8"/><path d="M5 10v11h14V10"/></>,
}

export default function Icon({ name, size = 20, color = 'currentColor', strokeWidth = 1.8, style }) {
  if (name === 'dot') {
    return <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" style={style}><circle cx="12" cy="12" r="6" fill={color}/></svg>
  }
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color} strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: 0, ...style }}>
      {PATHS[name]}
    </svg>
  )
}

// The UAE flag, drawn small for the footer.
export function UaeFlag({ height = 11 }) {
  return (
    <svg viewBox="0 0 12 6" height={height} width={height * 2} aria-label="UAE flag" role="img" style={{ display: 'inline-block', verticalAlign: '-1px', borderRadius: 1, marginRight: 4 }}>
      <rect width="12" height="2" fill="#00732f"/><rect y="2" width="12" height="2" fill="#fff"/><rect y="4" width="12" height="2" fill="#000"/><rect width="3" height="6" fill="#ff0000"/>
    </svg>
  )
}
