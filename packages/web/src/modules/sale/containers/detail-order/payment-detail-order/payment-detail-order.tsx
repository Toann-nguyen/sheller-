import { Tabs } from "antd";
import classNames from "classnames";
import { useDetailOrderContext } from "core-modules";
import { PaymentTypeTab } from "core-server";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { IconBase } from "web-components";
import { TabBill } from "./tab-bill";
import { TabBillVAT } from "./tab-bill-vat";
import { TabIncomePlan } from "./tab-income-plan";
import { TabTransaction } from "./tab-transaction";

export const PaymentDetailOrder = observer(() => {
    const [t, i18n, ready] = useTranslation("order", { keyPrefix: "order_detail" });
    const { data, loading } = useDetailOrderContext();
    const [activeIndex, setActiveIndex] = useState(0);
    const dataTab = [
        {
            id: PaymentTypeTab.INCOME_PLAN,
            name: t("revenue_plan"),
        },
        {
            id: PaymentTypeTab.BILL,
            name: t("revenue_bill"),
        },
        {
            id: PaymentTypeTab.TRANSACTION,
            name: t("delivery"),
        },
        {
            id: PaymentTypeTab.BILL_VAT,
            name: t("vat_bill"),
        }
    ];
    const renderTab = (id: number) => {
        if (id === PaymentTypeTab.BILL) {
            return <TabBill />
        }
        if (id === PaymentTypeTab.INCOME_PLAN) {
            return <TabIncomePlan />
        }
        if (id === PaymentTypeTab.TRANSACTION) {
            return <TabTransaction />
        }
        return <TabBillVAT />
    }


    return <div className="mt-3 w-full rounded-sm border border-gray-100">
        <div className="h-[44px] p-3 flex flex-row items-center space-x-2 text-gray-900">
            <IconBase icon="card-outline" size={20} color="currentColor" />
            <span className="text-llg font-medium">{t("payment")}</span>
        </div>
        <Tabs
            hideAdd
            style={{ minHeight: 0 }}
            tabBarStyle={{ marginBottom: 0, paddingBottom: 0, height: 32 }}
            onChange={(index) => {
                setActiveIndex(Number(index));
            }}
            moreIcon={false}
            // destroyInactiveTabPane
            tabBarGutter={0}
        >
            {dataTab.map((item, index) =>
                <Tabs.TabPane
                    tab={
                        <div className='flex flex-row items-center justify-center w-[101px]'>
                            <span className={classNames('text-lmd',
                                { "text-blue-600": activeIndex === item.id },
                                { " text-gray-700": activeIndex !== item.id })}>
                                {item.name}
                            </span>
                        </div>
                    }
                    key={String(item.id)}
                >
                    {renderTab(item.id as any)}
                </Tabs.TabPane>
            )}
        </Tabs>
    </div>
})

