import { isProtocolNameValid } from './protocol.validation';
import { invalidInputs } from '../../test-data/protocol.data';

describe('Protocol validation', () => {
  it('should accept a valid protocol name', () => {
    expect(isProtocolNameValid('CT Thorax')).toBe(true);
  });

  it.each(invalidInputs)('should reject invalid protocol name: %j', (invalidInput) => {
    expect(isProtocolNameValid(invalidInput)).toBe(false);
  });
});
