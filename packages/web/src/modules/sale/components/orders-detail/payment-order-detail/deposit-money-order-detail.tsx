import classNames from "classnames"
import { currencyFormat } from "core-common"
import { PaymentMethodModel } from "core-model"
import { useSaleOrdersContext } from "core-modules"
import { AccountingAPI, PaymentsAPI } from "core-server"
import { observer } from "mobx-react"
import moment from "moment"
import { useEffect, useMemo, useState } from "react"
import { useTranslation } from "react-i18next"
import { CollapseExtend, IconBase, ImageView, Loading } from "web-components"

export const DepositMoneyOrderDetail = observer(() => {
    const [t] = useTranslation('order', { keyPrefix: 'order_detail' })
    const [dataDeposit, setDataDeposit] = useState<any[]>([])
    const { itemView, isShowContent, handleToggleStateContent } = useSaleOrdersContext()
    const [isFetching, setFetching] = useState(false)
    const [listPaymentMethod, setListPaymentMethod] = useState<PaymentMethodModel[]>([])

    const renderRefunded = (isRefunded: number) => {
        if (isRefunded === 0) {
            return t('deposit_not_refunded')
        }
        if (isRefunded === 1) {
            return t('deposit_refunded')
        }
        return t('undetermined')
    }

    useEffect(() => {
        PaymentsAPI.listPaymentMethod({ page_size: 100, is_active: 1 }).then((res) => {
            if (res.Status) {
                setListPaymentMethod(res.Data.data)
            }
        });
    }, [itemView]);

    const getDepositByOrder = async () => {
        setFetching(true)
        const params = {
            order_id: itemView?.id,
            type: 1, // 1: Đơn hàng, 2: Hợp đồng
        }
        const resApi = await AccountingAPI.getAllRefundDeposit(params)
        if (resApi.Status) {
            setDataDeposit(resApi?.Data?.data)
        }
        setFetching(false)
    }

    useMemo(async () => {
        await getDepositByOrder()
    }, [itemView])
    const renderStatus = (isConfirmed: number) => {
        if (isConfirmed === 0) {
            return t('not_deposited')
        }
        if (isConfirmed === 1) {
            return t('deposit_refunded')
        }
        return t('undetermined')
    }

    return (
        <div className="text-lmd text-gray-900 border-b border-gray-100">
            <div className={classNames("py-1 px-3 flex items-center justify-between  text-gray-700", {
                "border-b border-gray-100": isShowContent('deposit')
            })}>
                <span className="font-medium">{t('deposit')}</span>
                <div className="flex items-center gap-1.5">
                    <span>{t('status')}:</span>
                    <span className="font-medium">{renderRefunded(dataDeposit[0]?.is_refunded)}</span>
                    <button
                        onClick={() => handleToggleStateContent('deposit')}
                        className="w-6 h-6 rounded-full flex items-center justify-center hover:bg-gray-100 hover:text-green-400"
                    >
                        {isShowContent('deposit') && <IconBase icon="arrowdown" size={16} color={"currentColor"} />}
                        {!isShowContent('deposit') && <IconBase icon="arrowright" size={16} color={"currentColor"} />}
                    </button>
                </div>
            </div>
            <CollapseExtend isOpen={(isShowContent('deposit'))}>
                {(!isFetching && dataDeposit) && dataDeposit.map((it, index) => (
                    <>

                        <div className="flex flex-row items-start justify-between">
                            <div className="flex flex-col gap-2 text-lmd text-gray-900 px-3 py-2.5 ">
                                <div className="flex items-center gap-1">
                                    <span>{t('deposits')}:</span>
                                    <span>{`${currencyFormat(Number(it?.amount))}`}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                    <span>{t('deadline_for_deposit_payment')}:</span>
                                    <span>{moment(it?.maturity_at).format("DD/MM/YYYY")}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                    <span>{t('deposit_date')}:</span>
                                    <span>{it?.actually_maturity_at ? moment(it?.actually_maturity_at).format("DD/MM/YYYY") : t('no_have')}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                    <span>{t('deposit_refund_deadline')}:</span>
                                    <span>{moment(it?.refund_at).format("DD/MM/YYYY")}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                    <span>{t('deposit_refund_date')}:</span>
                                    <span>{it?.actually_refund_at ? moment(it?.actually_refund_at).format("DD/MM/YYYY") : t('no_have')}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                    <span>{t('deposit_status')}:</span>
                                    <span className="font-medifum">{renderRefunded(it?.is_refunded)}</span>
                                </div>
                            </div>
                            <div className="min-w-[360px] flex-none flex flex-col gap-2 p-3">
                                <span>{t('deposit_account')}</span>
                                {it?.income_sheet ? <div className="border border-gray-100 flex items-center justify-between p-2">
                                    <div className="flex items-center gap-2">
                                        <ImageView src={it?.income_sheet?.money_account?.bank_logo} className="w-[78px] h-[34px] px-[1px] py-[2px] border border-gray-100 rounded-sm object-cover" />
                                        <div className="flex flex-col gap-1">
                                            <span>{it?.income_sheet?.money_account?.owner}</span>
                                            <span className="text-lxs text-gray-500">{it?.income_sheet?.money_account?.number}</span>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-1 text-lxs text-blue-600">
                                        <IconBase icon="money" size={14} color={"currentColor"} />
                                        <span>
                                            {listPaymentMethod?.find((item) => item.id === it?.income_sheet?.payment_method_id)?.name}
                                        </span>
                                    </div>
                                </div> : <div className="text-gray-500">{t('no_information')}</div>}

                            </div>
                        </div>
                    </>
                ))}
                {(!isFetching && dataDeposit.length === 0) &&
                    <div className="h-[120px] text-gray-500 p-3 flex items-center justify-center">
                        {t('no_information')}
                    </div>}
                {isFetching && <div className="h-[120px] text-gray-500 p-3 flex items-center justify-center">
                    <Loading />
                </div>}
            </CollapseExtend>

        </div>
    )
})
