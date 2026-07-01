import { Modal, Tabs } from 'antd';
import classNames from 'classnames';
import { currencyFormat } from 'core-common';
import { BUYER_FOR, ORDER_TYPE } from 'core-model';
import { useManagementAccountantBillsContext, useOrderPlanDetailContext } from 'core-modules';
import { observer } from 'mobx-react';
import { forwardRef, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { hideLoading, showLoading } from 'web-common';
import { ButtonBase, ButtonIcon, Toast } from 'web-components';
import { DebtCustomerOrderDetail } from './debt-customer-order-detail';
import "./modal-detail-order.css";
import { OrderOverAll } from './order-overall';
import { PaymentHistory } from './payment-history';
import { ProductDetail } from './product-detail';

interface IProps {
    openModal: boolean
    onCloseModal: (value) => void
}

export const ModalOrderDetail = observer(forwardRef(({ openModal, onCloseModal }: IProps, ref) => {
    const [activeIndex, setActiveIndex] = useState<number>(0)
    // const [t] = useTranslation("accountant", { keyPrefix: "list" });
    const [t] = useTranslation("order", { keyPrefix: "order_detail" });
    const { onRefresh } = useManagementAccountantBillsContext()
    const { data, loading, addMutipleIncomePlan } = useOrderPlanDetailContext()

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
                return <OrderOverAll data={data} />
            case 2:
                return <ProductDetail data={data} />
            case 3:
                return <PaymentHistory />
            default:
                return <div>1</div>
        }
    }


    const checkPlan = async () => {
        data!.error_total_plan = undefined
        if (Number(data?.totalActualMoneyInBill) >= Number(data?.value_total)) {
            data!.error_total_plan = "error_no_missing_plan"
            return false
        }
        if (Number(data?.totalMoneyInColectionPlan) < Number(data?.value_total)) {
            data!.error_total_plan = "error_total_plan"
            return false
        }
        if (data?.totalMoneyUncollectionCompareToPlan == 0) {
            return Toast(t("error_no_missing_plan"), "warning")
        }
        return true
    }

    const handleConfirmInComPlan = async () => {
        let checkTotalPlan = await checkPlan()
        if (checkTotalPlan) {
            showLoading()
            let res = await addMutipleIncomePlan()
            if (res.status) {
                Toast(res.message || "Success", "success")
                onCloseModal(false)
                onRefresh()
            } else {
                Toast(res.message || "error", "error")
            }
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


    const renderBuyerInfo = () => {
        if (data?.type?.includes(ORDER_TYPE.TYPE_POS)) {
            return (
                <>
                    <div className="flex items-center gap-1">
                        <span className="text-lmd font-medium text-gray-900">{data?.buyer_for_info?.name}</span>
                        <div className="flex-none w-[1px] h-4 bg-gray-200 mx-1">{""}</div>
                        <span>{data?.buyer_for_info?.phone_number ? data?.buyer_for_info?.phone_number : t('no_information')}</span>
                    </div>
                    {data?.buyer_for_info?.address ? <span>{`${data?.buyer_for_info?.address}`}</span> : <span>{t('no_information')}</span>}
                    {data?.buyer_for_info?.address_info?.province && (
                        <span>{`${data?.buyer_for_info?.address_info?.ward}, ${data?.buyer_for_info?.address_info?.district}, ${data?.buyer_for_info?.address_info?.province}`}</span>
                    )}
                </>
            )
        }
        if (data?.type?.includes(ORDER_TYPE.TYPE_TELESALES)) {
            return (
                <>
                    <div className="flex items-center gap-1">
                        <span className="text-lmd font-medium text-gray-900">{data?.buyer_info?.name}</span>
                        <div className="flex-none w-[1px] h-4 bg-gray-200 mx-1">{""}</div>
                        <span>{data?.buyer_info?.phone_number ? data?.buyer_info?.phone_number : t('no_information')}</span>
                    </div>
                    {data?.buyer_info?.address ? <span>{`${data?.buyer_info?.address}`}</span> : <span>{t('no_information')}</span>}
                    {data?.buyer_info?.ward && data?.buyer_info?.district && data?.buyer_info?.province && (
                        <span>{`${data?.buyer_info?.ward}, ${data?.buyer_info?.district}, ${data?.buyer_info?.province}`}</span>
                    )}
                </>
            )
        }
        return <></>
    }

    const renderBuyerGiveInfo = () => {
        if (data?.type?.includes(ORDER_TYPE.TYPE_POS)) {
            return (
                <>
                    <div className="flex items-center gap-1">
                        <span className="text-lmd font-medium text-gray-900">{data?.buyer_for_info?.name}</span>
                        <div className="flex-none w-[1px] h-4 bg-gray-200 mx-1">{""}</div>
                        <span>{data?.buyer_for_info?.phone_number ? data?.buyer_for_info?.phone_number : t('no_information')}</span>
                    </div>
                    {data?.buyer_for_info?.address_info?.address ? <span>{`${data?.buyer_for_info?.address_info?.address}`}</span> : <span>{t('no_information')}</span>}
                    {data?.buyer_for_info?.address_info?.ward && data?.buyer_for_info?.address_info?.district && data?.buyer_for_info?.address_info?.province && (
                        <span>{`${data?.buyer_for_info?.address_info?.ward}, ${data?.buyer_for_info?.address_info?.district}, ${data?.buyer_for_info?.address_info?.province}`}</span>
                    )}
                </>
            )
        }
        if (data?.type?.includes(ORDER_TYPE.TYPE_TELESALES)) {
            return (
                <>
                    <div className="flex items-center gap-1">
                        <span className="text-lmd font-medium text-gray-900">{data?.buyer_for_info?.address_info?.name}</span>
                        <div className="flex-none w-[1px] h-4 bg-gray-200 mx-1">{""}</div>
                        <span>{data?.buyer_for_info?.address_info?.phone_number ? data?.buyer_for_info?.address_info?.phone_number : t('no_information')}</span>
                    </div>
                    {data?.buyer_for_info?.address_info?.address ? <span>{`${data?.buyer_for_info?.address_info?.address}`}</span> : <span>{t('no_information')}</span>}
                    {data?.buyer_for_info?.address_info?.ward && data?.buyer_for_info?.address_info?.district && data?.buyer_for_info?.address_info?.province && (
                        <span>{`${data?.buyer_for_info?.address_info?.ward}, ${data?.buyer_for_info?.address_info?.district}, ${data?.buyer_for_info?.address_info?.province}`}</span>
                    )}
                </>
            )
        }
        return <></>
    }

    const renderReceiverInfo = () => {
        if (data?.type?.includes(ORDER_TYPE.TYPE_POS)) {
            return (
                <>
                    <div className="flex items-center gap-1">
                        <span className="text-lmd font-medium text-gray-900">{data?.buyer_for_info?.name}</span>
                        <div className="flex-none w-[1px] h-4 bg-gray-200 mx-1">{""}</div>
                        <span>{data?.buyer_for_info?.phone_number ? data?.buyer_for_info?.phone_number : t('no_information')}</span>
                    </div>

                    <span>{t("pick_up_in_store")}: <span className="text-gray-700 font-medium">{data?.pos_info?.name}</span> - {data?.pos_info?.phone_number}</span>
                    <span></span>
                    <span>{`${data?.pos_info?.address}, ${data?.pos_info?.ward}, ${data?.pos_info?.district}, ${data?.pos_info?.province}`}</span>
                </>
            )
        }
        if (data?.type?.includes(ORDER_TYPE.TYPE_TELESALES)) {
            <>
                <div className="flex items-center gap-1">
                    <span className="text-lmd font-medium text-gray-900">{data?.shipping_address?.address_infor?.name}</span>
                    <div className="flex-none w-[1px] h-4 bg-gray-200 mx-1">{""}</div>
                    <span>{data?.shipping_address?.address_infor?.phone_number ? data?.shipping_address?.address_infor?.phone_number : t('no_information')}</span>
                </div>
                {data?.buyer_for_info?.address_info?.address ?
                    <>
                        <span>{data?.shipping_address?.address_infor?.address}</span>
                        <span>{`${data?.shipping_address?.address_infor?.ward}, ${data?.shipping_address?.address_infor?.district}, ${data?.shipping_address?.address_infor?.province}`}</span>
                    </> : <span>{t('no_information')}</span>}
            </>
        }
        return <>
            <div className="flex items-center gap-1">
                <span className="text-lmd font-medium text-gray-900">{data?.shipping_address?.address_infor?.name}</span>
                <div className="flex-none w-[1px] h-4 bg-gray-200 mx-1">{""}</div>
                <span>{data?.shipping_address?.address_infor?.phone_number ? data?.shipping_address?.address_infor?.phone_number : t('no_information')}</span>
            </div>
            <span>{data?.shipping_address?.address_infor?.address}</span>
            <span>{`${data?.shipping_address?.address_infor?.ward}, ${data?.shipping_address?.address_infor?.district}, ${data?.shipping_address?.address_infor?.province}`}</span>
        </>
    }


    return (
        <Modal
            className='modal-order-v3-detail'
            closable={false}
            width={"100vw"}
            footer={null}
            open={openModal} >
            <div className='flex flex-col w-full h-full'>
                <div className="flex flex-row justify-between border-b border-gray-100 items-center p-3">
                    <div className="flex flex-row text-llg font-medium">
                        <span className="font-medium">{t("add_planning_to_order")} #{data?.code}</span>
                    </div>
                    <ButtonIcon
                        size='xs'
                        icon="close-outline"
                        onClick={() => onCloseModal(false)}
                    />
                </div>
                <div className="h-full flex flex-col overflow-y-auto">
                    <div className="flex flex-row">
                        <div className="flex flex-col gap-y-3 w-[360px] flex-none p-4">
                            <div className="flex flex-col gap-1 text-lmd border-gray-100">
                                <div className=" flex items-center gap-1.5 text-gray-900 font-medium text-lmd mb-1">
                                    <span>{t('customer_information')}</span>
                                </div>
                                {renderBuyerInfo()}
                            </div>
                            <div className="flex flex-col gap-1 text-lmd border-gray-100">
                                <div className=" flex items-center gap-1.5 text-gray-900 font-medium text-lmd mb-1">
                                    <span>{t('buy_for')}</span>
                                    <span className="text-blue-600 font-normal text-lmd px-2 py-0.5 bg-blue-50 rounded-full">
                                        {data?.shipping_address?.type === BUYER_FOR.ME && t('me')}
                                        {data?.shipping_address?.type === BUYER_FOR.OTHER && t('other')}
                                        {data?.shipping_address?.type === BUYER_FOR.BUSINESS && t('business')}
                                        {data?.type?.includes(ORDER_TYPE.TYPE_POS) && t('self')}
                                    </span>
                                </div>
                                {renderBuyerGiveInfo()}
                            </div>
                            <div className="flex flex-col gap-1 text-lmd">
                                <div className=" flex items-center gap-1.5 text-gray-900 font-medium text-lmd mb-1">
                                    <span>{t('recipient_information')}</span>
                                </div>
                                {renderReceiverInfo()}
                            </div>
                        </div>
                        <div className='w-full flex flex-col gap-2 px-4 py-2.5'>
                            <div className='flex flex-row items-center justify-end w-full gap-2'>
                                <span className='text-lmd'>{t("unpaid_per_total")}</span>
                                <div className='flex flex-row items-center'>
                                    <span className='font-medium text-2xl'>{currencyFormat(Number(data?.totalMoneyUncollectionCompareToPlan))}/</span>
                                    <span className='text-lmd text-gray-600 translate-y-1'>{currencyFormat(Math.round(Number(data?.value_total)))}</span>
                                </div>
                            </div>
                            <div className='w-full bg-gray-50'>
                                <div className='w-full flex flex-row p-2 items-center justify-between font-medium text-lmd border text-gray-900'>
                                    <span>{t("customer_debt")}</span>
                                </div>
                                <DebtCustomerOrderDetail orderId={data?.id} />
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
                                    {renderTab(el.id, data)}
                                </Tabs.TabPane>
                            )}
                        </Tabs>
                    </div>
                </div>
                <div className='flex flex-row justify-end space-x-2 p-2 border-t border-gray-100'>
                    <ButtonBase
                        size='small'
                        template='ActionBase'
                        label={t("back") || ""}
                        onClick={() => onCloseModal(false)}
                    />
                    <ButtonBase
                        iconLeft='complete-outline'
                        size='small'
                        template='ActionBlue'
                        label={t("add_income_plan") || ""}
                        onClick={() => handleConfirmInComPlan()}
                    />
                </div>
            </div>
        </Modal >
    )
}));
