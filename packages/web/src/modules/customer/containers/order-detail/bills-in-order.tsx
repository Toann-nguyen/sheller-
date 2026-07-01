import { Tabs } from "antd";
import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { OrderCreateBillProvider, useCustomerOrderDetailContext } from "core-modules";
import { IBill } from "core-server";
import { startTransition, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { AddBillModal } from "src/modules/sale/containers/modal-add-bill/add-bill-modal";
import { CreateBillModal } from "src/modules/sale/containers/modal-create-bill/create-bill-modal";
import { ButtonBase } from "web-components";
import { ItemBill } from "../../components/orders/order-detail/item-bill";



interface IProps {
}

export const BillsInOrder = ({ }: IProps) => {
    const [t] = useTranslation("sale-order-detail")
    const { detail, bills } = useCustomerOrderDetailContext();
    const [activeTab, setActiveTab] = useState<string>("0");
    const modalCreateBillRef = useRef<any>();
    const modalAddBillRef = useRef<any>();

    let dataTab = [
        { key: 1, title: t("no_pay") },
        { key: 2, title: t('check_bill') },
        { key: 3, title: t("done") },
        { key: 4, title: t("cancel") },
        { key: 5, title: t("all") },
    ]


    const renderScreen = (key) => {
        let data: IBill[] = [];

        let label = "";
        if (key === 1) {
            data = bills?.filter(x => x.status === 1) || [];
            label = t('no_pay').toLocaleLowerCase();
        }
        if (key === 2) {
            data = bills?.filter(x => x.status === 2 && x.confirmation_status === 1) || [];
            label = t('check_bill').toLocaleLowerCase();
        }
        if (key === 3) {
            data = bills?.filter(x => x.status === 2 && x.confirmation_status === 2) || [];
            label = t("done").toLocaleLowerCase();
        }
        if (key === 4) {
            data = bills?.filter(x => x.status === 3) || [];
            label = t("cancel").toLocaleLowerCase();
        }
        if (key === 5) {
            data = bills || [];
            label = '';

        }
        if (data.length === 0) {
            return <span className="text-xs text-gray-700">{t('no_bill')} {label}</span>
        }
        return <div className="py-2 space-y-2">
            {data.map((item, index) =>
                <ItemBill item={item} key={item.id} />
            )}
        </div>
    }


    let billsDone = bills?.filter(x => x.status === 2);
    let realAmount = billsDone?.map(x => Number(x.real_amount) || 0).reduce((partialSum, a) => partialSum + a, 0) || 0;
    let total_bill_amount = bills?.filter(x => x.status !== 3).map(x => Number(x.amount) || 0).reduce((partialSum, a) => partialSum + a, 0) || 0;
    let amountDebit = billsDone?.map(x => Number(x.amount) - Number(x.real_amount)).reduce((partialSum, a) => partialSum + a, 0) || 0;
    
    return <div className="flex flex-col w-full p-3 space-y-2">
        {detail?.status === 'NEW' &&
            <>
                <span className="font-medium">{t('bill')} </span>
                {detail?.pay_type !== 'NO_PAY' ?
                    <>
                        {amountDebit === 0 && total_bill_amount < detail.value_total! &&
                            <div className="bg-red-100 px-2 py-1 flex flex-row space-x-2 items-center justify-between">
                                <span>{t("this_order")} (#{detail.code}) {t('amount_not_pay')}: <span className="font-medium">{currencyFormat(detail.value_total! - total_bill_amount)} {CURRENCY_MONEY.VND}</span>
                                </span>
                                <ButtonBase label={t("add_bill")!} onClick={() => { modalAddBillRef.current.open() }}
                                    size="xxs" template="ActionBlueOutline" />
                            </div>
                        }
                        {amountDebit > 0 && realAmount < detail.value_total! &&
                            <div className="bg-red-100 px-2 py-1 flex flex-row space-x-2 items-center justify-between">
                                <div className="flex flex-col">
                                    {total_bill_amount < detail.value_total! &&
                                        <span>{t("this_order")} (#{detail.code}) {t('amount_not_pay')}: <span className="font-medium">{currencyFormat(detail.value_total! - total_bill_amount)} {CURRENCY_MONEY.VND}</span>
                                        </span>
                                    }
                                    <span>{t("amount_no_pay")}: <span className="font-medium">{currencyFormat(amountDebit)} {CURRENCY_MONEY.VND}</span>
                                    </span>
                                </div>
                                <ButtonBase label={t("add_bill")!} onClick={() => { modalAddBillRef.current.open(amountDebit + (detail.value_total! - total_bill_amount)) }}
                                    size="xxs" template="ActionBlueOutline" />
                            </div>
                        }
                        <Tabs
                            hideAdd
                            tabBarStyle={{ marginBottom: 0, paddingInline: 8, paddingBottom: 0, height: 28 }}
                            activeKey={String(activeTab)}
                            onChange={(activeKey) => {
                                startTransition(() => {
                                    setActiveTab(activeKey)
                                })
                            }}
                        >
                            {dataTab.map((item, index) =>
                                <Tabs.TabPane
                                    tab={
                                        <div className='flex flex-row items-center space-x-1 h-2'>
                                            <span className='font-normal'>{item.title}</span>
                                        </div>
                                    }
                                    key={String(index)}
                                >
                                    {renderScreen(item.key)}
                                    {/* {renderTab(item.id)} */}
                                </Tabs.TabPane>
                            )}
                        </Tabs>
                    </>
                    :
                    <div className="space-x-2">
                        <span>{t("no_bill_in_order")}</span>
                        <button onClick={() => modalCreateBillRef.current.open()}>
                            <span className="text-blue-600 underline">{t("create_now")}</span>
                        </button>
                    </div>
                }
            </>
        }
        <AddBillModal ref={modalAddBillRef} />
        <OrderCreateBillProvider order={detail}>
            <CreateBillModal ref={modalCreateBillRef} order={detail} />
        </OrderCreateBillProvider>
    </div>
}