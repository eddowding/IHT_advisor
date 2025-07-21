import { test, expect } from '@playwright/test'
import { HARDCODED_USERS } from '../lib/auth-config'

test.describe('Chat Application E2E Tests', () => {
  test('should login with valid credentials and create a conversation', async ({ page }) => {
    // Go to login page
    await page.goto('/')
    
    // Check that we're on the login page
    await expect(page.locator('h2')).toContainText('Sign in to IHT Chat')
    
    // Use the first hardcoded user for testing
    const testUser = HARDCODED_USERS[0]
    
    // Fill in login form
    await page.fill('input[type="email"]', testUser.email)
    await page.fill('input[type="password"]', testUser.password)
    
    // Submit form
    await page.click('button[type="submit"]')
    
    // Wait for navigation to chat page
    await page.waitForURL('/chat')
    
    // Check that we're on the chat page
    await expect(page.locator('h1')).toContainText('IHT Chat')
    
    // Create a new conversation
    await page.click('button:has-text("New Chat")')
    
    // Wait for conversation to be created
    await page.waitForTimeout(1000)
    
    // Type a message
    const testMessage = 'Hello, this is a test message!'
    await page.fill('input[placeholder="Type a message..."]', testMessage)
    
    // Send the message
    await page.click('button:has(svg)')
    
    // Wait for the message to appear
    await expect(page.locator('text=' + testMessage)).toBeVisible()
    
    // Wait for AI response (this might take a while)
    await page.waitForSelector('.bg-gray-100', { timeout: 30000 })
    
    // Check that we got a response
    const assistantMessages = page.locator('.bg-gray-100')
    await expect(assistantMessages).toHaveCount(1)
    
    // Logout
    await page.click('button:has-text("Logout")')
    
    // Check that we're back on the login page
    await page.waitForURL('/')
    await expect(page.locator('h2')).toContainText('Sign in to IHT Chat')
  })

  test('should reject invalid credentials', async ({ page }) => {
    await page.goto('/')
    
    // Try to login with invalid credentials
    await page.fill('input[type="email"]', 'invalid@example.com')
    await page.fill('input[type="password"]', 'wrongpassword')
    
    await page.click('button[type="submit"]')
    
    // Check for error message
    await expect(page.locator('.bg-red-50')).toContainText('Invalid email or password')
  })

  test('should handle multiple conversations', async ({ page }) => {
    // Login first
    await page.goto('/')
    const testUser = HARDCODED_USERS[1]
    await page.fill('input[type="email"]', testUser.email)
    await page.fill('input[type="password"]', testUser.password)
    await page.click('button[type="submit"]')
    await page.waitForURL('/chat')
    
    // Create first conversation
    await page.click('button:has-text("New Chat")')
    await page.waitForTimeout(500)
    await page.fill('input[placeholder="Type a message..."]', 'First conversation')
    await page.click('button:has(svg)')
    
    // Create second conversation
    await page.click('button:has-text("New Chat")')
    await page.waitForTimeout(500)
    await page.fill('input[placeholder="Type a message..."]', 'Second conversation')
    await page.click('button:has(svg)')
    
    // Check that we have multiple conversations in the list
    const conversationButtons = page.locator('.bg-gray-50 button:has(.truncate)')
    await expect(conversationButtons).toHaveCount(2)
  })
})