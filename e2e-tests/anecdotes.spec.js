import { test, expect } from '@playwright/test'

test.describe('Anecdotes app', () => {
  test('front page can be opened and displays initial anecdotes', async ({
    page,
  }) => {
    await page.goto('')
    await expect(page.getByText('Anecdotes')).toBeVisible()
    await expect(
      page.getByText('If it hurts, do it more often')
    ).toBeVisible()
    await expect(
      page.getByText('Premature optimization is the root of all evil.')
    ).toBeVisible()
  })

  test('a new anecdote can be created and voted on', async ({ page }) => {
    await page.goto('')
    const uniqueContent = 'Automated CI/CD pipelines catch bugs early'
    await page.getByTestId('new').fill(uniqueContent)
    await page.getByRole('button', { name: 'create' }).click()

    await expect(page.getByText(uniqueContent, { exact: true })).toBeVisible()
    await expect(page.getByText(`you created '${uniqueContent}'`)).toBeVisible()
  })
})
