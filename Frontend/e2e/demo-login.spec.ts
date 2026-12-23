import { test, expect } from '@playwright/test';

test('login público, sessão local, painel e saída sem API', async ({ page }) => {
  const apiRequests: string[] = [];
  page.on('request', request => {
    if (new URL(request.url()).pathname.startsWith('/api/')) apiRequests.push(request.url());
  });

  await page.goto('/');
  await expect(page).toHaveURL(/\/demo\/login$/);
  await page.getByLabel('E-mail', { exact: true }).fill('demo@stormdesk.dev');
  await page.getByLabel('Senha', { exact: true }).fill('incorreta');
  await page.getByRole('button', { name: 'Entrar', exact: true }).click();
  await expect(page.getByRole('alert')).toBeVisible();
  await page.getByRole('button', { name: 'Preencher dados' }).click();
  await page.getByRole('button', { name: 'Entrar', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Fila de chamados' })).toBeVisible();
  await expect(page.locator('tbody tr')).toHaveCount(7);
  await page.reload();
  await expect(page.getByRole('heading', { name: 'Fila de chamados' })).toBeVisible();
  await page.getByRole('button', { name: 'Sair', exact: true }).click();
  await expect(page).toHaveURL(/\/demo\/login$/);
  await page.goto('/demo');
  await expect(page).toHaveURL(/\/demo\/login$/);
  expect(apiRequests).toEqual([]);
});
