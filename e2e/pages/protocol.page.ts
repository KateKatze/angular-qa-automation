//page object model (pom)
import { type Page, type Locator } from '@playwright/test';

export class ProtocolPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly input: Locator;
  readonly submitButton: Locator;
  readonly resetButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole('heading');
    this.input = page.getByLabel('Protocol Name');
    this.submitButton = page.getByRole('button', { name: 'Submit' });
    this.resetButton = page.getByRole('button', { name: 'Reset' });
  }

  async goto() {
    await this.page.goto('/');
  }

  async fillProtocolName(protocolName: string) {
    await this.input.fill(protocolName);
  }

  async submit() {
    await this.submitButton.click();
  }

  async reset() {
    await this.resetButton.click();
  }
}
