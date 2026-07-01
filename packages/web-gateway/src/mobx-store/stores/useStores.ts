
import { SessionStore } from './SessionStore';
import { UIStore } from './UIStore';

interface Stores {
  uiStore: UIStore;
  sessionStore: SessionStore;
}

let stores: Stores | null = null;

export async function initStores() {
  if (!stores) {
    stores = {
      uiStore: new UIStore(),
      sessionStore: new SessionStore()
    }
    await stores.uiStore.getPersistedData();
    await stores.sessionStore.getPersistedData();
    stores.sessionStore.init();
    // stores.sessionStore.getListsCompany();
  }
}

export const useStores = () => {
  return stores!;
};

