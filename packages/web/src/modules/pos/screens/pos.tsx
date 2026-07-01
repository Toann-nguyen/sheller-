import { Tabs } from "antd"
import { POSOrderProvider, PosManagementProvider, usePosManagementContext } from "core-modules"
import { observer } from "mobx-react"
import { useEffect } from "react"
import { useTranslation } from "react-i18next"
import { HeaderPos } from "../containers/header-pos/header-pos"
import { POSContainer } from "../containers/pos-container"

export const POSScreen = observer(() => {
    const { t, i18n, ready } = useTranslation("pos")
    useEffect(() => {
        if (!ready) return;
        document.title = "INFINITLAB" + " | " + t("pos");
    }, [location, ready]);

    useEffect(() => {
        const handleKeyPress = (e) => {
            if (e.altKey && e.key === '4') {
                e.preventDefault();  // Ngăn chặn hành động mặc định
                window.eventEmiter.emit("eventAlt4");
                return
            }
            if (e.altKey && e.key === '1') {
                e.preventDefault();  // Ngăn chặn hành động mặc định
                window.eventEmiter.emit("eventAlt1");
                return
            }

            switch (e.key) {
                case 'F1':
                    e.preventDefault();
                    window.eventEmiter.emit("eventPayment");
                    break;
                case 'F2':
                    e.preventDefault();
                    window.eventEmiter.emit("eventCustomerCash");
                    break;
                case 'F3':
                    e.preventDefault();
                    window.eventEmiter.emit("eventSearchProduct");
                    break;
                case 'F4':
                    e.preventDefault();
                    window.eventEmiter.emit("eventSelectCustomer");
                    break;
                case 'F5':
                    e.preventDefault();
                    window.eventEmiter.emit("eventPosPlaceOrder");
                    break;
                case 'F7':
                    e.preventDefault();
                    window.eventEmiter.emit("eventChangePayment");
                    break;
                default:
                    break;
            }
        };

        document.addEventListener('keydown', handleKeyPress);
        return () => {
            document.removeEventListener('keydown', handleKeyPress);
        };
    }, []);
    return <PosManagementProvider>
        <ListData />
    </PosManagementProvider>
})
interface IProps {
}

const ListData = observer((props: IProps) => {
    const { t, } = useTranslation("pos")
    const { data, } = usePosManagementContext();
    return <div className=" w-full h-full fixed" style={{ minHeight: 0 }}>
        <Tabs
            activeKey={data!.activeTab}
            onChange={(activeKey) => data!.activeTab = activeKey}
            renderTabBar={() => <HeaderPos />} >
            {data!.dataView.map((item, index) =>
                <Tabs.TabPane
                    key={String(item.id)}
                    closable={false} >
                    <POSOrderProvider id={item.id}>
                        <POSContainer />
                    </POSOrderProvider>
                </Tabs.TabPane>
            )}
        </Tabs>
    </div>

})