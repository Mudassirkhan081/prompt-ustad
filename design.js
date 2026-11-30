/* Adapted from HyperUI application/tabs/1.html (MIT).
   Scope the roving tab pattern to output views; retain existing app navigation. */
(() => {
  const names = ['final', 'structure'];
  function select(name, focus = false) {
    for (const value of names) {
      const active = value === name;
      const button = document.getElementById('view-' + value);
      button.setAttribute('aria-selected', String(active));
      button.tabIndex = active ? 0 : -1;
      document.getElementById(value + '-pane').hidden = !active;
      if (active && focus) button.focus();
    }
  }
  names.forEach((name, index) => {
    const button = document.getElementById('view-' + name);
    button.addEventListener('click', () => select(name));
    button.addEventListener('keydown', event => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      select(event.key === 'Home' ? 'final' : event.key === 'End' ? 'structure' : names[1-index], true);
    });
  });
  document.getElementById('builder').addEventListener('submit', () => select('final'));
  document.getElementById('reset').addEventListener('click', () => select('final'));
  document.querySelectorAll('[data-example]').forEach(button => button.addEventListener('click', () => select('final')));
  // Keep the native clipboard fallback's editable target visible.
  document.getElementById('copy').addEventListener('click', () => {
    if (!document.getElementById('panel-prompt').hidden) select('final');
  }, true);
})();

/* Cult UI motion doctrine + Animate.css fadeInUp, adapted to short,
   cancellable native animations. Animation never gates an app action. */
(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const running = new Map();
  function enter(node, delay = 0, icon = false) {
    if (!node || !node.getClientRects().length || reduced.matches || !node.animate) return;
    running.get(node)?.cancel();
    const animation = node.animate([
      { opacity: .35, transform: icon ? 'scale(.78)' : 'translateY(7px)' },
      { opacity: 1, transform: icon ? 'scale(1)' : 'translateY(0)' }
    ], {duration: icon ? 190 : 290, delay, easing:'cubic-bezier(.2,.8,.2,1)'});
    running.set(node, animation);
    const clean = () => { if (running.get(node) === animation) running.delete(node); };
    animation.onfinish = clean;
    animation.oncancel = clean;
  }
  reduced.addEventListener('change', () => {
    if (reduced.matches) { for (const animation of running.values()) animation.cancel(); running.clear(); }
  });
  // Observe actual rendered state so keyboard, history and button actions agree.
  const visibility = new MutationObserver(records => {
    const revealed = new Set(records.map(r => r.target).filter(n => !n.hidden));
    for (const node of revealed) {
      if (![...revealed].some(parent => parent !== node && parent.contains(node))) enter(node);
    }
  });
  document.querySelectorAll('[role="tabpanel"],#generated,#empty,#questions,#toast').forEach(node => {
    visibility.observe(node, {attributes:true, attributeFilter:['hidden']});
  });
  // Re-generation also receives feedback when the result was already visible.
  new MutationObserver(() => {
    const result = document.getElementById('generated');
    enter(result.querySelector('.document-bar'));
    enter(document.getElementById('output'), 45);
  }).observe(document.getElementById('blocks'), {childList:true});
  const copy = document.getElementById('copy');
  let copied = copy.classList.contains('copied');
  new MutationObserver(() => {
    const next = copy.classList.contains('copied');
    if (next !== copied) enter(copy.querySelector('svg'), 0, true);
    copied = next;
  }).observe(copy, {attributes:true, attributeFilter:['class']});
  document.getElementById('theme-toggle').addEventListener('click', event => enter(event.currentTarget.querySelector('svg'),0,true));
  document.addEventListener('toggle', event => {
    if (event.target instanceof HTMLDetailsElement && event.target.open) {
      [...event.target.children].filter(n => n.tagName !== 'SUMMARY').forEach((node,index) => enter(node,Math.min(index,3)*35));
    }
  }, true);
})();

document.getElementById('about-developer').addEventListener('click', () => document.getElementById('developer-dialog').showModal());
