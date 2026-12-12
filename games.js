/* Arcade catalog shared by the hub and records dashboard.
   When adding a game, add its page here, its icon in index.html, and its
   page asset to sw.js so it is available offline. */
window.ARCADE_GAMES = [
  { name:'Merge Drop',  tagline:'A thoughtful gravity puzzle', href:'merge-drop.html', key:'merge-drop-v1', icon:'merge' },
  { name:'Neon Snake',  tagline:'A classic garden chase', href:'neon-snake.html', key:'neon-snake-v1', icon:'snake' },
  { name:'Quick Draw',  tagline:'A test of steady reflexes', href:'quick-draw.html', key:'quick-draw-v1', icon:'target' },
  { name:'Range Zero',  tagline:'Hold the practice range', href:'range-zero.html', key:'range-zero-v1', icon:'shooter' },
  { name:'Stack Up',    tagline:'A one-button tower builder', href:'stack-up.html', key:'stack-up-v1', icon:'stack' },
  { name:'Button Duel', tagline:'A two-player reflex match', href:'button-duel.html', key:'button-duel-v1', icon:'duel', multi:true },
  { name:'Grid Race',   tagline:'A head-to-head garden race', href:'grid-race.html', key:'grid-race-v1', icon:'race', multi:true },
  { name:'Brick Rally', tagline:'Bounce, break and chain combos', href:'brick-rally.html', key:'brick-rally-v1', icon:'brick' },
  { name:'Lane Dash',   tagline:'Dodge crates and grab coins', href:'lane-dash.html', key:'lane-dash-v1', icon:'lane' }
];
