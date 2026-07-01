import { Tabs } from "antd";
import classNames from "classnames";
import { StatusSortrOrderProcess } from "core-assets";
import { AccountantPaymentsContext, AccountantPaymentsContextType, AccountantPaymentsProvider } from "core-modules";
import { CONFIRMATION_STATUS, IBill } from "core-server";
import { observer } from 'mobx-react';
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { BaseList2 } from "src/based/containers/base-list-2";
import { AccountantHeaderBill } from "../components/accountant-check-receipt/accountant-header-bill";
import { ItemPayment } from "../components/accountant-check-receipt/item-payment";

interface IProps {
}

export const AccountantCheckReceiptScreen = observer(({ }: IProps) => {
    const [t] = useTranslation("payment_receipt", { keyPrefix: "list" })
    const [activeIndex, setActiveIndex] = useState<number>(0)

    const dataTab = [
        {
            id: CONFIRMATION_STATUS.ALL,
            name: t("all"),
        },
        {
            id: CONFIRMATION_STATUS.CONFIRMATION_STATUS_DONE,
            name: t("done"),
        },
        {
            id: CONFIRMATION_STATUS.CONFIRMATION_STATUS_NEED_CHECK,
            name: t("check"),
        },
        {
            id: CONFIRMATION_STATUS.CONFIRMATION_STATUS_NEW,
            name: t("new"),
        },
        {
            id: CONFIRMATION_STATUS.CONFIRMATION_STATUS_FAILED,
            name: t("faild"),
        },
    ]

    const dataSort = [
        {
            key: '-' + StatusSortrOrderProcess.created_at,
            label: t('created_at_new') || ''
        },
        {
            key: '+' + StatusSortrOrderProcess.created_at,
            label: t('created_at_old') || ''
        },
        {
            key: '-' + StatusSortrOrderProcess.payment_date,
            label: t('payment_at_new') || ''
        },
        {
            key: '+' + StatusSortrOrderProcess.payment_date,
            label: t('payment_at_old') || ''
        }
    ];

    const renderTab = (id) => {
        return <AccountantPaymentsProvider status={id}>
            <BaseList2<IBill, AccountantPaymentsContextType>
                header={null}
                renderItem={(item, index) => <ItemPayment item={item} key={index} />}
                context={AccountantPaymentsContext}
                label={t('title') || ''}
                dataSort={dataSort}
            />
        </AccountantPaymentsProvider>
    }

    return (
        <div className="w-full h-full flex flex-col">
            <AccountantHeaderBill />
            <div className="w-full h-full flex flex-col min-h-0">
                <Tabs
                    hideAdd
                    tabBarStyle={{ marginBottom: 0, paddingInline: 8, paddingBottom: 0, height: 28 }}
                    onChange={(index) => setActiveIndex(Number(index))}
                    tabBarGutter={0}
                >
                    {dataTab.map((item, index) =>
                        <Tabs.TabPane
                            tab={
                                <div className={classNames('flex flex-row items-center space-x-1 px-4 ', { "border-b-1 rounded border-blue-600": activeIndex === index })}>
                                    <span className={classNames('font-normal', { "text-blue-600": activeIndex === index })}>{item.name}</span>
                                </div>
                            }
                            key={String(index)}
                        >
                            {renderTab(item.id)}
                        </Tabs.TabPane>
                    )}
                </Tabs>
            </div>
        </div>
    );
})
