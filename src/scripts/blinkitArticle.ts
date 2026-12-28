const checklist = document.querySelector<HTMLFormElement>('#gpCheck');
if (checklist) {
  const boxes = [...checklist.querySelectorAll<HTMLInputElement>('input[type="checkbox"]')];
  const update = () => {
    const missing = boxes.filter((box) => !box.checked).map((box) => box.value);
    const count = boxes.length - missing.length;
    const countNode = document.getElementById('gpN');
    const textNode = document.getElementById('gpT');
    const link = document.querySelector<HTMLAnchorElement>('#gpWa');
    if (countNode) countNode.textContent = `${count} of ${boxes.length}`;
    if (textNode) textNode.textContent = count === boxes.length
      ? 'ready. Check that every name matches, then apply.'
      : 'ready. Skip the lines that do not apply to you.';
    const message = 'Hi GoPortals, I want help with Blinkit onboarding. '
      + (count ? `I have ${count} of ${boxes.length} items ready. ` : '')
      + (count && missing.length ? `Not ticked: ${missing.join(', ')}.` : '');
    if (link) link.href = 'https://wa.me/918505027350?text=' + encodeURIComponent(message.trim());
  };
  checklist.addEventListener('change', update);
  checklist.addEventListener('submit', (event) => event.preventDefault());
  update();
}

const calculator = document.querySelector<HTMLFormElement>('#gpCalc');
if (calculator) {
  const update = () => {
    const value = (name: string) => {
      const input = calculator.elements.namedItem(name);
      return input instanceof HTMLInputElement && input.checkValidity() ? input.valueAsNumber : NaN;
    };
    const [mrp, gst, margin, cost, freight, ads] = ['mrp', 'gst', 'mar', 'cost', 'frt', 'ads'].map(value);
    const valid = [mrp, gst, margin, cost, freight, ads].every(Number.isFinite);
    const set = (id: string, text: string) => {
      const node = document.getElementById(id);
      if (node) node.textContent = text;
    };
    if (!valid) {
      ['cP', 'cA', 'cC', 'cL'].forEach((id) => set(id, '–'));
      set('cM', 'Fill every box with a valid number');
      return;
    }
    const price = mrp * (1 - margin / 100) / (1 + gst / 100);
    const adCost = price * ads / 100;
    const costs = cost + freight;
    const left = price - adCost - costs;
    const rupees = (amount: number) => `${amount < 0 ? '−' : ''}₹${Math.abs(amount).toFixed(2)}`;
    set('cP', rupees(price));
    set('cA', rupees(adCost));
    set('cC', rupees(costs));
    set('cL', rupees(left));
    set('cM', left < 0 ? 'lost on each unit, before your overheads' : 'left for each unit, before your overheads');
  };
  calculator.addEventListener('input', update);
  calculator.addEventListener('submit', (event) => event.preventDefault());
  update();
}
