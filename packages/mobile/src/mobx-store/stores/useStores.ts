import { BagStore } from './BagStore';
import { CallStore } from './CallStore';
import { OrderStore } from './OrderStore';
import { PrinterStore } from './PrinterStore';
import { SettingStore } from './SettingStore';
import { UIStore } from './UIStore';

interface Stores {
  uiStore: UIStore;
  callStore: CallStore;
  bagStore: BagStore;
  // userStore: UserStore;
  orderStore: OrderStore;
  settingStore: SettingStore;
  printerStore: PrinterStore;
}

let stores: Stores | null = null;

export async function initStores() {
  if (!stores) {
    stores = {
      uiStore: new UIStore(),
      callStore: new CallStore(),
      bagStore: new BagStore(),
      // userStore: new UserStore(),
      orderStore: new OrderStore(),
      settingStore: new SettingStore(),
      printerStore: new PrinterStore(),
    }
    await stores.callStore.getPersistedData();
    // await stores.userStore.getPersistedData();
    await stores.uiStore.getPersistedData();
    await stores.settingStore.getPersistedData();
    await stores.printerStore.getPersistedData();
  }
}

export const useStores = () => {
  return stores!;
};

