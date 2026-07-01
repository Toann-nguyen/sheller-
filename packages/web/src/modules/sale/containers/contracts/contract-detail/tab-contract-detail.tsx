import { Tabs } from "antd";
import classNames from "classnames";
import { useCreateExportWarehousesContext } from "core-modules";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { AfterSalePolicy } from "./after-sale-policy";
import { AtachDetail } from "./atach-detail";
import { ContractContentViewOnly } from "./contract-contents-view-only";
import { PaymentViewOnly } from "./payment-view-detail";
import { ProposePaymentDetail } from "./propose-payment-detail";
import { ShipingDetail } from "./shipping-detail";
import { VatViewDetail } from "./vat-view-detail";

interface IProps {
}

export const TabContractDetail = observer(({ }: IProps) => {
    const [t, i18n, ready] = useTranslation('contracts');
    const { data } = useCreateExportWarehousesContext();

    const [indexTab, setActiveIndex] = useState(1)
    const dataTab = [
        { key: 1, label: t("content_contratcs"), },
        { key: 2, label: t('payment'), },
        { key: 3, label: t('vat'), },
        { key: 4, label: t('payment_order'), },
        { key: 5, label: t('shipping'), },
        { key: 6, label: t('attach'), },
        { key: 7, label: t('guarantte'), },
    ]

    const renderTab = (id) => {
        switch (id) {
            case 1:
                return <ContractContentViewOnly />
            case 2:
                return <PaymentViewOnly />
            case 3:
                return <VatViewDetail />
            case 4:
                return <ProposePaymentDetail />
            case 5:
                return <ShipingDetail />
            case 6:
                return <AtachDetail />
            case 7:
                return <AfterSalePolicy />
            default:
                return null;
        }
    };
    return (
        <div className="min-h-[200px] w-full">
            <Tabs
                hideAdd
                tabBarStyle={{ marginBottom: '0' }}
                activeKey={String(indexTab)}
                onChange={(value) => setActiveIndex(Number(value))}
                tabBarGutter={0}
                renderTabBar={() =>
                    <div className="flex flex-row justify-between items-center pr-3 border-b text-gray-500">
                        <div className="flex flex-row">
                            {dataTab.map((item, index) =>
                                <button
                                    key={index}
                                    className={classNames("px-3 pb-3 pt-2.5", { "border-b border-blue-600": item.key === indexTab })}
                                    onClick={(e) => {
                                        setActiveIndex(item.key)
                                        e.stopPropagation()
                                    }}>
                                    <span className={classNames("font-medium text-llg", { "text-blue-600": item.key === indexTab }, { "text-gray-700": item.key !== indexTab })} >
                                        {item.label}
                                    </span>
                                </button>
                            )}
                        </div>
                    </div>
                }
            >
                {dataTab.map((item, index) =>
                    <Tabs.TabPane
                        key={String(item.key)}
                    >
                        {renderTab(item.key)}
                    </Tabs.TabPane>
                )
                }
            </Tabs >
        </div >
    );
})