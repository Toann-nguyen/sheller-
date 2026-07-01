import { useStores } from "web-gateway-store";


export function showLoading() {
    const { uiStore } = useStores();
    uiStore.showLoading();
}

export function hideLoading() {
    const { uiStore } = useStores();
    return uiStore.hideLoading();
}