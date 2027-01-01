const category = document.getElementById('gq-cat') as HTMLSelectElement | null;
const city = document.getElementById('gq-city') as HTMLSelectElement | null;
const answer = document.getElementById('gq-a');
const next = document.getElementById('gq-n');
const reason = document.getElementById('gq-w');

if (category && city && answer && next && reason) {
  const second: Record<string, string> = {
    snack: 'Instamart',
    gourmet: 'Flipkart Minutes',
    beauty: 'Flipkart Minutes',
    pet: 'Flipkart Minutes',
    elec: 'Flipkart Minutes',
  };

  function pick(): [string, string, string] {
    const kind = category!.value;
    const place = city!.value;
    const metro = place === 'ncr' || place === 'metro';
    if (kind === 'fashion') return ['Marketplaces first', 'Test one or two basics later.', 'Fashion needs sizes and choice. Quick delivery apps are still a weak fit for a full range.'];
    if (metro && kind === 'health') return ['Instamart', 'Then add Blinkit.', 'Swiggy says protein orders rose almost 50% in 2026, and about 1 in 5 orders had an organic product.'];
    if (metro) return ['Blinkit', kind === 'home' ? 'Add a second only after 30 good days.' : 'Then add ' + second[kind] + '.', place === 'ncr' ? 'It has the most stores, and its widest range is in Delhi NCR.' : 'It has the most stores, and most pincodes in its top eight cities are already covered.'];
    if (kind === 'home') return ['Flipkart Minutes', 'Test one product, not the range.', 'Slower items need a wide shelf, and small cities have a shorter one. Check your pincode first.'];
    if (place === 't2') return ['Flipkart Minutes', kind === 'health' ? 'Then ask Instamart about your city.' : 'Then ask Blinkit about your city.', 'It is in 150+ cities, and its smaller-city customers grew nearly 25 times in a year. Confirm your buyers’ pincodes first.'];
    return ['Flipkart Minutes', 'Only if it serves the pincode.', 'Open the app with a local address. If nothing is live there, stay on marketplaces for now.'];
  }

  function render() {
    const result = pick();
    answer!.textContent = result[0];
    next!.textContent = result[1];
    reason!.textContent = result[2];
  }

  category.addEventListener('change', render);
  city.addEventListener('change', render);
  render();
}
