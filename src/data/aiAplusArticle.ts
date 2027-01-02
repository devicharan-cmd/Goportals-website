export const aiAplusToc = [
  { id: 'overview', title: 'What AI can do for A+ content' },
  { id: 'platforms', title: 'Amazon A+ vs Flipkart RPD' },
  { id: 'ranking', title: 'Does A+ improve search ranking?' },
  { id: 'images', title: 'Plan images and check sizes' },
  { id: 'prompts', title: 'Seven prompts for sellers' },
  { id: 'example', title: 'A worked product example' },
  { id: 'publish', title: 'Upload and review your content' },
  { id: 'measure', title: 'Measure the result' },
  { id: 'mistakes', title: 'Checks before submission' },
  { id: 'questions', title: 'Common seller questions' },
  { id: 'sources', title: 'Sources and image credits' },
];

export const aiAplusFaqs = [
  { question: 'Can AI write Amazon A+ content?', answer: 'AI can help draft module text from your product facts. Review every claim, image and required field before submitting in Seller Central.' },
  { question: 'Is Flipkart RPD the same as Amazon A+?', answer: 'Both can present richer product information. The tools, eligibility and approval process differ, so confirm the options available in your Flipkart seller account.' },
  { question: 'Does A+ guarantee a higher search position?', answer: 'No ranking position is guaranteed. Use A+ to answer shopper questions and track conversion alongside traffic and price.' },
  { question: 'What image size should I use?', answer: 'Choose the module first and follow the dimensions and file rules displayed in your account. Keep high resolution originals so you can export each required size.' },
];

const photo = (file: string, alt: string, caption: string) =>
  `<figure class="aplus-figure"><img src="/sites/goportals/ai-aplus/${file}.webp" alt="${alt}" loading="lazy" decoding="async"><figcaption>${caption}</figcaption></figure>`;

const prompts = [
  ['Collect product facts', 'Here are my verified product details: [paste facts]. List the questions a shopper may still have. Mark missing information and avoid adding claims.'],
  ['Group shopper questions', 'Group these reviews, questions and return reasons: [paste]. Identify the five most common concerns and count mentions where possible.'],
  ['Plan the modules', 'Using this fact sheet and these concerns: [paste], plan five content blocks. Give each a purpose, headline and suggested photo.'],
  ['Draft a short block', 'Write a headline and short paragraph for this product feature: [verified facts]. Use clear Indian English and avoid prices, offers and unsupported claims.'],
  ['Prepare a photo brief', 'Plan a photo using this exact product: [description]. Describe the angle, background and lighting. Keep the packaging, colour and quantity accurate.'],
  ['Write image descriptions', 'Write a concise description of each image: [describe images]. Describe what is visible in plain language and follow the character limit shown in the upload field.'],
  ['Check the claims', 'Compare this draft with my fact sheet: [paste both]. Flag unsupported claims, changed quantities, contact details, guarantees and competitor references.'],
];

export const aiAplusArticle = `<div class="aplus-article">
<section id="overview"><h2>What AI can do for A+ content</h2>
<p>Amazon A+ content gives eligible brand owners a way to explain products through images, text and comparison modules. A shopper who opens a listing may still need to know how the product works, what comes in the pack or which variation suits them.</p>
<p>AI can help sort questions, draft a first version and prepare a photo brief. Give it information from the actual pack and product specification. A fluent sentence can still contain an incorrect material, quantity or health claim.</p>
<h3>Start with a real shopper question</h3>
<p>For a pack of dried chillies, a shopper might want to see the size of the whole pods or understand how to use them in dal. A close photo and a short explanation can answer those questions. The example here is illustrative and does not represent a GoPortals client.</p>
${photo('chilli-dal', 'Dal served with two dried red chillies', 'A usage photo can show how the product fits into a meal.')}
</section>
<section id="platforms"><h2>Amazon A+ vs Flipkart RPD</h2>
<p>Amazon offers A+ Content to eligible brands through Brand Registry. Flipkart lists Rich Product Description among its Premium Catalogue Services. Check your account or ask Seller Support about availability, pricing and the current submission process.</p>
<div class="blog-table-wrap"><table><thead><tr><th>Consideration</th><th>Amazon India</th><th>Flipkart</th></tr></thead><tbody>
<tr><th>Content</th><td>A+ modules with text and images</td><td>Rich Product Description as a catalogue service</td></tr>
<tr><th>Access</th><td>Check Brand Registry and eligible ASINs</td><td>Confirm account access with Seller Support</td></tr>
<tr><th>Preparation</th><td>Choose available modules in A+ Content Manager</td><td>Request the current template and file requirements</td></tr>
<tr><th>Measurement</th><td>Use Manage Your Experiments when eligible</td><td>Compare similar periods using available seller reports</td></tr>
</tbody></table></div>
<p>Keep one verified product fact sheet for both marketplaces. Adapt the layout and upload files to each platform, since the same image dimensions and review rules may not apply.</p></section>
<section id="ranking"><h2>Does A+ improve search ranking?</h2>
<p>There is no guaranteed search position from adding A+ content. Amazon describes A+ as a way to present product features and brand stories. Flipkart describes Rich Product Description as a catalogue service. Neither source promises a particular position in search results.</p>
<p>Keep the title, attributes and ordinary product description accurate. A shopper needs to find the listing before the enhanced description can help them decide. Track visits and orders separately so a change in traffic does not look like a change in conversion.</p></section>
<section id="images"><h2>Plan images and check sizes</h2>
<p>Choose the module in your seller account before exporting an image. Record the required width, height, file format and size limit shown on the upload screen. Keep a large original and crop a separate copy for each slot.</p>
${photo('chilli-skin', 'Close view of dried chilli skin and stem', 'A close view helps explain texture and shape.')}
<h3>Check the mobile crop</h3>
<p>Leave room around the product and keep essential words in the module text field where possible. Preview the page on a phone. If a label becomes unreadable, shorten the wording or use another image with a clearer focal point.</p>
<h3>Use accurate product photos</h3>
<p>AI can help clean a background or suggest lighting. Compare the final image with the real pack. Check the colour, shape, quantity and label, and confirm that you have permission to use the photo.</p>
${photo('chilli-bowl', 'Whole dried red chillies in a glass bowl', 'Use a clear product view to show what the buyer receives.')}
</section>
<section id="prompts"><h2>Seven prompts for sellers</h2>
<p>Replace the brackets with your own product details. Review the output before publishing and keep the verified fact sheet nearby.</p>
<ol class="aplus-prompts">${prompts.map(([title, prompt]) => `<li><h3>${title}</h3><p>${prompt}</p></li>`).join('')}</ol></section>
<section id="example"><h2>A worked product example</h2>
<p>Imagine a listing for a 100 g pack of whole dried red chillies. The fact sheet confirms the pack weight and product form. It does not confirm a heat rating or drying method, so those claims stay out of the draft.</p>
${photo('chilli-hero', 'Dried red chillies laid out with their stems', 'A clear overview lets shoppers see the product form before reading the details.')}
<h3>Show the product, then its use</h3>
<p>Start with the pack and its contents. Follow with a close view of the pods and a cooking example. A headline such as “Whole chillies for tadka” is useful when the product is suitable for that use.</p>
${photo('chilli-powder', 'Ground red chilli in a ceramic jar', 'A comparison can help distinguish whole chillies from ground powder.')}
<p>Only compare variants that actually exist in your catalogue. If you sell whole and ground versions, explain the difference in preparation and pack size using verified details.</p></section>
<section id="publish"><h2>Upload and review your content</h2>
<h3>Amazon India</h3>
<p>Open A+ Content Manager in Seller Central, check eligible products and select the available modules. Add images and text, complete the required fields and preview the page. Apply the content to the correct ASINs before submitting for review.</p>
<h3>Flipkart</h3>
<p>Ask Seller Support about Rich Product Description and the options available for your catalogue. Confirm the current template, costs and who uploads the content. Keep a copy of the approved text and images for future updates.</p>
<p>If content is rejected, read the reason in your account. Correct the specific claims, image or formatting issue and submit the revised version.</p></section>
<section id="measure"><h2>Measure the result</h2>
<p>Record visits, orders and conversion before changing the page. Conversion rate is orders divided by visits, multiplied by 100. For example, 50 orders from 1,000 visits is 5%.</p>
<p>Amazon offers Manage Your Experiments for eligible brands and content. Where a controlled test is unavailable, compare similar periods and note changes in price, advertising, stock and promotions. A short change in sales can reflect any of these factors.</p>
<h3>Review returns and questions</h3>
<p>Look for repeated questions about size, material or pack quantity after publishing. If a question keeps appearing, improve the relevant module and track whether the pattern changes over time.</p></section>
<section id="mistakes"><h2>Checks before submission</h2>
<ul><li>Match every product claim to your fact sheet.</li><li>Check image dimensions and preview the mobile layout.</li><li>Remove unsupported superlatives, offers and contact details.</li><li>Confirm the correct product variants and image rights.</li><li>Review text for spelling and readable contrast.</li><li>Keep a record of the version and submission date.</li></ul>
<p>GoPortals can help review your listing and identify which shopper questions need clearer content. <a href="/contact/">Get a free audit</a> or explore our <a href="/services/listing/">listing and approvals support</a>.</p></section>
<section id="questions"><h2>Common seller questions</h2>
${aiAplusFaqs.map(({ question, answer }) => `<details><summary>${question}</summary><p>${answer}</p></details>`).join('')}</section>
<section id="sources"><h2>Sources and image credits</h2>
<ul><li><a href="https://sell.amazon.in/seller-blog/amazon-a-plus-content">Amazon India A+ Content guide</a></li>
<li><a href="https://sell.amazon.in/brand-registry">Amazon India Brand Registry and experiments</a></li>
<li><a href="https://seller.flipkart.com/grow">Flipkart Premium Catalogue Services</a></li></ul>
<p>The illustrative chilli photographs were supplied in the reference article, which credits photographers on Unsplash and Pexels. Product examples are educational and do not represent a client result. Check your seller panel for current requirements.</p></section>
</div>`;
