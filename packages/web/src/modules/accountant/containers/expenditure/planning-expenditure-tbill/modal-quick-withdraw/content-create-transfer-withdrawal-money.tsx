import { changQtyToNumber, currencyFormat, currencyFormatToInt } from "core-common";
import { FORM_TYPE_TRANSFER_MONEY, TRANSFER_WITHDRAWAL_MONEY_TYPE } from "core-model";
import { useCreateTransferWithdrawalMoneyContext, useExpenseBillDetailContext } from "core-modules";
import { observer } from "mobx-react";
import { useRef } from "react";
import { useTranslation } from "react-i18next";
import { ListSourceAccountTransferWithdrawalMoney } from "src/modules/accountant/components/transfer-money/create-transfer-withdrawal-money/list-source-account-transfer-withdrawal-money";
import { onChangeToNumber } from "web-common";
import { InputEditing, RadioGroup } from "web-components";
import { SelecBanks } from "web-container";


export const ContentCreateTransferWithdrawalMoney = observer(() => {
    const [t, i18n, ready] = useTranslation('accountant', { keyPrefix: 'transfer_money' });
    const { data, onSelectRefenecSubject, clearData } = useCreateTransferWithdrawalMoneyContext();
    const { data: dataDetail, loading } = useExpenseBillDetailContext();
    const inputCurrencyRef = useRef<any>();


    const DATA_FORM_TYPE_TRANSFER_MONEY = [
        { value: FORM_TYPE_TRANSFER_MONEY.CASH, label: t("cash") },
        { value: FORM_TYPE_TRANSFER_MONEY.BANK, label: t("transfer") },
    ]



    return (
        <div className="flex flex-col gap-1 p-3 w-[100%]">
            <div className="flex min-h-[22px] flex-row gap-2 items-center">
                <span className="text-lmd w-[120px] flex-none text-gray-900 text-right ">
                    {data.type === TRANSFER_WITHDRAWAL_MONEY_TYPE.BILL ? t('bill') : t('source_account')}:
                </span>
                <div className="">
                    <span>{data.expanse_sheets?.code}</span>
                </div>
            </div>
            <div className="flex flex-col w-[600px] ">
                <div className="flex flex-row items-center justify-between w-full">
                    <div className="flex min-h-[22px] items-center gap-2">
                        <span className="text-lmd w-[120px] flex-none text-gray-900 text-right ">
                            {t('price')} {'('}{t('currency_code')}{')'}:
                        </span>

                        <InputEditing
                            value={currencyFormat(Number(data?.amount))}
                            onChange={value => data.amount = onChangeToNumber(currencyFormatToInt(value))!}
                            className="w-full focus:outline-none"
                            placeholder="0"
                            disabled={true}
                        />
                    </div>
                    <div className="flex min-h-[22px] items-center gap-2">
                        <span className="text-lmd w-[120px] flex-none text-gray-900 text-right ">
                            {t('fee')} {'('}{t('currency_code')}{')'}:
                        </span>
                        <InputEditing
                            value={currencyFormat(Number(data?.fee))}
                            onChange={value => data.fee = onChangeToNumber(currencyFormatToInt(value))!}
                            className="w-full focus:outline-none"
                            placeholder="0"
                        />
                    </div>
                </div>
                <div className="flex gap-2">
                    <span className="text-lmd w-[120px] flex-none text-gray-900 text-right ">

                    </span>

                    {data.err_amount && <span className="text-red-400 text-xs">{t(data.err_amount)}</span>}
                </div>
            </div>
            <div className="flex flex-row w-[600px] space-x-10 items-center">
                <div className="min-h-[22px] flex flex-row gap-2 items-center">
                    <span className="text-md w-[120px] flex-none text-gray-900 text-right ">
                        {t('receiver')}:
                    </span>
                    <span className="line-clamp-1">{data?.expanse_sheets?.receiver_name || t('not_have')}</span>
                </div>
                <div className="min-h-[22px] flex flex-row gap-2 items-center">
                    <span className="text-md w-[120px] flex-none text-gray-900 text-right ">
                        {t('phoen_number')}:
                    </span>
                    <InputEditing
                        ref={inputCurrencyRef}
                        value={data.receiver_information?.phone_number}
                        onChange={value => {
                            let qty = changQtyToNumber(value, inputCurrencyRef);
                            data.receiver_information!.phone_number = qty
                        }}
                        className=" focus:outline-none"
                    />
                </div>
            </div>
            <div className="flex flex-row items-center">
                <span className="text-md w-[120px] flex-none text-gray-900 text-right ">
                    {t('form')}:
                </span>
                <RadioGroup
                    value={data.transfer_type}
                    data={DATA_FORM_TYPE_TRANSFER_MONEY}
                    onChange={(value) => {
                        data.transfer_type = value
                    }}
                />
            </div>

            <div className="flex min-h-[22px] items-center gap-2">
                <span className="text-lmd w-[120px] flex-none text-gray-900 text-right ">
                    {t('transfer_content')}:
                </span>
                <InputEditing
                    value={data.content}
                    onChange={value => data.content = value}
                    className=" focus:outline-none"
                    placeholder={t("enter_transfer_content")!}
                />
            </div>
            <div className="flex items-center min-h-[22px]">
                <span className="text-lmd  w-[120px] flex-none text-gray-900 text-right ">
                    {t('receiver_account')}:
                </span>
            </div>
            {data.transfer_type == FORM_TYPE_TRANSFER_MONEY.CASH ?
                <div className="flex flex-col w-1/2 items-">
                    <span className="text-lmd flex-none text-gray-900 bg-gray-50 py-2 px-2 w-1/2 text-center">
                        {t("accept_cash")}
                    </span>
                </div>
                :

                <div className="flex flex-col gap-1 w-[600px]">
                    <div className="min-h-[22px] flex flex-row gap-2 items-center w-[600px]">
                        <span className="text-lmd w-[120px] flex-none text-gray-900 text-right ">
                            {t('bank')}:
                        </span>
                        <SelecBanks
                            label={t('select_bank') || ''}
                            placeholder={t('select_bank') || ''}
                            onSelect={value => data.bank = value}
                            item={data.bank}
                        />
                    </div>
                    <div className="min-h-[22px] flex flex-row gap-2 items-center">
                        <span className="text-lmd w-[120px] flex-none text-gray-900 text-right ">
                            {t('account_number')}:
                        </span>
                        <InputEditing
                            value={data?.account_number}
                            onChange={value => data.account_number = value}
                            placeholder={t("enter_account_number")!}
                        />
                    </div>
                    <div className="min-h-[22px] flex flex-row gap-2 items-center">
                        <span className="text-lmd w-[120px] flex-none text-gray-900 text-right ">
                            {t('owner')}:
                        </span>
                        <InputEditing
                            value={data?.owner}
                            onChange={value => {
                                data!.owner = value;
                            }}
                            placeholder={t("enter_owner")!}
                        />
                    </div>
                </div>}
            <div className="flex items-center gap-2 my-1">
                <span className={`text-lmd w-[120px] flex-none text-gray-900 text-right ${data.type === TRANSFER_WITHDRAWAL_MONEY_TYPE.OTHER && 'font-medium'}`}>
                    {TRANSFER_WITHDRAWAL_MONEY_TYPE.BILL === data.type ? t('source_account') : t('destination_account')}:
                </span>
            </div>
            <ListSourceAccountTransferWithdrawalMoney
                idActive={dataDetail.billDetail?.money_account?.id}
            />
        </div>
    )
})