import { expect, test, type Page } from '@playwright/test'

const username = process.env.EVAL_TECHNICIAN_USERNAME
const password = process.env.EVAL_TECHNICIAN_PASSWORD

/**
 * Signs in through the login form with the given credentials.
 */
async function signIn(page: Page, user: string, secret: string): Promise<void> {
    await page.goto('/login')
    await page.getByLabel('Username').fill(user)
    await page.getByLabel('Password').fill(secret)
    await page.getByRole('button', { name: 'Sign in' }).click()
}

test.describe('Technician', () => {
    test.skip(!username || !password, 'Set EVAL_TECHNICIAN_USERNAME and EVAL_TECHNICIAN_PASSWORD to run this test.')

    test('logs in and sees the warehouse map', async ({ page }) => {
        await signIn(page, username as string, password as string)

        await expect(page).toHaveURL(/\/warehouse$/)
        await expect(page.getByRole('heading', { level: 1, name: 'Warehouse Map' })).toBeVisible()

        const grid = page.getByTestId('warehouse-grid')
        await expect(grid).toBeVisible()
        await expect(grid.getByRole('button')).toHaveCount(25)

        const transferPoint = page.getByTestId('location-A1')
        await expect(transferPoint).toHaveAttribute('data-status', 'transfer')
        await expect(transferPoint).toContainText('Transfer')

        await expect(page.getByRole('link', { name: 'Load Pallet' })).toBeVisible()
        await expect(page.getByRole('link', { name: 'Users' })).toHaveCount(0)
    })

    test('sees occupancy text labels, not just colours', async ({ page }) => {
        await signIn(page, username as string, password as string)
        await expect(page.getByTestId('warehouse-grid')).toBeVisible()
        await expect(page.getByTestId('location-B1')).toContainText(/Free|Occupied/)
    })
})

test('unauthenticated users are redirected to login', async ({ page }) => {
    await page.goto('/warehouse')
    await expect(page).toHaveURL(/\/login$/)
    await expect(page.getByRole('heading', { name: 'Sign in' })).toBeVisible()
})
