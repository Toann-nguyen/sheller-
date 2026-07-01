// import { CallStore } from './CallStore';
// import { OrderStore } from './OrderStore';
// import { PrinterStore } from './PrinterStore';
import { setRoleHeader, setToken, setWarehouseIdHeader } from '../based/servers';
import { CacheStore } from './CacheStore';
import { CameraAIStore } from './CameraAIStore';
import { platform } from './ObserverablePersis';
import { SessionStore } from './SessionStore';
import { UserStore } from './UserStore';

interface Stores {
  sessionStore: SessionStore;
  userStore: UserStore;
  cacheStore: CacheStore;
  cameraAIStore: CameraAIStore
}

let stores: Stores | null = null;
export async function initCoreStores() {
  try {
    stores = {
      sessionStore: new SessionStore(),
      userStore: new UserStore(),
      cacheStore: new CacheStore(),
      cameraAIStore: new CameraAIStore()
    }
    if (platform !== "web") {
      await stores.sessionStore.getPersistedData();
    }
    if (platform !== "web") {
      await stores.userStore.getPersistedData();
    }
    // if (platform !== "web") {
    //   await stores.cacheStore.init();
    // }
    if (stores.sessionStore.session?.token) {
      setToken(stores.sessionStore.session?.token);
    }
    if (stores.sessionStore.role_working) {
      setRoleHeader(stores.sessionStore.role_working.id)
    }
    if (stores.sessionStore.warehouse_working)
      setWarehouseIdHeader(stores.sessionStore.warehouse_working.id)
  } catch (e) {
    console.log('errrorrrrrrraaaaa', e)
  }
}

export const useCoreStores = () => {
  return stores!;
};

