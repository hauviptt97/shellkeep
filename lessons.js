// Shellkeep, what the guided tour teaches: the ride (join, buy, the road, upgrades), a full shell, too many bugs, the little crab. The bugs wait while a step is on the screen. How a step works stands in tour.js.
'use strict';
TOUR = (() => { // on a wide screen the field lies on its side (V.turn), so the corners of a box trade places
  const spot = i => onScreen(SIM.SLOTS[i].x, SIM.SLOTS[i].y), css = (x0, y0, x1, y1) => { const [a, b] = onScreen(x0, y0), [c, d] = onScreen(x1, y1); return [Math.min(a, c), Math.min(b, d), Math.abs(c - a), Math.abs(d - b)]; }, beastBox = () => css(-152, -238, 152, 128), clear = () => !tab && $('#card').hidden && !st.hold && !st.down;
  const pair = () => { for (let i = 0; i < SIM.SLOTS.length; i++) { const j = SIM.twin(g, i); if (j > i) return [i, j]; } return null; }, bought = () => Object.values(g.bought).reduce((a, b) => a + b, 0), odd = () => g.slots.reduce((b, t, i) => t && (b < 0 || t < g.slots[b]) ? i : b, -1), head = () => onScreen(SIM.HEAD.x, SIM.HEAD.y);
  const both = () => { const p = pair(); if (!p) return beastBox(); const [a, b] = p.map(i => SIM.SLOTS[i]); return css(Math.min(a.x, b.x) - 32, Math.min(a.y, b.y) - 40, Math.max(a.x, b.x) + 32, Math.max(a.y, b.y) + 28); }; let had = 0;
  return Tour({ T, mem: save.tour, keep: persist, tongues: { all: () => Object.keys(LANG).map(k => [k, LANG[k].name]), now: () => save.lang, pick: k => { speak(k); persist(); } }, busy: () => mode !== 'play' || dead || !$('#load').hidden || !!held && !TOUR.on, tap: () => { wake(); sfx.tap(); }, hand: () => icon('hand'), lessons: {
    ride: { here: clear, gone: () => !!save.tips.buy && g.top > 2, steps: [
      { k: 'u_hi', at: beastBox, wait: .8 },
      { k: () => matchMedia('(pointer: coarse)').matches ? 'u_join' : 'u_joinpc', at: both, set: () => { had = g.count.merge; }, can: () => !g.count.merge && !!pair(), drag: () => { const p = pair() || [0, 0]; return [spot(p[1]), spot(p[0])]; }, done: () => g.count.merge > had },
      { k: 'u_buy', at: '#buy', here: () => clear() && (bought() > 0 || g.coins >= SIM.price(g)), wait: .7, set: () => { had = bought(); }, can: () => !bought() && SIM.spare(g) >= 0, done: () => bought() > had },
      { k: 'u_stage', at: '#land, #pips', wait: 1.2 },
      { k: 'u_up', at: '#tabs [data-tab=up]', done: () => tab === 'up' }] },
    feed: { here: () => clear() && SIM.spare(g) < 0 && !g.auto && !pair(), gone: () => g.count.feed > 0, steps: [{ k: 'tip_feed', at: beastBox, wait: .5, set: () => { had = g.count.feed; }, drag: () => [spot(Math.max(0, odd())), head()], done: () => g.count.feed > had }] },
    stomp: { here: () => clear() && st.foes.length > 9 && st.stompCd <= 0, gone: () => !!save.tips.stomp, steps: [{ k: 'tip_stomp', at: '#stomp', set: () => { save.tips.stomp = 0; }, done: () => !!save.tips.stomp }] },
    crab: { here: () => clear() && g.top >= 6 && !g.auto && !$('#auto').hidden, gone: () => !!save.tips.auto || g.trips > 0, steps: [{ k: 'tip_auto', at: '#auto', on: 'u_play' }] },
  } });
})();
