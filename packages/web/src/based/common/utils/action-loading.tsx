import { useStores } from "web-store";

export function showLoading(text?: string) {
    const { uiStore } = useStores();
    uiStore.showLoading(text);
}

export function hideLoading() {
    const { uiStore } = useStores();
    return uiStore.hideLoading();
}

export function showLoadingCustom(duration: number, infoLoading?: string,) {
    const { uiStore } = useStores();
    uiStore.showLoadingCustom(infoLoading, duration);
}

export function hideLoadingCustom() {
    const { uiStore } = useStores();
    uiStore.hideLoadingCustom();
}