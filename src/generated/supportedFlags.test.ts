import { supportedFlags } from './supportedFlags';
import * as fs from 'fs';
import * as path from 'path';
import { symbolToHex } from '../flags';

describe('supported flags', () => {
  test('supported flags are generated correctly', () => {
    expect(supportedFlags.length).toBeGreaterThan(240);
    expect(supportedFlags).toContain('🇬🇧');
  });

  test('custom flag for Catalonia is supported and has its file', () => {
    const catalonia = '🏴󠁥󠁳󠁣󠁴󠁿';
    expect(supportedFlags).toContain(catalonia);
    expect(
      fs.existsSync(path.resolve('./flags/' + symbolToHex(catalonia) + '.svg'))
    ).toBe(true);
  });

  test('each supported flag has corresponding file', () => {
    supportedFlags.forEach((f) => {
      fs.existsSync(path.resolve('./flags/' + f + '.svg'));
    });
  });
});
