import { expect, test } from '@playwright/test';

const routes = ['/', '/profile/', '/research/', '/publications/', '/cv/', '/mentorship/'];

for (const route of routes) {
  test(`${route} renders without overflow or console errors`, async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text());
    });
    await page.goto(route);
    await page.waitForLoadState('networkidle');
    await expect(page.locator('h1')).toHaveCount(1);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
    expect(overflow).toBe(false);
    expect(errors).toEqual([]);
  });
}

test('publication routes expose verified status and official links', async ({ page }) => {
  await page.goto('/publications/2026-icpr-fed-ccg-osteosarcoma/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Client Communication Graphs');
  await expect(page.getByText('Published', { exact: true }).first()).toBeVisible();
  await expect(page.getByRole('link', { name: 'View publication' })).toHaveAttribute('href', /springer\.com/);
});

test('Swin-MSEG-Pro is selected and exposes its verified publisher record', async ({ page }) => {
  await page.goto('/');
  const selected = page.locator('#publications');
  await expect(selected.getByRole('link', { name: /Swin-MSEG-Pro: Uncertainty-aware boundary-focused/i })).toBeVisible();

  await page.goto('/publications/swin-mseg-pro-array/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Swin-MSEG-Pro');
  await expect(page.getByText('My contribution', { exact: true }).first()).toBeVisible();
  await expect(page.getByText('Q1', { exact: false }).first()).toBeVisible();
  await expect(page.getByText('10.1016/j.array.2026.101265', { exact: true })).toBeVisible();
  await expect(page.getByRole('link', { name: 'View publication' })).toHaveAttribute('href', /sciencedirect\.com\/science\/article\/pii\/S2590005626005886/);
});

test('author-confirmed conference records remain in press without fabricated DOI metadata', async ({ page }) => {
  await page.goto('/publications/');
  await page.getByRole('button', { name: /Accepted \/ in press 4/i }).click();
  const ledger = page.locator('#publication-records');
  await expect(ledger.locator('[data-publication-record]:visible .status.in-press')).toHaveCount(4);
  await expect(ledger.getByRole('link', { name: /GesturePolypSeg/i })).toBeVisible();
  await expect(ledger.locator('[data-publication-record]:visible a[href*="doi.org"]')).toHaveCount(0);
  await expect(page).toHaveURL(/status=in-press-conference/);
});

test('three public preprints keep their journal lifecycle status', async ({ page }) => {
  await page.goto('/publications/?status=public-preprint');
  const visiblePreprints = page.locator('[data-publication-record]:visible');
  await expect(visiblePreprints).toHaveCount(3);
  await expect(visiblePreprints.locator('.status.submitted')).toHaveCount(1);
  await expect(visiblePreprints.locator('.status.under-review')).toHaveCount(2);

  const records = [
    { route: '/publications/fedhisto-past-arxiv-2026/', status: 'Submitted', url: 'https://arxiv.org/abs/2609.31150' },
    { route: '/publications/prerequisite-aware-learning-path-recommendation/', status: 'Under review', url: 'https://arxiv.org/abs/2611.09345' },
    { route: '/publications/diffusionref-imu/', status: 'Under review', url: 'https://arxiv.org/abs/2611.09323' },
  ];
  for (const record of records) {
    await page.goto(record.route);
    await expect(page.getByText(record.status, { exact: true }).first()).toBeVisible();
    await expect(page.getByText('Public preprint', { exact: true }).first()).toBeVisible();
    await expect(page.getByRole('link', { name: 'Read public preprint' })).toHaveAttribute('href', record.url);
  }
});

test('homepage exposes the portrait, profile links, and a compact structure', async ({ page }) => {
  await page.goto('/');
  const avatar = page.locator('.wordmark-avatar img');
  await expect(avatar).toBeVisible();
  await expect.poll(() => avatar.evaluate((image) => (image as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  await expect(page.locator('link[rel="icon"]')).toHaveAttribute('href', '/mm-golam-hafiz-avatar.png');
  await expect(page.locator('.profile-portrait img')).toBeVisible();
  await expect(page.getByRole('link', { name: /ResearchGate/i }).first()).toHaveAttribute('href', /researchgate\.net\/profile\/Mm-Hafiz/);
  await expect(page.getByRole('link', { name: 'View full profile', exact: true })).toHaveAttribute('href', '/profile/');
  await expect(page.locator('.profile-affiliation').getByText('Research Assistant (AI/ML)', { exact: true })).toBeVisible();
  await expect(page.locator('.architecture-gallery')).toHaveCount(0);
});

test('profile organizes collaborators and the original CONMEDIA presenter certificate', async ({ page, request }) => {
  await page.goto('/profile/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Profile & collaborators.');

  const academicPath = page.locator('#academic-path');
  await expect(academicPath.getByRole('heading', { name: 'Research Assistant (AI/ML)', exact: true })).toBeVisible();
  await expect(academicPath.getByText('Feb 2026 — present', { exact: true })).toBeVisible();
  await expect(academicPath.getByText('AI/ML Research Intern', { exact: true })).toHaveCount(0);

  const cards = page.locator('.collaborator-card');
  await expect(cards).toHaveCount(6);
  await expect(page.getByText(/shared papers?/i)).toHaveCount(0);

  const aliMoni = cards.filter({ hasText: 'Prof. Mohammad Ali Moni' });
  await expect(aliMoni.getByRole('link', { name: 'Scholar', exact: true })).toHaveAttribute('href', /user=JnwcUwkAAAAJ/);
  await expect(aliMoni.getByRole('link', { name: 'ResearchGate', exact: true })).toHaveAttribute('href', /Mohammad-Ali-Moni/);
  await expect(aliMoni.locator('.collaborator-portrait')).toHaveCSS('object-position', '50% 0%');

  const dipta = cards.filter({ hasText: 'Dipta Justin Gomes' });
  await expect(dipta.locator('.collaborator-portrait')).toHaveCSS('object-position', '50% 0%');

  const rakibul = cards.filter({ hasText: 'Md. Rakibul Islam' });
  await expect(rakibul.getByText('Doctoral Student', { exact: true })).toBeVisible();
  await expect(rakibul.getByRole('link', { name: 'University', exact: true })).toHaveAttribute('href', /es\.mdu\.se\/staff\/4861/);

  const muhtasim = cards.filter({ hasText: 'Muhammad Muhtasim Shahriar' });
  await expect(muhtasim.getByText('Research Intern', { exact: true })).toBeVisible();
  await expect(muhtasim.getByText('NeuronTree.AI', { exact: true })).toBeVisible();

  for (const portrait of await page.locator('.collaborator-portrait').all()) {
    await portrait.scrollIntoViewIfNeeded();
    await expect(portrait).toBeVisible();
    await expect.poll(() => portrait.evaluate((image) => (image as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  }

  const researchCertificate = page.locator('.research-certificate-figure');
  await researchCertificate.scrollIntoViewIfNeeded();
  await expect(researchCertificate.getByRole('img')).toBeVisible();
  await expect.poll(() => researchCertificate.getByRole('img').evaluate((image) => (image as HTMLImageElement).naturalWidth)).toBe(960);
  await expect(page.getByRole('heading', { name: 'Research Assistant (AI/ML).', exact: true })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Open Signed Certificate', exact: true })).toHaveAttribute('href', '/documents/mm-golam-hafiz-research-experience-certificate.pdf');

  const researchCertificateResponse = await request.get('/documents/mm-golam-hafiz-research-experience-certificate.pdf');
  expect(researchCertificateResponse.status()).toBe(200);
  expect(researchCertificateResponse.headers()['content-type']).toContain('application/pdf');
  expect((await researchCertificateResponse.body()).byteLength).toBe(897_912);

  const certificate = page.locator('.recognition-section .certificate-figure img');
  await expect(certificate).toBeVisible();
  await expect(certificate).toHaveAttribute('src', '/certificates/conmedia-2025-presenter-certificate.jpg');
  await expect.poll(() => certificate.evaluate((image) => (image as HTMLImageElement).naturalWidth)).toBe(3510);
  await expect(page.getByText('#1571204824', { exact: true })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Open Full Certificate', exact: true })).toHaveAttribute('target', '_blank');

  const response = await request.get('/certificates/conmedia-2025-presenter-certificate.jpg');
  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toContain('image/jpeg');
  expect((await response.body()).byteLength).toBe(1_550_519);
});

test('CV links open the public three-page PDF in a new tab', async ({ page, request }) => {
  await page.goto('/');
  const headerCv = page.getByRole('link', { name: 'CV', exact: true });
  const homeCv = page.getByRole('link', { name: 'Open CV (PDF)', exact: true });
  for (const link of [headerCv, homeCv]) {
    await expect(link).toHaveAttribute('href', '/documents/mm-golam-hafiz-academic-cv.pdf');
    await expect(link).toHaveAttribute('target', '_blank');
    await expect(link).toHaveAttribute('rel', /noopener/);
  }
  const response = await request.get('/documents/mm-golam-hafiz-academic-cv.pdf');
  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toContain('application/pdf');
  const body = await response.body();
  expect(body.subarray(0, 4).toString()).toBe('%PDF');
  expect(body.byteLength).toBeGreaterThan(10_000);
});

test('architecture figures stay in the research gallery and open an accessible dialog', async ({ page }) => {
  await page.goto('/research/');
  await page.locator('.architecture-disclosure > summary').click();
  const stages = page.locator('.figure-expand');
  await expect(stages).toHaveCount(4);
  await stages.last().click();
  const dialog = page.getByRole('dialog', { name: /Swin-UNet nuclei segmentation pipeline/i });
  await expect(dialog).toBeVisible();
  await dialog.getByRole('button', { name: /Close Swin-UNet/i }).click();
  await expect(dialog).not.toBeVisible();
});

test('review-stage metadata is public while confidential content stays absent', async ({ page }) => {
  await page.goto('/publications/?status=under-review');
  let visible = page.locator('[data-publication-record]:visible');
  await expect(visible).toHaveCount(4);
  for (const title of ['DiffBiz-Guard', 'Prerequisite-Aware', 'DiffusionRef-IMU', 'Learning When to Verify']) {
    await expect(visible.getByText(title, { exact: false }).first()).toBeVisible();
  }
  const openReviewLink = visible.getByRole('link', { name: 'OpenReview', exact: true });
  await expect(openReviewLink).toHaveAttribute('href', 'https://openreview.net/forum?id=ZVPqkmgsas');
  await expect(openReviewLink).toHaveAttribute('target', '_blank');

  await page.goto('/publications/?status=submitted-journal');
  visible = page.locator('[data-publication-record]:visible');
  await expect(visible).toHaveCount(2);
  await expect(visible.getByText('FedHisto-PAST', { exact: false }).first()).toBeVisible();
  await expect(visible.getByText('Controlled Decomposition of VSS Depth', { exact: false }).first()).toBeVisible();

  for (const route of routes) {
    await page.goto(route);
    const body = await page.locator('body').innerText();
    expect(body).not.toContain('reviewer comments');
  }
});

test('current research uses exact titles and lifecycle statuses', async ({ page }) => {
  await page.goto('/');
  const currentResearch = page.locator('.current-research-section');
  await expect(currentResearch.locator('.current-research-card')).toHaveCount(3);
  await expect(currentResearch.getByText('Separating Voxel Ranking and Predicted Volume in Multigrid Liver CT Segmentation', { exact: true })).toBeVisible();
  await expect(currentResearch.getByText('FedRASP: Reconstruction-Quality-Guided Stain Perturbation and Robust Paired Learning for Federated Colorectal Histopathology Classification', { exact: true })).toBeVisible();
  await expect(currentResearch.getByText('Beyond Confidence: Gene-Level Omission-Aware Reliability Estimation for Cancer Drug Perturbation Prediction with CellGemma', { exact: true })).toBeVisible();
  await expect(currentResearch.getByText('Manuscript in Preparation', { exact: true })).toHaveCount(2);
  await expect(currentResearch.getByText('Research Ongoing', { exact: true })).toHaveCount(1);
});

test('research guidance contact opens a prefilled academic inquiry', async ({ page }) => {
  await page.goto('/mentorship/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Research Supervision & Collaboration');
  await expect(page.getByText('A preliminary research proposal and foundational technical knowledge are required.', { exact: true })).toBeVisible();
  const contact = page.getByRole('link', { name: 'Contact for Research Guidance', exact: true });
  const href = await contact.getAttribute('href');
  expect(href).toContain('mailto:rafihafiz2016@gmail.com');
  expect(decodeURIComponent(href ?? '')).toContain('subject=Research Supervision and Collaboration Inquiry');
  expect(decodeURIComponent(href ?? '')).toContain('Full Name:');
  expect(decodeURIComponent(href ?? '')).toContain('Type of Research Guidance Required:');
});
