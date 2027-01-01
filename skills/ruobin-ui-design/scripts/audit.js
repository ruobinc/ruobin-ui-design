// Evaluate this expression in a permitted rendered page. Read-only, no text export.
(() => {
  const root = document.documentElement;
  const width = root.clientWidth;
  const findings = [];
  const visible = el => {
    const box = el.getBoundingClientRect();
    return !el.closest("[inert]") && box.width && box.height && getComputedStyle(el).visibility === 'visible';
  };
  const controls = [...document.querySelectorAll(
    'summary,button,a[href],input,select,textarea,[role="button"],[role="link"],[tabindex="0"]'
  )].filter(visible);
  const hasText = node => {
    if (node.nodeType === 3) return Boolean(node.textContent.trim());
    if (node.nodeType !== 1 || node.matches('[aria-hidden="true"],[hidden],script,style,inert,[inert]')) return false;
    if (node.matches('img[alt]')) return Boolean(node.alt.trim());
    return [...node.childNodes].some(hasText);
  };
  const arrows = [];
  controls.forEach((el, index) => {
    const b = el.getBoundingClientRect();
    const text = (el.innerText || '').trim();
    const issue = code => findings.push({code, index});
    if (b.width < 24 || b.height < 24) issue('small-target');
    if (b.left < -1 || b.right > width + 1) issue('outside-width');
    const label = (el.getAttribute('aria-labelledby') || '').split(/\s+/)
      .some(id => document.getElementById(id)?.textContent.trim());
    const named = hasText(el) || label || el.getAttribute('aria-label')?.trim() ||
      el.getAttribute("title")?.trim() || el.alt?.trim() ||
      [...(el.labels || [])].some(hasText) ||
      (el.matches('input[type=submit],input[type=reset],input[type=button]') && el.value);
    if (!named) issue('check-name');
    if (/↗\uFE0F?$/.test(text)) arrows.push(index);
  });
  if (arrows.length >= 3) findings.push({code:'repeated-arrow', indices:arrows});
  if (root.scrollWidth > width + 1) findings.push({code:'page-overflow'});
  const clipped = new Set();
  for (const el of document.querySelectorAll('body *')) {
    if (el.clientWidth <= 1 || el.clientHeight <= 1 || !visible(el)) continue;
    const style = getComputedStyle(el);
    if (style.textOverflow === 'ellipsis') continue;
    if (el.scrollWidth > el.clientWidth + 1 &&
        ['hidden','clip'].includes(style.overflowX)) clipped.add(el);
    if (el.parentElement === document.body) {
      const b = el.getBoundingClientRect();
      if ((b.left < -1 || b.right > width + 1) &&
          [root, document.body].some(x => ['hidden','clip'].includes(getComputedStyle(x).overflowX)))
        clipped.add(el);
    }
  }
  if (clipped.size) findings.push({code:'possible-clipping', count:clipped.size});
  return {width, controls:controls.length, findings};
})()
