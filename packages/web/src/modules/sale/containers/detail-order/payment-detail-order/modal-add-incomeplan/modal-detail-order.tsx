import { Modal, Tabs } from 'antd';
import classNames from 'classnames';
import { currencyFormat } from 'core-common';
import { useDetailOrderContext } from 'core-modules';
import { observer } from 'mobx-react';
import { forwardRef, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { hideLoading, showLoading } from 'web-common';
import { ButtonBase, ButtonIcon, IconBase, Toast } from 'web-components';
import "./modal-detail-order.css";
import { OrderOerall } from './order-overall';
import { PaymentHistory } from './payment-history';
import { ProductDetail } from './product-detail';

interface IProps {
    openModal: boolean
    onCloseModal: (value) => void
}

export const ModalOrderDetail = observer(forwardRef(({ openModal, onCloseModal }: IProps, ref) => {
    const [activeIndex, setActiveIndex] = useState<number>(0)
    const [t] = useTranslation("accountant", { keyPrefix: "list" });
    const { data, loading, addMutipleIncomePlan, onRefreshPayment } = useDetailOrderContext()

    const dataTab = [
        {
            id: 1,
            name: t("over_view"),
        },
        {
            id: 2,
            name: t("order_detail"),
        },
        {
            id: 3,
            name: t("payment_history"),
        },
    ]

    const renderTab = (id, item) => {
        switch (id) {
            case 1:
                return <OrderOerall />
            case 2:
                return <ProductDetail />
            case 3:
                return <PaymentHistory />
            default:
                return <div>1</div>
        }
    }

    const checkPlan = async () => {
        data!.error_total_plan = undefined
        console.log(data?.OrderReferenceInComePlan?.totalActualMoneyInBill)
        console.log(data?.OrderReferenceInComePlan?.value_total)
        console.log(data?.OrderReferenceInComePlan?.totalMoneyInColectionPlan)
        console.log(data?.OrderReferenceInComePlan?.value_total)


        if (Number(data?.OrderReferenceInComePlan?.totalActualMoneyInBill) >= Number(data?.OrderReferenceInComePlan?.value_total)) {
            data!.error_total_plan = "error_no_missing_plan"
            return false
        }
        if (Number(data?.OrderReferenceInComePlan?.totalMoneyInColectionPlan) != Number(data?.OrderReferenceInComePlan?.value_total)) {
            data!.error_total_plan = "error_total_plan"
            return false
        }
        if (Number(data?.OrderReferenceInComePlan?.totalMoneyInColectionPlan) == Number(data?.OrderReferenceInComePlan?.value_total)) {
            data!.error_total_plan = "error_total_plan_money"
            return false
        }
        return true
    }

    const handleConfirmInComPlan = async () => {
        try {
            showLoading()
            let checkTotalPlan = await checkPlan()
            if (checkTotalPlan) {
                let res = await addMutipleIncomePlan()
                if (res.status) {
                    Toast(res.message || "Success", "success")
                    onCloseModal(false)
                    onRefreshPayment()
                } else {
                    Toast(res.message || "error", "error")
                }
            }
            hideLoading()
        } catch (e) {
            console.log(e)
            hideLoading()
        }
    }

    useEffect(() => {
        if (loading) {
            showLoading()
        } else {
            hideLoading()
        }

    }, [loading])

    return (
        <Modal
            className='modal-detail-order'
            style={{ top: "5vh", padding: 0, paddingLeft: "12%", paddingRight: "10%" }}
            bodyStyle={{ height: "90vh", padding: 0 }}
            closable={false}
            width={"100vw"}
            footer={null}
            open={openModal} >
            <div className='flex flex-col w-full h-full'>
                <div className="flex flex-row justify-between border-b border-gray-100 items-center p-3">
                    <div className="flex flex-row text-llg font-medium">
                        <span className="font-medium">{t("add_planning_to_order")} #{data?.OrderReferenceInComePlan?.code}</span>
                    </div>
                    <ButtonIcon
                        size='xs'
                        icon="close-outline"
                        onClick={() => onCloseModal(false)}
                    />
                </div>
                <div className="h-full flex flex-col">
                    <div className='p-4 flex flex-row gap-4'>
                        <div className='w-2/5 flex flex-col space-y-3'>
                            <div className='flex flex-col'>
                                <div className='flex flex-row items-center space-x-2 font-medium text-llg'>
                                    <IconBase icon='profile-outline' size={16} />
                                    <span>{data?.OrderReferenceInComePlan?.buyer_name}</span>
                                    {data?.OrderReferenceInComePlan?.buyer_phone_number && <span>- {data?.OrderReferenceInComePlan?.buyer_phone_number}</span>}
                                </div>
                                <span className='text-lmd'>{data?.OrderReferenceInComePlan?.buyer_address}</span>
                            </div>
                            <div className='flex flex-col space-y-2 text-lmd'>
                                <span className='font-medium'>{t("receiver")}</span>
                                <div className='flex flex-col'>
                                    <span>{data?.OrderReferenceInComePlan?.shipping_address?.name} - {data?.OrderReferenceInComePlan?.shipping_address?.phone_number}</span>
                                    <span>{data?.OrderReferenceInComePlan?.shipping_address?.address} {data?.OrderReferenceInComePlan?.shipping_address?.ward} {data?.OrderReferenceInComePlan?.shipping_address?.district} {data?.OrderReferenceInComePlan?.shipping_address?.province}</span>
                                </div>
                            </div>
                        </div>
                        <div className='w-3/5 flex flex-col gap-2'>
                            <div className='flex flex-row items-center justify-end w-full gap-2'>
                                <span className='text-lmd'>{t("unpaid_per_total")}</span>
                                <div className='flex flex-row items-center'>
                                    <span className='font-medium text-2xl'>{currencyFormat(Number(data?.OrderReferenceInComePlan?.totalMoneyUncollectionCompareToPlan))}/</span>
                                    <span className='text-lmd text-gray-600 translate-y-1'>{currencyFormat(Math.round(Number(data?.OrderReferenceInComePlan?.value_total)))}</span>
                                </div>
                            </div>
                            <div className='w-full bg-gray-50'>
                                <div className='w-full flex flex-row p-2 items-center justify-between font-medium text-lmd border'>
                                    <span>{t("customer_debt")}</span>
                                    <button>
                                        <span className='text-blue-400'>{t("transition")}</span>
                                    </button>
                                </div>
                                <div className='flex flex-row border-b w-full text-center h-[46px]'>
                                    <div className='flex-1 border-r flex flex-col text-center'>
                                        <span className=''>{t("undue")}</span>
                                        <span className=''>({t("day")})</span>
                                    </div>
                                    <div className='flex-1 border-r text-center'>30-36</div>
                                    <div className='flex-1 border-r text-center'>61-90</div>
                                    <div className='flex-1 border-r text-center'>91-120</div>
                                    <div className='flex-1 border-r text-center'>121-150</div>
                                    <div className='flex-1 border-r text-center'>{">151"}</div>
                                </div>
                                <div className='flex flex-row border-b w-full h-[40px]'>
                                    <div className='flex-1 border-r flex flex-cols items-center justify-center'>0</div>
                                    <div className='flex-1 border-r flex flex-cols items-center justify-center'>0</div>
                                    <div className='flex-1 border-r flex flex-cols items-center justify-center'>0</div>
                                    <div className='flex-1 border-r flex flex-cols items-center justify-center'>0</div>
                                    <div className='flex-1 border-r flex flex-cols items-center justify-center'>0</div>
                                    <div className='flex-1 border-r flex flex-cols items-center justify-center'>0</div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className='flex flex-col w-full h-full'>
                        <Tabs
                            hideAdd
                            tabBarStyle={{ marginBottom: 0, paddingInline: 8, paddingBottom: 0, height: 28 }}
                            onChange={(index) => setActiveIndex(Number(index))}
                            tabBarGutter={0}
                        >
                            {dataTab.map((el, index) =>
                                <Tabs.TabPane
                                    tab={
                                        <div className={classNames('flex flex-row items-center space-x-1 px-4 ', { "border-b-1 rounded border-blue-600": activeIndex === index })}>
                                            <span className={classNames('font-normal', { "text-blue-600": activeIndex === index })}>{el.name}</span>
                                        </div>
                                    }
                                    key={String(index)}
                                >
                                    {renderTab(el.id, data?.OrderReferenceInComePlan)}
                                </Tabs.TabPane>
                            )}
                        </Tabs>
                    </div>
                </div>
                <div className='flex flex-row justify-end space-x-2 p-2 border-t border-gray-100'>
                    <ButtonBase
                        size='small'
                        template='ActionBase'
                        label={t("close1") || ""}
                        onClick={() => onCloseModal(false)}
                    />
                    <ButtonBase
                        iconLeft='complete-outline'
                        size='small'
                        template='ActionBlue'
                        label={t("add_planning") || ""}
                        onClick={() => handleConfirmInComPlan()}
                    />
                </div>
            </div>
        </Modal >
    )
}));
