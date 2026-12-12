import { ORDER_PRIVACY_NOTICE } from './order-privacy';

describe('ORDER_PRIVACY_NOTICE', () => {
  it('names the controller, the retention period, the contact address and the supervisory authority', () => {
    expect(ORDER_PRIVACY_NOTICE).toContain('Rue Timmermans 78, 1190 Forest');
    expect(ORDER_PRIVACY_NOTICE).toContain('BCE 1006.798.137');
    expect(ORDER_PRIVACY_NOTICE).toContain('3 mois');
    expect(ORDER_PRIVACY_NOTICE).toContain('milleidees1190@gmail.com');
    expect(ORDER_PRIVACY_NOTICE).toContain('Autorité de protection des données');
  });
});
