import { Tooltip } from "antd";
import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { CONFIRMATION_STATUS, IBill } from "core-server";
import { useCoreStores } from "core-store";
import moment from "moment";
import { useReducer, useRef } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { ConfirmationBillModal } from "../../containers/accountant-check-receipt/modal-bill-detail/confirmation-bill-modal";

interface IProps {
    item: IBill;
}

export const ItemPayment = ({ item }: IProps) => {
    const [t] = useTranslation("payment", { keyPrefix: "item_bill" })
    const modalBillRef = useRef<any>();
    const { cacheStore } = useCoreStores()
    const [, forceUpdate] = useReducer(x => x + 1, 0);

    let paymentMethod = cacheStore.listPaymentMethods.find(x => x.id === item.payment_method?.id)
    let accountMoney: any = undefined;
    if (paymentMethod && paymentMethod?.money_accounts) {
        accountMoney = paymentMethod?.money_accounts.find(x => x.id === item.money_account?.id);
    }

    let color = Colors.gray[700];
    let title = "";
    if (item.confirmation_status == CONFIRMATION_STATUS.CONFIRMATION_STATUS_DONE) {
        color = Colors.green[600];
        title = t("payment_success");
    }
    if (item.confirmation_status == CONFIRMATION_STATUS.CONFIRMATION_STATUS_NEED_CHECK) {
        color = Colors.orange[400];
        title = t("confirm_payment");
    }
    if (item.confirmation_status === CONFIRMATION_STATUS.CONFIRMATION_STATUS_NEW) {
        color = Colors.gray[700];
        title = t("check_receipt");
    }
    if (item.confirmation_status === CONFIRMATION_STATUS.CONFIRMATION_STATUS_FAILED) {
        color = Colors.red[400];
        title = t("confirm_error");
    }

    return < div className="w-full hover:bg-gray-50" >
        {item &&
            <ConfirmationBillModal ref={modalBillRef} bill={item} update={forceUpdate} />
        }
        <button className="px-3 py-2 border-b w-full flex flex-row space-x-2"
            onClick={(e) => {
                modalBillRef.current.open()
                e.stopPropagation()
            }}
        >
            <div className="flex flex-row w-full justify-between">
                <div className="w-1/3 flex flex-col justify-start items-start space-y-1">
                    <div className="flex flex-row items-center space-x-1">
                        <span className="text-llg font-medium text-gray-900">{item && item.code}</span>
                        <span className="text-lmd text-gray-900">({moment(item.created_at, "YYYY-MM-DD HH:mm:ss").format('HH:mm DD/MM/YYYY')})</span>
                    </div>
                    <div className="items-center flex flex-row space-x-1">
                        <IconBase icon="bill-outline" size={16} />
                        <span className="text-lmd text-blue-600">{t("order")} #{item.order && item.order.code}</span>
                        <span className="text-lmd text-gray-700">({currencyFormat(Number(item.order?.value_total))} {CURRENCY_MONEY.VND})</span>
                    </div>
                    <div className="flex flex-row space-x-1 items-center">
                        <Tooltip title={item.created_by.text}
                            overlayStyle={{ zIndex: 99999 }}
                        >
                            <div className="w-5 h-5 flex-none bg-blue-600 rounded-full flex justify-center items-center">
                                <span className="text-xs text-white">{item.created_by.text.charAt(0).toLocaleUpperCase()}</span>
                            </div>
                        </Tooltip>

                        {(item.confirmation_status === 3) && moment(item?.payment_date).startOf('date').valueOf() >= moment().startOf('date').valueOf() &&
                            <span className='text-lmd text-gray-900'>{t("over_pay_date")}: {moment(item?.payment_date).format('DD/MM/YYYY')}</span>
                        }
                        {(item.confirmation_status === 3) && moment(item?.payment_date).startOf('date').valueOf() < moment().startOf('date').valueOf() &&
                            <span className='text-lmd text-yellow-400'>{t("over_pay_date")}: {moment(item?.payment_date).format('DD/MM/YYYY')}</span>
                        }
                        {(item.confirmation_status === 4 || !item.confirmation_status) &&
                            <span className='text-lmd text-red-400'>{t("over_pay_date")}: {moment(item.payment_date).format('DD/MM/YYYY')}</span>
                        }
                        {item.confirmation_status == 2 &&
                            <span className='text-lmd text-gray-900'>{t("over_pay_date")}: {moment(item.payment_date).format('DD/MM/YYYY')}</span>
                        }
                        {item.confirmation_status == 1 && moment(item?.payment_date).startOf('date').add('day', -3).valueOf() < moment().startOf('date').valueOf() &&
                            <span className='text-lmd text-red-400'>{t("over_pay_date")}: {moment(item.payment_date).format('DD/MM/YYYY')}</span>
                        }
                        {item.confirmation_status == 1 && moment(item?.payment_date).startOf('date').valueOf() > moment().startOf('date').valueOf() &&
                            <span className='text-lmd text-gray-900'>{t("over_pay_date")}: {moment(item.payment_date).format('DD/MM/YYYY')}</span>
                        }
                    </div>
                </div>
                <div className="w-1/3 flex flex-col justify-start items-start space-y-1">
                    <span className="text-gray-500">{t("account_bank")}</span>
                    {accountMoney ?
                        <>
                            <div className="flex flex-row">
                                <div className="aspect-[16/9] h-7 flex-none">
                                    <img src={accountMoney?.logo || "/images/icons-new/icon-bank.png"}
                                        className="aspect-[16/9] h-7 flex-none object-contain"
                                    />
                                </div>
                                <div className="flex flex-col justify-start items-start">
                                    <span className="text-xs font-medium text-gray-700">{accountMoney?.bank_name} ({accountMoney?.account_type?.text})</span>
                                    <span className="text-xs text-gray-700">{accountMoney?.number}</span>
                                </div>
                            </div>
                            <span className="text-lmd">{item.payment_method.name}</span>
                        </>
                        :
                        <span className="text-orange-400">{t('not_account_payment')}</span>
                    }
                </div>
                <div className="w-1/3 flex flex-none flex-col">
                    <div className="flex flex-row">
                        <div className="flex flex-col items-start w-40 space-y-1">
                            <span className="text-gray-500 text-xs">{t("need_pay")}</span>
                            <span className='font-medium text-gray-700'>{currencyFormat(Number(item.amount))}</span>
                        </div>
                        <div className="flex flex-col items-start w-40 space-y-1">
                            <span className="text-gray-500 text-xs">{t("real_value")}</span>
                            <span className='font-medium text-gray-700'>{currencyFormat(Number(item.real_amount_by_acc))}</span>
                        </div>
                    </div>
                </div>
                <div className="w-[100px] flex items-center justify-center">
                    <span style={{ color: color }}>{title}</span>
                </div>
            </div>
        </button>
    </div >
}