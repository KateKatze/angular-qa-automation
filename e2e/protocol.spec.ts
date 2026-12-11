import { test, expect } from '@playwright/test';

test.beforeEach(async({page})=>{
    await page.goto('/');
});

// Initial (default) state verification
test('should display correct initial state', async({ page })=>{
    const heading = page.getByRole('heading');
    const input = page.getByLabel('Protocol Name');
    const submitButton = page.getByRole('button', {name:'Submit'});
    const resetButton = page.getByRole('button', {name:'Reset'});

    await expect(heading).toHaveText('Radiology Protocol Manager');

    await expect(input).toBeVisible();
    await expect(input).toHaveValue('');

    await expect(submitButton).toBeDisabled();
    await expect(resetButton).toBeEnabled();
});

// Happy path / Positive Testing
test('should submit a valid protocol', async({page})=>{
    const input = page.getByLabel('Protocol Name');
    const submitButton = page.getByRole('button', {name: 'Submit'});
    const heading = page.getByRole('heading');

    await expect(input).toBeVisible();
    await input.fill('CT Thorax');
    await expect(input).toHaveValue('CT Thorax');

    await expect(submitButton).toBeEnabled();    
    await submitButton.click();

    await expect(heading).toHaveText('Submitted');
    await expect(submitButton).toBeDisabled();
});

// Unhappy path, negative testing, edge case
test('should prevent submission of a whitespace-only protocol name', async({page})=>{
    const input = page.getByLabel('Protocol Name');
    const submitButton = page.getByRole('button', {name:'Submit'});
    const invalidInput = '   ';

    await expect(input).toBeVisible();
    await expect(submitButton).toBeDisabled();
    await input.fill(invalidInput);
    await expect(input).toHaveValue(invalidInput);
    await expect(submitButton).toBeDisabled();
});

// State transition testing, positive testing
test('should reset the form after successful submission', async({page})=>{
    const heading = page.getByRole('heading');
    const input = page.getByLabel('Protocol Name');
    const submitButton = page.getByRole('button', {name:'Submit'});
    const resetButton = page.getByRole('button', {name:'Reset'});
    const initialHeading = 'Radiology Protocol Manager';
    const validProtocolName = 'Something';

    await expect(heading).toHaveText(initialHeading);
    await expect(input).toBeVisible();
    await expect(input).toHaveValue('');
    await expect(submitButton).toBeDisabled();
    await expect(resetButton).toBeVisible();

    await input.fill(validProtocolName);
    await submitButton.click();
    await expect(heading).toHaveText('Submitted');
    await expect(input).toHaveValue(validProtocolName);
    await expect(submitButton).toBeDisabled();

    await resetButton.click();

    await expect(heading).toHaveText(initialHeading);
    await expect(input).toHaveValue('');
    await expect(submitButton).toBeDisabled();
    await expect(resetButton).toBeEnabled();
});