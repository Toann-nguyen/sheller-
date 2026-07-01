import { Tabs } from "antd";
import classNames from "classnames";
import { useCreateExportWarehousesContext } from "core-modules";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { AttachTab } from "./render-tabs/attach";
import { BillVATTab } from "./render-tabs/bill-vat";
import { ContentContractsTab } from "./render-tabs/contents-contracts";
import { GuarantteTab } from "./render-tabs/guarantte";
import { PaymentTab } from "./render-tabs/payment";
import { ShippingTab } from "./render-tabs/shipping";
import { SuggestPaymentTab } from "./render-tabs/suggest-payment";

interface IProps {
}

export const TabsCreateContracts = observer(({ }: IProps) => {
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
                return <ContentContractsTab />
            case 2:
                return <PaymentTab />
            case 3:
                return <BillVATTab />
            case 4:
                return <SuggestPaymentTab />
            case 5:
                return <ShippingTab />
            case 6:
                return <AttachTab />
            case 7:
                return <GuarantteTab />
            default:
                return null;
        }
    };
    return (
        <div className="min-h-[200px] pt-[30px] w-full">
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
                        {/* <div className="flex flex-row items-center space-x-2">
                            <span>{t("reveal")}:</span>
                            <button onClick={() => {
                                runInAction(() => {
                                    data.isShowOrder = true;
                                })
                            }}>
                                {data.isShowOrder === true ?
                                    <IconBase icon="bills" size={28} color={Colors.blue[600]} />
                                    :
                                    <IconBase icon="bill-outline" size={28} color={Colors.gray[700]} />
                                }

                            </button>
                            <button onClick={() => {
                                runInAction(() => {
                                    data.isShowOrder = false;
                                })
                            }}>
                                {data.isShowOrder === false ?
                                    <IconBase icon="product" size={28} color={Colors.blue[600]} />
                                    :
                                    <IconBase icon="product-outline" size={28} color={Colors.gray[700]} />
                                }

                            </button>
                        </div> */}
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