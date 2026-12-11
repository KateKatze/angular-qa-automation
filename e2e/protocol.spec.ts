import { test, expect } from '@playwright/test';
import { ProtocolPage } from './pages/protocol.page';
import { invalidInputs } from '../test-data/protocol.data';

let protocolPage: ProtocolPage;

test.beforeEach(async ({ page }) => {
  protocolPage = new ProtocolPage(page);
  await protocolPage.goto();
});

// Initial (default) state verification
test('should display correct initial state', async () => {
  await expect(protocolPage.heading).toHaveText('Radiology Protocol Manager');

  await expect(protocolPage.input).toBeVisible();
  await expect(protocolPage.input).toHaveValue('');

  await expect(protocolPage.submitButton).toBeDisabled();
  await expect(protocolPage.resetButton).toBeEnabled();
});

// Happy path / Positive Testing
test('should submit a valid protocol', async () => {
  await expect(protocolPage.input).toBeVisible();
  await protocolPage.fillProtocolName('CT Thorax');
  await expect(protocolPage.input).toHaveValue('CT Thorax');

  await expect(protocolPage.submitButton).toBeEnabled();
  await protocolPage.submit();

  await expect(protocolPage.heading).toHaveText('Submitted');
  await expect(protocolPage.submitButton).toBeDisabled();
});

// Unhappy path, negative testing, edge case
// parameterized testing (one scenario, different data)
invalidInputs.forEach((invalidInput) => {
  test(`should prevent submission with ${JSON.stringify(invalidInput)}`, async () => {
    await expect(protocolPage.input).toBeVisible();
    await expect(protocolPage.submitButton).toBeDisabled();
    await protocolPage.fillProtocolName(invalidInput);
    await expect(protocolPage.input).toHaveValue(invalidInput);
    await expect(protocolPage.submitButton).toBeDisabled();
  });
});

// State transition testing, positive testing
test('should reset the form after successful submission', async () => {
  const initialHeading = 'Radiology Protocol Manager';
  const validProtocolName = 'Something';

  await expect(protocolPage.heading).toHaveText(initialHeading);
  await expect(protocolPage.input).toBeVisible();
  await expect(protocolPage.input).toHaveValue('');
  await expect(protocolPage.submitButton).toBeDisabled();
  await expect(protocolPage.resetButton).toBeVisible();

  await protocolPage.fillProtocolName(validProtocolName);
  await protocolPage.submit();
  await expect(protocolPage.heading).toHaveText('Submitted');
  await expect(protocolPage.input).toHaveValue(validProtocolName);
  await expect(protocolPage.submitButton).toBeDisabled();

  await protocolPage.reset();

  await expect(protocolPage.heading).toHaveText(initialHeading);
  await expect(protocolPage.input).toHaveValue('');
  await expect(protocolPage.submitButton).toBeDisabled();
  await expect(protocolPage.resetButton).toBeEnabled();
});
