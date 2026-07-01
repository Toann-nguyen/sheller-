
import { CallStore } from './CallStore';
import { ConversationStore } from './ConversationStore';
import { UIStore } from './UIStore';

interface Stores {
  uiStore: UIStore;
  callStore: CallStore;
  conversationStore: ConversationStore;
}

let stores: Stores | null = {
  uiStore: new UIStore(),
  callStore: new CallStore(),
  conversationStore: new ConversationStore(),
};

export async function initStores() {
  if (!stores) {
    stores = {
      uiStore: new UIStore(),
      callStore: new CallStore(),
      conversationStore: new ConversationStore(),
    }

  }
  await stores?.uiStore?.getPersistedData();
  await stores?.callStore?.getPersistedData();
  await stores?.conversationStore?.getPersistedData();
}

export const useStores = () => {
  return stores!;
};

