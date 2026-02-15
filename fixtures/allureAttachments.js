function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

export async function attachStepScreenshot(page, testInfo, stepName, data = {}) {
  const prettyData = JSON.stringify(data, null, 2);
  const html = `
    <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; margin: 24px; background: #f4f6f8; color: #1f2937; }
          h1 { font-size: 24px; margin-bottom: 12px; }
          p { margin: 0 0 12px 0; color: #4b5563; }
          pre { background: #111827; color: #f9fafb; padding: 16px; border-radius: 8px; overflow: auto; }
        </style>
      </head>
      <body>
        <h1>${escapeHtml(stepName)}</h1>
        <p>${new Date().toISOString()}</p>
        <pre>${escapeHtml(prettyData)}</pre>
      </body>
    </html>
  `;

  await page.setViewportSize({ width: 1280, height: 720 });
  await page.setContent(html);
  const image = await page.screenshot({ fullPage: true });

  await testInfo.attach(`${stepName}-screenshot`, {
    body: image,
    contentType: 'image/png'
  });

  await testInfo.attach(`${stepName}-data`, {
    body: Buffer.from(prettyData),
    contentType: 'application/json'
  });
}
