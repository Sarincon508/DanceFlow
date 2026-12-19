import { expect, test } from '@playwright/test'

test('navigates through the core local workflow', async ({ page }) => {
  await page.goto('/')
  await expect(page).toHaveTitle(/Bailando con la Tía/)
  await expect(page.getByRole('heading', { name: '¿Bailamos o qué?' })).toBeVisible()

  await page.getByRole('link', { name: 'Mis coreografías' }).click()
  await expect(page.getByRole('heading', { name: 'Mis coreografías' })).toBeVisible()
  await expect(page.getByText('Todavía no hay coreografías')).toBeVisible()

  await page.getByRole('link', { name: 'Entrenar' }).click()
  await expect(page.getByRole('heading', { name: 'Entrena con la Tía' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Activar cámara' })).toBeVisible()
})

test('switches appearance and exposes local deletion', async ({ page }) => {
  await page.goto('/configuracion')
  await expect(page.getByRole('heading', { name: 'Configuración' })).toBeVisible()
  await expect(page.getByRole('button', { name: /Apariencia/ })).toBeVisible()
  await expect(page.getByRole('button', { name: /Eliminar mis datos/ })).toBeVisible()
})
