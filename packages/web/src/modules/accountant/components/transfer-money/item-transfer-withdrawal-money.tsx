import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { TRANSFER_WITHDRAWAL_MONEY_TYPE, TransferWithdrawalMoneyModel } from "core-model";
import { TransferWithdrawalMoneyContextType, useCreateTransferWithdrawalMoneyContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useContext, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { ImageView } from "web-components";

interface IProps {
    context: any;
    item: TransferWithdrawalMoneyModel;

}

const LIST_TYPE = [
    {
        key: TRANSFER_WITHDRAWAL_MONEY_TYPE.BILL,
        label: 'bill',
        textColor: 'text-green-500',
        bgColor: 'bg-green-50'
    },
    {
        key: TRANSFER_WITHDRAWAL_MONEY_TYPE.INTERNAL_ACCOUNT,
        label: 'internal_account',
        textColor: 'text-purple-500',
        bgColor: 'bg-purple-100'
    },
    {
        key: TRANSFER_WITHDRAWAL_MONEY_TYPE.OTHER,
        label: 'other_account',
        textColor: 'text-orange-400',
        bgColor: 'bg-orange-50'
    }
]

export const ItemTransferWithdrawalMoney = observer(({ context, item }: IProps) => {
    const [t] = useTranslation('accountant', { keyPrefix: 'transfer_money' });
    const [openModal, setOpenModal] = useState(false);
    const { setItemUpdate, setCreate, onRefresh } = useContext(context) as TransferWithdrawalMoneyContextType;
    const { handleUpdateStatusTransferMoney } = useCreateTransferWithdrawalMoneyContext();
    const navigate = useNavigate();
    return (
        <div
            onClick={e => {
                e.stopPropagation()
                setItemUpdate(item);
                navigate(`/accountant/transfer_withdrawal_money/${item.id}`)
            }}
            key={item.id}
            className="w-full px-3 py-2 flex flex-col gap-3 justify-between cursor-pointer hover:shadow-md">
            <div className="w-full flex flex-row items-center justify-between">
                <span className="text-llg text text-gray-700 font-medium">#{item?.code}</span>
            </div>
            <div className="w-full flex flex-row gap-3">
                <div className="flex-none min-w-[134px] w-[12%] text-lmd flex flex-col gap-1.5">
                    <span className=" text-gray-700">{moment(item?.created_at).format('HH:MM DD/MM/YYYY')}</span>
                    {item.type === TRANSFER_WITHDRAWAL_MONEY_TYPE.BILL && (
                        <div style={{ width: 'fit-content' }} className="rounded-full bg-green-50 text-green-500 py-1 px-2">
                            {t('bill')}
                        </div>
                    )}
                    {item.type === TRANSFER_WITHDRAWAL_MONEY_TYPE.INTERNAL_ACCOUNT && (
                        <div style={{ width: 'fit-content' }} className="rounded-full bg-purple-100 text-purple-500 py-1 px-2">
                            {t('internal_account')}
                        </div>
                    )}
                    {item.type === TRANSFER_WITHDRAWAL_MONEY_TYPE.OTHER && (
                        <div style={{ width: 'fit-content' }} className="rounded-full bg-orange-50 text-orange-400 py-1 px-2 ">
                            {t('other_account')}
                        </div>
                    )}
                    <div style={{ width: 'fit-content' }} className="rounded-full bg-blue-50 text-blue-600 py-1 px-2 ">
                        {item.transfer_type === 1 ? t('cash') : t('transfer')}
                    </div>
                </div>
                <div className="flex flex-row w-full gap-3">
                    <div className="min-w-[324px] w-[41.1%] flex flex-col">
                        <span className="text-lmd text-gray-500 mb-1">{t('beneficiaries')}:</span>
                        <span className="text-lmd text-gray-900 font-medium">{item?.destination_account?.owner}</span>
                        <span className="">{item?.content}</span>
                        <a>
                            {item?.expense_sheet?.id && `#${item?.expense_sheet?.code}`}
                        </a>
                    </div>
                    <div className="min-w-[296px] w-[40%] flex flex-col">
                        <span className="text-lmd text-gray-500  mb-1">{t('money_source')}</span>
                        <div className="flex flex-row items-center gap-1.5">
                            <ImageView src={item?.source_account?.bank_logo} className="h-9 w-[69px] rounded-[1px] object-cover py-1 px-0.5 border border-gray-100" />
                            <div className="flex flex-col gap-0.5">
                                <span className="text-llg font-medium text-gray-900">{item?.source_account?.number}</span>
                                <span className="text-lxs text-gray-700">
                                    {item?.source_account?.bank_name}
                                </span>
                            </div>
                        </div>
                    </div>
                    <div className="min-w-[162px] w-[15%] flex flex-col gap-2">
                        <div className="flex flex-col">
                            <span className="text-lmd text-gray-500  mb-1">{t('transfer_money')} ({CURRENCY_MONEY.VND})</span>
                            <span className="text-lmd font-medium text-gray-700">{currencyFormat(Number(item?.amount))}</span>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-lmd text-gray-500  mb-1">{t('fee_money')} ({CURRENCY_MONEY.VND})</span>
                            <span className="text-lmd font-medium text-gray-700">{currencyFormat(Number(item?.fee))}</span>
                        </div>
                    </div>
                </div>
                <div className="min-w-[54px] w-[5%]">

                </div>
            </div>
        </div >
    )
})