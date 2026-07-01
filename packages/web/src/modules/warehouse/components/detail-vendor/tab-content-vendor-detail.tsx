import { Tabs } from "antd";
import classNames from "classnames";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ListBankAccountInVendor, ListBussinessInVendor, ListContactPointInVendor, ListExchangeInVendor, ListOrderInVendor, ListPaymentHistoryInVendor, ListPriceInVendor, ListProductInVendor } from "../../containers/vendor-detail";


export const TabContentVendorDetail = observer(() => {
    const [t, i18n, ready] = useTranslation('vendor', { keyPrefix: 'detail' });
    const [activeIndex, setActiveIndex] = useState<number>(0)
    const dataTab = [
        {
            id: 0,
            name: t('product'),
        },
        {
            id: 1,
            name: t("order"),
        },
        {
            id: 2,
            name: t("price"),
        },
        {
            id: 3,
            name: t("contact_point"),
        },
        {
            id: 4,
            name: t("payment_history"),
        },
        {
            id: 5,
            name: t("banking_account"),

        },
        {
            id: 6,
            name: t("bussiness"),
        },
        {
            id: 7,
            name: t("exchange"),
        },

    ]

    const renderTabContent = (id) => {
        switch (id) {
            case 0:
                return <ListProductInVendor />
            case 1:
                return <ListOrderInVendor />
            case 2:
                return <ListPriceInVendor />
            case 3:
                return <ListContactPointInVendor />
            case 4:
                return <ListPaymentHistoryInVendor />
            case 5:
                return <ListBankAccountInVendor />
            case 6:
                return <ListBussinessInVendor />
            case 7:
                return <ListExchangeInVendor />
            default:
                return <div></div>
        }
    }

    return <div className="w-full h-full flex flex-col min-h-0 mt-4">
        <Tabs
            hideAdd
            tabBarStyle={{ marginBottom: 0, paddingInline: 0, paddingBottom: 0, height: 40 }}
            onChange={(index) => setActiveIndex(Number(index))}
            tabBarGutter={0}
        >
            {dataTab.map((item, index) =>
                <Tabs.TabPane
                    tab={
                        <div className={classNames('flex flex-row items-center space-x-1 px-3 ', { "border-b-1 rounded border-blue-600": activeIndex === item.id })}>
                            <span className={classNames('font-medium text-llg', { "text-blue-600": activeIndex === item.id })}>{item.name}</span>
                        </div>
                    }
                    key={String(item.id)}
                >
                    {renderTabContent(item.id)}
                </Tabs.TabPane>
            )}
        </Tabs>
    </div>
})