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
  { question: 'Can AI write Amazon A+ content?', answer: 'AI can draft module text from your product facts. Give it the approved product details and the question each block should answer. Review every claim, image and required field before submitting in Seller Central.' },
  { question: 'Is Flipkart RPD the same as Amazon A+?', answer: 'Both can present richer product information. The tools, eligibility and approval process differ, so confirm the options available in your Flipkart seller account. Ask for the current template before preparing the final images.' },
  { question: 'Does A+ guarantee a higher search position?', answer: 'No ranking position is guaranteed. Use A+ to answer shopper questions and track conversion alongside traffic and price. Check the listing title and attributes if shoppers struggle to find the product.' },
  { question: 'What image size should I use?', answer: 'Choose the module first and follow the dimensions and file rules displayed in your account. Keep high resolution originals so you can export each required size. Preview each export on a phone to check readability.' },
];

const photo = (file: string, alt: string, caption: string) =>
  `<figure class="aplus-figure"><img src="/sites/goportals/ai-aplus/${file}.webp" alt="${alt}" loading="lazy" decoding="async"><figcaption>${caption}</figcaption></figure>`;

const diagram = (title: string, steps: [string, string][]) =>
  `<figure class="aplus-diagram"><figcaption>${title}</figcaption><ol>${steps.map(([heading, detail], index) =>
    `<li><span aria-hidden="true">0${index + 1}</span><strong>${heading}</strong><p>${detail}</p></li>`).join('')}</ol></figure>`;

const prompts = [
  ['Collect product facts', 'Here are my verified product details: [paste facts]. List the questions a shopper may still have. Mark missing information and avoid adding claims.'],
  ['Group shopper questions', 'Group these reviews, questions and return reasons: [paste]. Identify the five most common concerns and count mentions where possible.'],
  ['Plan the modules', 'Using this fact sheet and these concerns: [paste], plan five content blocks. Give each a purpose, headline and suggested photo.'],
  ['Draft a short block', 'Write a headline and short paragraph for this product feature: [verified facts]. Use clear Indian English and avoid prices, offers and unsupported claims.'],
  ['Prepare a photo brief', 'Plan a photo using this exact product: [description]. Describe the angle, background and lighting. Keep the packaging, colour and quantity accurate.'],
  ['Write image descriptions', 'Write a concise description of each image: [describe images]. Describe what is visible in plain language and follow the character limit shown in the upload field.'],
  ['Check the claims', 'Compare this draft with my fact sheet: [paste both]. Flag unsupported claims, changed quantities, contact details, guarantees and competitor references.'],
];

const promptGuidance = [
  'Start with the packaging, product specification and approved claims. For a 100 g pack, include the weight and whether the chillies are whole. The answer can help you spot missing facts before you write the listing.',
  'Collect questions about one product and remove personal details before sharing them with a tool. If several buyers ask about pack size, make that detail easy to find in the first content block.',
  'Use the questions you collected to decide the order of the blocks. For example, show the whole pack first, then a close view of the product and a photo of how it can be used.',
  'Use this after you have chosen one question to answer. Read the draft for vague words such as “premium” and replace them with a detail you can confirm from the product sheet.',
  'Share the brief with the person taking the photo. Explain what should be visible and which details must stay the same, including the label and the number of items in the pack.',
  'Write a description that would help someone understand the image without seeing it. A phrase such as “whole dried red chillies in a glass bowl” gives a clear picture of the scene.',
  'Review each flagged sentence with the product team. If the draft says “sun dried” and the supplier has not confirmed the drying method, remove that claim until you can verify it.',
];

export const aiAplusArticle = `<div class="aplus-article">
<section id="overview"><h2>What AI can do for A+ content</h2>
<p>Imagine a shopper comparing two packs of whole dried chillies. Both listings show a pack and a price. The shopper still wants to know how large the pods are, what the pack contains and how to use them in a recipe. A good enhanced description answers those questions in a useful order.</p>
<p>Amazon A+ content gives eligible brands a way to explain products through images, text and comparison modules. AI can help sort questions, draft a first version and prepare a photo brief. Start with the actual pack and product specification. A fluent sentence can still contain an incorrect material, quantity or health claim.</p>
${diagram('From product information to a useful listing', [
  ['Verify the facts', 'Collect pack size, ingredients, usage and storage instructions.'],
  ['Find the questions', 'Read reviews and seller questions for recurring doubts.'],
  ['Build the modules', 'Pair each answer with a photo that makes it easier to understand.'],
])}
<h3>Give each image a job</h3>
<p>A close view can show the size and shape of the pods. A serving photo can explain how to use them. When the image and the words answer the same question, shoppers can scan the page and find the detail they need.</p>
<p>For each photo, write down the question it answers. A photo of a serving bowl can show a use for the product, while the pack photo tells the buyer what will arrive. If the serving bowl contains extra ingredients, explain that they are serving suggestions.</p>
${photo('chilli-dal', 'Dal served with two dried red chillies', 'A serving photo illustrates one possible use for whole dried chillies.')}
</section>
<section id="platforms" class="aplus-tint"><h2>Amazon A+ vs Flipkart RPD</h2>
<p>Amazon offers A+ Content to eligible brands through Brand Registry. Flipkart lists Rich Product Description among its Premium Catalogue Services. Check your account or ask Seller Support about availability, pricing and the current submission process.</p>
<div class="aplus-platforms">
<div><h3>Amazon India</h3><p>Eligible brands can use A+ Content Manager to build a page from available modules. Check which products you can apply it to, then prepare the images and text for those products.</p></div>
<div><h3>Flipkart</h3><p>Flipkart offers Rich Product Description through its Premium Catalogue Services. Ask Seller Support what your account can access, what it costs and how to submit the material.</p></div>
</div>
<p>For Amazon, check whether Manage Your Experiments is available for your brand and product before planning a test. For Flipkart, review the reports available in your seller account and choose comparable periods for your review.</p>
<p>Keep one verified product fact sheet for both marketplaces. If the pack contains 100 g, that number should match the listing attributes, image and description on both platforms. Adapt the layout and export files to the requirements shown in each account.</p>
<p>For a catalogue with several sizes, make a separate record for each variant. Include the product identifier and pack size in the file name so the team can attach the right content during submission.</p>
<h3>Prepare the handoff</h3>
<p>Give the designer the approved product name, packaging photos, variant list and the questions buyers ask most often. Include a column for the source of each claim. If a claim has no supporting information, leave it out of the first draft until the product team can confirm it.</p>
<p>A simple spreadsheet works well. Put the product ID in the first column, the approved fact in the next and the source beside it. This gives the reviewer a quick way to check a headline against the label or specification.</p>
</section>
<section id="ranking"><h2>Does A+ improve search ranking?</h2>
<p>There is no guaranteed search position from adding A+ content. Amazon describes A+ as a way to present product features and brand stories. Flipkart describes Rich Product Description as a catalogue service. Neither source promises a particular position in search results.</p>
<p>Keep the title, attributes and ordinary product description accurate. A shopper needs to find the listing before the enhanced description can help them decide. If visits are low, review the listing title, category, availability and advertising alongside the content plan.</p>
<p>For example, a shopper searching for whole dried chillies needs the listing to identify the product form and pack size. Check those fields in the seller dashboard. Then use the enhanced description to explain how the product is used and what the buyer receives.</p>
<aside class="aplus-note"><strong>How to read the result</strong><p>Track visits and orders separately. More orders can come from more traffic, a better conversion rate or both. Record price and stock changes before deciding what the content achieved.</p></aside>
</section>
<section id="images" class="aplus-tint"><h2>Plan images and check sizes</h2>
<p>Choose the module in your seller account before exporting an image. Record the required width, height, file format and size limit shown on the upload screen. Keep a large original and crop a separate copy for each slot.</p>
<div class="aplus-photo-pair">
${photo('chilli-skin', 'Close view of dried chilli skin and stem', 'Detail view — shows the skin and stem.')}
${photo('chilli-bowl', 'Whole dried red chillies in a glass bowl', 'Product view — shows the whole pods.')}
</div>
<h3>Check the mobile crop</h3>
<p>A wide banner can lose important details on a narrow screen. Keep the product near the centre of the frame and preview the module on a phone. Place essential wording in the module text field when available, so it can wrap naturally.</p>
<p>Try looking at the preview without zooming in. Can you read the headline and see the full pack? If a label sits near the edge, make another crop with more space around it. Keep both versions until the preview looks right.</p>
${diagram('Image preparation checklist', [
  ['Choose a slot', 'Copy the dimensions and file limits from the current upload screen.'],
  ['Crop a copy', 'Keep the product and label visible. Preserve the original file.'],
  ['Preview', 'Check readability on desktop and mobile before submitting.'],
])}
<h3>Use accurate product photos</h3>
<p>AI can help clean a background or suggest lighting. Compare the final image with the real pack. Check the colour, shape, quantity and label, and confirm that you have permission to use the photo.</p>
<p>For example, a background edit that adds a second jar could make a single pack look like a bundle. Review the final export against the listing quantity and use descriptive image text for the visible product.</p>
<p>Ask someone familiar with the product to review the image beside the original. They can spot a changed colour or missing label detail that may be difficult to notice after several rounds of editing.</p>
<h3>Make an export list</h3>
<p>For each module, write down the file name, intended product, required dimensions and review status. If the upload screen requests a 970 by 600 pixel image, create an export at that size from the original. Confirm the dimensions in the current module screen before using this example.</p>
<p>Check the export at its display size. Fine print that looks sharp in the design file may be too small on a phone. Move important information into the text field and use the image to show the product detail.</p>
<p>Save the approved export with the module name and product ID. If the team later changes the pack, this makes it easier to find the affected images and prepare replacements.</p>
</section>
<section id="prompts"><h2>Seven prompts for sellers</h2>
<p>Replace the brackets with your own product details. Review the output before publishing and keep the verified fact sheet nearby. Each prompt handles one part of the workflow, so you can check the result before moving on.</p>
<ol class="aplus-prompts">${prompts.map(([title, prompt], index) => `<li><h3>${title}</h3><p>${promptGuidance[index]}</p><p class="aplus-prompt-text"><strong>Prompt</strong> ${prompt}</p></li>`).join('')}</ol>
<p>After drafting, read the copy aloud and check it against the pack. Remove vague phrases that leave the buyer with the same question they had before reading.</p>
<p>Keep the prompts and your approved fact sheet together. When you work on another size or flavour, update the facts first and review the new draft for details carried over from the previous product.</p>
</section>
<section id="example" class="aplus-tint"><h2>A worked product example</h2>
<p>Imagine a listing for a 100 g pack of whole dried red chillies. The fact sheet confirms the pack weight and product form. It does not confirm a heat rating or drying method, so those claims stay out of the draft.</p>
${photo('chilli-hero', 'Dried red chillies laid out with their stems', 'An overview shows the product form and provides a reference for the detail images.')}
<h3>Show the product, then its use</h3>
<p>Start with the pack and its contents. Follow with a close view of the pods and a cooking example. A headline such as “Whole chillies for tadka” is useful when the product is suitable for that use. The supporting sentence can explain how the buyer might prepare them.</p>
<p>Think about what the shopper learns from each block. The pack photo answers how much they will receive. The close view shows the form of the chilli, and the cooking photo gives context for using it at home.</p>
<div class="aplus-copy-example"><div><strong>Generic draft</strong><p>Premium quality chillies for every dish.</p></div><div><strong>More useful draft</strong><p>Whole dried chillies for tempering dal. Fry briefly in hot oil or ghee before adding the cooked dal.</p></div></div>
<p>The second draft names a preparation and gives the shopper a practical next step. Check the preparation advice with the product team before publishing it.</p>
<h3>Plan the reading order</h3>
<p>For this example, the first block introduces the whole pods. The next shows their size beside a familiar kitchen utensil if the photo accurately reflects the pack. A serving block can then show the tempering step. Finish with storage guidance taken from the label.</p>
<p>Write a short headline for each block and give the designer a photo reference. If two blocks answer the same question, combine them. Leave space for the product to remain visible when the module is viewed on a smaller screen.</p>
<p>Review the sequence from top to bottom as a shopper would. If the storage instructions appear before the buyer has seen the product, move them later. Put the details needed to choose the item near the beginning.</p>
${photo('chilli-powder', 'Ground red chilli in a ceramic jar', 'A separate powder variant can be compared with whole pods when both are in the catalogue.')}
<p>Only compare variants that actually exist in your catalogue. If you sell whole and ground versions, explain the difference in preparation and pack size using verified details.</p>
</section>
<section id="publish"><h2>Upload and review your content</h2>
<h3>Amazon India</h3>
<p>Open A+ Content Manager in Seller Central, check eligible products and select the available modules. Add images and text, complete the required fields and preview the page. Apply the content to the correct ASINs before submitting for review.</p>
<p>Keep the approved version with its date and product identifiers. If you update the pack later, use that record to find every module that mentions the old quantity or shows the old label.</p>
<p>When several products share a page, review the list of selected ASINs carefully. A 100 g image attached to a 200 g product can confuse buyers even if the rest of the description is correct.</p>
<h3>Flipkart</h3>
<p>Ask Seller Support about Rich Product Description and the options available for your catalogue. Confirm the current template, costs and who uploads the content. Keep a copy of the approved text and images for future updates.</p>
<p>If content is rejected, read the reason in your account. Correct the specific claims, image or formatting issue and submit the revised version.</p>
<p>Save the support response with your project files. It can help the team prepare the next submission and clarify which image sizes or service charges applied when the work was requested.</p>
<h3>Check the live page</h3>
<p>After approval, open each affected product page and confirm that the right version appears. Check the selected colour or size and review the mobile view. Record the date the content became visible so your measurement period starts from the live update.</p>
<p>If the page still shows an older version, check the submission status and product selection in your account. Keep a screenshot of the live page and the approved version if you need to contact support.</p>
</section>
<section id="measure" class="aplus-tint"><h2>Measure the result</h2>
<p>Record visits, orders and conversion before changing the page. Conversion rate is orders divided by visits, multiplied by 100. For example, 50 orders from 1,000 visits is 5%.</p>
<figure class="aplus-chart"><figcaption>Illustrative conversion comparison</figcaption>
<div><span>Before</span><i style="--bar: 62.5%"></i><strong>5%</strong></div>
<div><span>After</span><i style="--bar: 75%"></i><strong>6%</strong></div>
<p>Example only. With 1,000 visits in each period, 50 and 60 orders produce these rates.</p></figure>
<p>Amazon offers Manage Your Experiments for eligible brands and content. Where a controlled test is unavailable, compare similar periods and note changes in price, advertising, stock and promotions. A short change in sales can reflect any of these factors.</p>
<h3>Review returns and questions</h3>
<p>Look for repeated questions about size, material or pack quantity after publishing. If a question keeps appearing, improve the relevant module and track whether the pattern changes over time. Keep a record of the change so the next review has a clear starting point.</p>
<p>For a fair comparison, use the same product and similar dates. Note stock outages and sale periods in the report. If orders rise from 50 to 60 while visits also rise, calculate both conversion rates before attributing the increase to the new content.</p>
<p>For example, 60 orders from 1,200 visits is still a 5% conversion rate. The extra orders came with extra visits. Write down both figures when you share the result with your team.</p>
</section>
<section id="mistakes"><h2>Checks before submission</h2>
<p>Use this list for the final review. Ask the person who knows the product to check the facts, then have the person preparing the files confirm the image dimensions and selected products.</p>
<ul class="aplus-checks"><li>Match every product claim to your fact sheet.</li><li>Check image dimensions and preview the mobile layout.</li><li>Remove unsupported superlatives, offers and contact details.</li><li>Confirm the correct product variants and image rights.</li><li>Review text for spelling and readable contrast.</li><li>Keep a record of the version and submission date.</li></ul>
<p>GoPortals can help review your listing and identify which shopper questions need clearer content. <a href="/contact/">Get a free audit</a> or explore our <a href="/services/listing/">listing and approvals support</a>.</p>
</section>
<section id="questions" class="aplus-tint"><h2>Common seller questions</h2>
<p>These questions cover the decisions sellers usually face while preparing content. Open each answer for a starting point and check the relevant seller screen for the rules that apply to your account.</p>
${aiAplusFaqs.map(({ question, answer }) => `<details><summary>${question}</summary><p>${answer}</p></details>`).join('')}
</section>
<section id="sources"><h2>Sources and image credits</h2>
<p>The marketplace guides below explain the available content tools. Use them to check the current options before your team prepares files or budgets for a service.</p>
<ul><li><a href="https://sell.amazon.in/seller-blog/amazon-a-plus-content">Amazon India A+ Content guide</a></li>
<li><a href="https://sell.amazon.in/brand-registry">Amazon India Brand Registry and experiments</a></li>
<li><a href="https://seller.flipkart.com/grow">Flipkart Premium Catalogue Services</a></li></ul>
<p>The illustrative chilli photographs were supplied in the reference article, which credits photographers on Unsplash and Pexels. Product examples are educational and do not represent a client result. Check your seller panel for current requirements.</p></section>
</div>`;
