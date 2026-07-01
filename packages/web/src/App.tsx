import { ConfigProvider } from "antd";
import viVN from 'antd/locale/vi_VN';
import EventEmitter from "events";
import { configure } from "mobx";
import { Provider, observer } from "mobx-react";
import { Suspense, lazy, useEffect, useMemo, useState } from "react";
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { useTranslation } from "react-i18next";
import { VrmWsConnectorProvider } from "react-vrm-ws-connector";

// Group moment and dayjs
import dayjs from 'dayjs';
import 'dayjs/locale/en';
import 'dayjs/locale/vi';
import moment from "moment";
import "moment/dist/locale/ja";
import "moment/dist/locale/vi";

// Devextreme
// Core
import { OMEET_SOCKET_URL } from "core-config";
import { CameraAIProvider, ChatPrivateProvider, LoadCacheContextProvider, RFIDScanProvider } from "core-modules";
import { initCoreStores } from "core-store";

// Project modules
import { CallProvider } from "../../core/src/modules/call";
import { ChatProvider } from "../../core/src/modules/chat";
import { AppLoader } from "./based/components/custom/app-loader";
import { ThemeContext, useThemeContext } from "./based/styles/theme/theme";
import { onEventListenerChat } from "./context/chat/event-listener-hook";
import { initDB } from "./database/useDatabase";
import i18n from "./i18n";
import { initStores } from "./mobx-store";
import { RouteApp } from "./routes";

// Assets & Styles
import './based/styles/theme/theme';
import mySound from '/audio/ringtone_apple.mp3';

// Lazy load non-critical UI components
const LoadingCustom = lazy(() => import("./based/components/custom/loading-custom").then(m => ({ default: m.LoadingCustom })));
const LoadingOverlay = lazy(() => import("./based/components/custom/loading-overlay").then(m => ({ default: m.LoadingOverlay })));
const SelectRoleWarehouseWorking = lazy(() => import("./based/containers/select-role-warehouse-working").then(m => ({ default: m.SelectRoleWarehouseWorking })));

configure({
  enforceActions: "never",
});

function isPageVisibilityApiSupported() {
  return typeof document.hidden !== 'undefined';
}

declare global {
  interface Window {
    eventEmiter?: any;
  }
}

window.eventEmiter = new EventEmitter();
window.eventEmiter.setMaxListeners(10000);
dayjs.locale('vi');
i18n.changeLanguage('vi');

const App = observer(() => {
  const [_, i18n] = useTranslation();
  const [isReady, setIsReady] = useState(false);
  const audio = useMemo(() => new Audio(mySound), []);

  useEffect(() => {
    let isMounted = true;
    
    const bootstrap = async () => {
      try {
        // 1. Khởi tạo Core Stores (Đồng bộ - Nhanh)
        initCoreStores();

        // 2. Khởi tạo DevExtreme (Nặng - Load động để không block entry bundle)
        const { initDevExtreme } = await import("./based/lib/devextreme-init");
        initDevExtreme();

        // 3. Khởi tạo stores web (phục vụ render UI) trước để giảm cảm giác "treo" ở lần load đầu
        await initStores();

        // 3. Init IndexedDB ở nền (không block UI)
        initDB().catch((error) => {
          // Không throw để tránh chặn ứng dụng; DB sẽ tự mở lại khi feature truy cập.
          console.warn('Init IndexedDB failed (non-blocking):', error);
        });

        if (isMounted) setIsReady(true);
      } catch (error) {
        console.error("Bootstrap error:", error);
        if (isMounted) setIsReady(true); // Vẫn cho render để tránh treo AppLoader
      }
    };

    bootstrap();
    return () => { isMounted = false; };
  }, []);

  useEffect(() => {
    const handleLanguageChange = (lang: string) => {
      moment.locale(lang);
      moment.locale(lang, { week: { dow: 1 } });
    };

    i18n.on('languageChanged', handleLanguageChange);
    return () => { i18n.off('languageChanged', handleLanguageChange); };
  }, [i18n]);

  useEffect(() => {
    if (isPageVisibilityApiSupported()) {
      const handleVisibilityChange = () => {
        console.log(`Tab is ${document.hidden ? 'inactive' : 'active'}`);
      };
      document.addEventListener('visibilitychange', handleVisibilityChange);
      return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
    }
  }, []);

  useEffect(() => {
    const handlePushRingtone = async () => { await audio?.play(); };
    window.eventEmiter.on('eventPushRingtone', handlePushRingtone);
    return () => { window.eventEmiter.off('eventPushRingtone', handlePushRingtone); };
  }, [audio]);

  const themeContext = useThemeContext();

  // ⚠️ Quan trọng: Chỉ hiển thị loader khi đang khởi tạo các dữ liệu sống còn
  if (!isReady) {
    return <AppLoader />;
  }

  return (
    <div className="w-full h-full relative bg-white app-container">
      <Suspense fallback={<AppLoader />}>
        <ConfigProvider
          locale={viVN}
          theme={{
            components: {
              Tabs: {
                inkBarColor: "#174291",
              },
            },
          }}
        >
          <Provider>
            <LoadCacheContextProvider>
              <ThemeContext.Provider value={themeContext}>
                <DndProvider backend={HTML5Backend}>
                  <VrmWsConnectorProvider
                    workplaceId='51aed324-5aa8-11ef-9c48-000c29789295'
                    socketUrl={OMEET_SOCKET_URL}
                  >
                    <RFIDScanProvider>
                      <CameraAIProvider>
                        <CallProvider>
                          <ChatPrivateProvider>
                            <ChatProvider onEventListener={onEventListenerChat}>
                              <div className="absolute z-[-99999] top-0 left-0">
                                <audio id="remoteAudio" controls />
                              </div>
                              <RouteApp />
                              <Suspense fallback={null}>
                                <LoadingCustom />
                                <LoadingOverlay />
                                <SelectRoleWarehouseWorking />
                              </Suspense>
                            </ChatProvider>
                          </ChatPrivateProvider>
                        </CallProvider>
                      </CameraAIProvider>
                    </RFIDScanProvider>
                  </VrmWsConnectorProvider>
                </DndProvider>
              </ThemeContext.Provider>
            </LoadCacheContextProvider>
          </Provider>
        </ConfigProvider>
      </Suspense>
    </div>
  );
});

export default App;
