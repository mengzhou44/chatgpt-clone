import { test, expect } from '@playwright/test'

test('chat page loads and displays UI', async ({ page }) => {
  await page.goto('/')

  // Check title
  await expect(page).toHaveTitle('ChatGPT Clone')

  // Check heading
  const heading = page.locator('h1')
  await expect(heading).toContainText('Chat UI (scaffold)')
})

test('can send message and receive reply', async ({ page }) => {
  await page.goto('/')

  // Find input and button
  const input = page.locator('input[placeholder="Say something..."]')
  const sendButton = page.locator('button', { hasText: /Send|Sending/ })

  // Type message
  await input.fill('Hello world')

  // Click send
  await sendButton.click()

  // Wait for reply
  const reply = page.locator('text=Echo: Hello world')
  await expect(reply).toBeVisible()
})

test('send button is disabled when input is empty', async ({ page }) => {
  await page.goto('/')

  const sendButton = page.locator('button', { hasText: /Send|Sending/ })

  // Button should be disabled initially
  await expect(sendButton).toBeDisabled()

  // Type something
  const input = page.locator('input[placeholder="Say something..."]')
  await input.fill('test')

  // Button should be enabled
  await expect(sendButton).toBeEnabled()
})
