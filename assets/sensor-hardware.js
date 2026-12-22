(() => {
  for (const group of ['view','board','figadc','figtof','figmcu']) {
    setupTabSet({
      root: document.querySelector('[data-' + group + '-tabs]'),
      buttonSelector: '[data-' + group + '-tab]',
      panelSelector: '[data-' + group + '-panel]',
      dataKey: group + 'Tab'
    });
  }
  const bars = [...document.querySelectorAll('.hw-bars button')];
  const readout = document.querySelector('.hw-chart output');
  const base = Number(bars[0].dataset.sigma);
  bars.forEach(bar => bar.addEventListener('click', () => {
    const sigma = Number(bar.dataset.sigma);
    bars.forEach(el => el.setAttribute('aria-pressed', String(el === bar)));
    const percent = (100 * (base - sigma) / base).toFixed(1);
    readout.textContent = bar.dataset.ms + ' ms  ·  ' + (bar === bars[0] ?
       '비교 기준 σ = ' + base.toFixed(2) + ' count' : '1.024 ms 대비 표준편차 ' + percent + '% 감소');
  }));
})();
