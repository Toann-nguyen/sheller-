import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { IBill } from "core-server";
import moment from "moment";
import { useReducer, useRef } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { BillDetailModal } from "../../containers/modal-bill-detail/bill-detail-modal";

interface IProps {
    item: IBill;
}

export const ItemPayment = ({ item }: IProps) => {
    const [t] = useTranslation("payment", { keyPrefix: "item_bill" })
    const modalBillRef = useRef<any>();
    const [, forceUpdate] = useReducer(x => x + 1, 0);
    return <div className="w-full hover:bg-gray-50">
        <BillDetailModal ref={modalBillRef} bill={item} forceUpdate={forceUpdate} />
        <button className="px-3 py-2 border-b w-full flex flex-row space-x-2"
            onClick={(e) => {
                modalBillRef.current.open()
                e.stopPropagation()
            }
            }
        >
            <div className='flex flex-col justify-center items-center '>
                <IconBase icon="bill-outline" size={24} />
                {(!item.payment_date_by_acc && !item.payment_date) &&
                    <span className='text-xs'>{t("not_found")}</span>
                }
                {(item.payment_date_by_acc || item.payment_date) &&
                    <span className='text-xs'>{moment(item.payment_date_by_acc || item.payment_date).format('DD/MM/YYYY')}</span>
                }
                {moment(item.payment_date_by_acc || item.payment_date).format('DD/MM/YYYY') === moment().format('DD/MM/YYYY') &&
                    <span className='text-xs'>({t("today")})</span>
                }
                {moment(item.payment_date).startOf('date').valueOf() < moment().startOf('date').valueOf() && item.status === 1 &&
                    <span className="text-xs text-red-400">{t('overtime')}</span>
                }
            </div>
            <div className="flex flex-row justify-between w-full">
                <div className='flex flex-col w-full items-start '>
                    <span className='font-medium'>{item.code}</span>
                    <span style={{ color: item.status === 1 ? Colors.orange[400] : Colors.blue[400] }}>{item.status === 2 ? item.confirmation_status_title : item.status_title}</span>
                    <div className='flex flex-row justify-between items-center w-full'>
                        <span className='text-xs'>{item.title}</span>
                    </div>
                </div>
                <div className="flex flex-none flex-col items-end">
                    <span className='font-medium'>{currencyFormat(item.amount)} {CURRENCY_MONEY.VND}</span>
                    {item.real_amount &&
                        <span className='font-medium'>{t("real_amount")}: {currencyFormat(Number(item.real_amount))} {CURRENCY_MONEY.VND}</span>
                    }
                </div>
            </div>
        </button>
    </div>
}