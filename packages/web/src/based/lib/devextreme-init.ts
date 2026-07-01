import 'devextreme-intl';
import config from 'devextreme/core/config';
import { loadMessages, locale } from 'devextreme/localization';
import viMessages from 'devextreme/localization/messages/vi.json';

export const initDevExtreme = () => {
  config({ defaultCurrency: 'VND' });
  locale('vi');
  loadMessages(viMessages);
  console.log('DevExtreme initialized');
};
