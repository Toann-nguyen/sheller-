import { currencyFormat, currencyFormatToInt } from "core-common";
import { FORM_TYPE_TRANSFER_MONEY, TRANSFER_WITHDRAWAL_MONEY_RECEIVER_TYPE, TRANSFER_WITHDRAWAL_MONEY_TYPE } from "core-model";
import { useCreateTransferWithdrawalMoneyContext } from "core-modules";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import { useReducer } from "react";
import { useTranslation } from "react-i18next";
import { DropdownSelectExpenseSheets } from "src/based/containers/dropdown-select-expense-sheets";
import { DropdownSelectMoneyAccount } from "src/based/containers/dropdown-select-money-account";
import { ListSourceAccountTransferWithdrawalMoney } from "src/modules/accountant/components/transfer-money/create-transfer-withdrawal-money/list-source-account-transfer-withdrawal-money";
import { onChangeToNumber } from "web-common";
import { InputEditing, RadioGroup } from "web-components";
import { SelecBanks, SelectCityDistrictWard } from "web-container";


export const ContentCreateTransferWithdrawalMoney = observer(() => {
    const [t, i18n, ready] = useTranslation('accountant', { keyPrefix: 'transfer_money' });
    const { data, onSelectRefenecSubject, clearData, mappingAccountToBankObject } = useCreateTransferWithdrawalMoneyContext();
    const [_, forceUpdate] = useReducer(x => x + 1, 0)
    const { sessionStore } = useCoreStores()

    const DATA_TYPE_TRANSFER_MONEY = [
        { value: TRANSFER_WITHDRAWAL_MONEY_TYPE.BILL, label: t("bill") },
        { value: TRANSFER_WITHDRAWAL_MONEY_TYPE.INTERNAL_ACCOUNT, label: t("internal_account") },
        { value: TRANSFER_WITHDRAWAL_MONEY_TYPE.OTHER, label: t("other_account") },
    ]
    const DATA_RECEIVER_TRANSFER_MONEY = [
        { value: TRANSFER_WITHDRAWAL_MONEY_RECEIVER_TYPE.PERSONAL, label: t("personal") },
        { value: TRANSFER_WITHDRAWAL_MONEY_RECEIVER_TYPE.COMPANY, label: t("enterprise") },
    ]

    const DATA_FORM_TYPE_TRANSFER_MONEY = [
        { value: FORM_TYPE_TRANSFER_MONEY.CASH, label: t("cash") },
        { value: FORM_TYPE_TRANSFER_MONEY.BANK, label: t("transfer") },
    ]

    return (
        <div className="flex flex-col gap-1 p-3 w-[100%]">
            <div className="flex flex-row items-center gap-2">
                <span className="text-md w-[120px] flex-none text-gray-900 text-right ">
                    {t('implementer')}:
                </span>
                <span className="text-md">{sessionStore?.profile?.fullname}</span>
            </div>
            <div className="flex flex-row items-center">
                <span className="text-md w-[120px] flex-none text-gray-900 text-right ">
                    {t('transfer_money')}:
                </span>
                <RadioGroup
                    value={data.type}
                    data={DATA_TYPE_TRANSFER_MONEY}
                    onChange={(value) => {
                        data.type = value
                        clearData()
                    }}
                />
            </div>
            <div className="flex min-h-[22px] flex-row gap-2">
                <span className="text-md w-[120px] flex-none text-gray-900 text-right ">
                    {data.type === TRANSFER_WITHDRAWAL_MONEY_TYPE.BILL ? t('bill') : t('source_account')}:
                </span>
                {data.type === TRANSFER_WITHDRAWAL_MONEY_TYPE.BILL &&
                    <DropdownSelectExpenseSheets
                        enter_text={t('select_expense_sheets')}
                        value={data.expanse_sheets}
                        onSelect={(value) => { onSelectRefenecSubject(value) }}
                        data={data}
                    />}
                {data.type === TRANSFER_WITHDRAWAL_MONEY_TYPE.INTERNAL_ACCOUNT &&
                    <DropdownSelectMoneyAccount
                        enter_text={t('select_source_account')}
                        value={data.source_account_reference}
                        onSelect={(value) => { onSelectRefenecSubject(value) }}
                        data={data}
                    />}
                {data.type === TRANSFER_WITHDRAWAL_MONEY_TYPE.OTHER &&
                    <DropdownSelectMoneyAccount
                        enter_text={t('select_source_account')}
                        value={data.source_account_reference}
                        onSelect={(value) => { onSelectRefenecSubject(value) }}
                        data={data}
                    />}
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
            {data.type !== TRANSFER_WITHDRAWAL_MONEY_TYPE.BILL &&
                <div className="flex flex-col w-[600px] ">
                    <div className="min-h-[22px] flex flex-row gap-2">
                        <span className="text-md w-[120px] flex-none text-gray-900 text-right ">
                            {t('owner')}:
                        </span>
                        <div className="flex flex-col w-full">
                            <InputEditing
                                value={data?.source_account_holder}
                                onChange={value => {
                                    data.source_account_holder = value;
                                }}
                                placeholder={t("enter_owner")!}
                            />
                            {data.err_source_account_holder && <span className="text-red-400 text-xs">{t(data.err_source_account_holder)}</span>}
                        </div>
                    </div>
                </div>
            }
            {data.type === TRANSFER_WITHDRAWAL_MONEY_TYPE.BILL &&
                <div className="flex flex-col w-[600px] ">
                    <div className="min-h-[22px] flex flex-row gap-2 items-center">
                        <span className="text-md w-[120px] flex-none text-gray-900 text-right ">
                            {t('receiver')}:
                        </span>
                        <span className="line-clamp-1">{data?.expanse_sheets?.receiver_name || t('not_have')}</span>
                    </div>
                </div>
            }

            <div className="flex flex-col w-[600px] ">
                <div className="flex flex-row items-start justify-between w-full">

                    <div className="flex flex-col">
                        <div className="flex min-h-[22px] items-center gap-2">
                            <span className="text-md w-[120px] flex-none text-gray-900 text-right ">
                                {t('price')} {'('}{t('currency_code')}{')'}:
                            </span>
                            <InputEditing
                                value={currencyFormat(Number(data?.amount))}
                                onChange={value => data.amount = onChangeToNumber(currencyFormatToInt(value))!}
                                className="w-full focus:outline-none"
                                placeholder="0"
                                disabled={TRANSFER_WITHDRAWAL_MONEY_TYPE.BILL === data.type}
                            />
                        </div>
                        <div className="flex gap-2">
                            <span className="text-md w-[120px] flex-none text-gray-900 text-right ">
                            </span>

                            {data.err_amount && <span className="text-red-400 text-xs">{t(data.err_amount)}</span>}
                        </div>
                    </div>
                    <div className="flex flex-col">
                        <div className="flex min-h-[22px] items-center gap-2">
                            <span className="text-md w-[120px] flex-none text-gray-900 text-right ">
                                {t('fee')} {'('}{t('currency_code')}{')'}:
                            </span>
                            <InputEditing
                                value={currencyFormat(Number(data?.fee))}
                                onChange={value => data.fee = onChangeToNumber(currencyFormatToInt(value))!}
                                className="w-full focus:outline-none"
                                placeholder="0"
                            />
                        </div>
                        <div className="flex gap-2">
                            <span className="text-md w-[120px] flex-none text-gray-900 text-right ">
                            </span>
                            {data.err_fee && <span className="text-red-400 text-xs">{t(data.err_fee)}</span>}
                        </div>
                    </div>
                </div>

            </div>
            <div className="flex min-h-[22px] gap-2">
                <span className="text-md w-[120px] flex-none text-gray-900 text-right ">
                    {data.type === TRANSFER_WITHDRAWAL_MONEY_TYPE.BILL ? t('transfer_content') : t('reason_for_transfer')}:
                </span>
                <div className="flex flex-col w-full">
                    <InputEditing
                        value={data.content}
                        onChange={value => data.content = value}
                        className=" focus:outline-none"
                        placeholder={data.type === TRANSFER_WITHDRAWAL_MONEY_TYPE.BILL ? t('enter_transfer_content')! : t('enter_reason_for_transfer')!}
                        // disabled={data.type === TRANSFER_WITHDRAWAL_MONEY_TYPE.BILL}
                    />
                    {data.err_reason_for_transfer && <span className="text-red-400 text-xs">{t(data.err_reason_for_transfer)}</span>}

                </div>
            </div>
            {TRANSFER_WITHDRAWAL_MONEY_TYPE.BILL === data.type && data?.destination_account?.id &&
                <>
                    <div className="flex items-center min-h-[22px]">
                        <span className="text-md w-[120px] flex-none text-gray-900 font-medium text-right ">
                            {t('destination_account')}:
                        </span>
                    </div>
                    <div className="flex flex-col gap-1 w-[600px]">
                        <div className="min-h-[22px] flex flex-row gap-2 w-[600px]">
                            <span className="text-md w-[120px] flex-none text-gray-900 text-right ">
                                {t('bank')}:
                            </span>
                            <div className="flex flex-col w-full">
                                <SelecBanks
                                    label={t('select_bank') || ''}
                                    placeholder={t('select_bank') || ''}
                                    onSelect={value => {
                                        if (data.destination_account) {
                                            data.destination_account.bank_name = value.name
                                            data.destination_account.vietqr_bank_id = value.id
                                            data.destination_account.bank_logo = value.logo
                                            data.destination_account.bank_bin = value.bin
                                        }

                                    }}
                                    item={mappingAccountToBankObject(data?.destination_account)}
                                />
                                {(data.err_bank) &&
                                    <span className="text-red-400 text-xs">{t(data.err_bank)}</span>
                                }
                            </div>
                        </div>
                        <div className="min-h-[22px] flex flex-row gap-2 ">
                            <span className="text-md w-[120px] flex-none text-gray-900 text-right ">
                                {t('name')} / {t('account_number')}:
                            </span>
                            <div className="flex flex-col w-full">
                                <InputEditing
                                    value={data?.destination_account?.number}
                                    onChange={value => {
                                        if (data.destination_account) {
                                            data.destination_account.number = value;
                                        }
                                    }}
                                    placeholder={t("enter_account_number")!}
                                />
                                {(data.err_account_number) &&
                                    <span className="text-red-400 text-xs">{t(data.err_account_number)}</span>
                                }
                            </div>
                        </div>
                        <div className="min-h-[22px] flex flex-row gap-2 items-center">
                            <span className="text-md w-[120px] flex-none text-gray-900 text-right ">
                                {t('owner')}:
                            </span>
                            <div className="flex flex-col w-full">
                                <InputEditing
                                    value={data?.destination_account.owner}
                                    onChange={value => {
                                        if (data.destination_account) {
                                            data.destination_account.owner = value;
                                        }
                                    }}
                                    placeholder={t("enter_owner")!}
                                />
                                {(data.err_owner) &&
                                    <span className="text-red-400 text-xs">{t(data.err_owner)}</span>
                                }
                            </div>
                        </div>
                    </div>
                    {/* <div className="bg-gray-50 rounded-sm w-[335px] h-[50px] flex items-center justify-between gap-2 p-3">
                        <div className="flex items-center gap-2">
                            <ImageView src={data?.destination_account?.bank_logo} className="bg-white border border-gray-100  px-0.5 py-1 w-[78px] h-[34px] object-cover" />
                            <div className="flex flex-col gap-1">
                                <span className="text-md font-medium text-gray-900">{data?.destination_account?.owner}</span>
                                <span className="text-md text-gray-500">{data?.destination_account?.number}</span>
                            </div>
                        </div>
                        <IconBase icon="bankaccountsystem-outline" size={44} color="#03703C21" />
                    </div> */}
                </>
            }
            {TRANSFER_WITHDRAWAL_MONEY_TYPE.OTHER === data.type &&
                <>
                    <span className={`text-md min-h-[22px] w-[120px] mt-4 flex-none text-gray-900 text-right font-medium`}>
                        {t('beneficiary')}:
                    </span>
                    <div className="flex flex-col gap-1 w-[600px]">
                        <RadioGroup
                            value={data.receiver_information?.type}
                            data={DATA_RECEIVER_TRANSFER_MONEY}
                            onChange={(value) => {
                                data.receiver_information!.type = value
                            }}
                        />
                        {
                            TRANSFER_WITHDRAWAL_MONEY_RECEIVER_TYPE.PERSONAL === data.receiver_information?.type &&
                            <>
                                <div className="min-h-[22px] flex flex-row gap-2">
                                    <span className="text-md w-[120px] flex-none text-gray-900 text-right ">
                                        {t('beneficiary')}:
                                    </span>
                                    <div className="flex flex-col w-full">
                                        <InputEditing
                                            value={data?.receiver_information?.name}
                                            onChange={value => data.receiver_information!.name = value}
                                            placeholder={t("enter_name")!}
                                        />
                                        {data.err_receiver_name && <span className="text-red-400 text-xs">{t(data.err_receiver_name)}</span>}
                                    </div>
                                </div>

                                <div className="min-h-[22px] flex flex-row gap-2">
                                    <span className="text-md w-[120px] flex-none text-gray-900 text-right ">
                                        {t('phone_number_short')}:
                                    </span>
                                    <div className="flex flex-col w-full">
                                        <InputEditing
                                            value={data?.receiver_information?.phone_number}
                                            onChange={value => data.receiver_information!.phone_number = value}
                                            placeholder={t("enter_phone_number_short")!}
                                        />
                                        {data.err_receiver_phone_number && <span className="text-red-400 text-xs">{t(data.err_receiver_phone_number)}</span>}
                                    </div>
                                </div>
                            </>
                        }
                        {TRANSFER_WITHDRAWAL_MONEY_RECEIVER_TYPE.COMPANY === data.receiver_information?.type &&
                            <>
                                <div className="min-h-[22px] flex flex-row gap-2">
                                    <span className="text-md w-[120px] flex-none text-gray-900 text-right ">
                                        {t('enterprise')}:
                                    </span>
                                    <div className="flex flex-col w-full">
                                        <InputEditing
                                            value={data?.receiver_information?.name}
                                            onChange={value => data.receiver_information!.name = value}
                                            placeholder={t("enter_enterprise")!}
                                        />
                                        {data.err_receiver_name && <span className="text-red-400 text-xs">{t(data.err_receiver_name)}</span>}
                                    </div>

                                </div>

                                <div className="min-h-[22px] flex flex-row gap-2">
                                    <span className="text-md w-[120px] flex-none text-gray-900 text-right ">
                                        {t('tax_code_short')}:
                                    </span>
                                    <div className="flex flex-col w-full">
                                        <InputEditing
                                            value={data?.receiver_information?.tax_code}
                                            onChange={value => data.receiver_information!.tax_code = value}
                                            placeholder={t("enter_tax_code_short")!}
                                        />
                                        {data.err_receiver_tax_code && <span className="text-red-400 text-xs">{t(data.err_receiver_tax_code)}</span>}
                                    </div>
                                </div>
                            </>
                        }
                        <div className="min-h-[22px] flex flex-row gap-2">
                            <span className="text-md w-[120px] flex-none text-gray-900 text-right ">
                                {t('address')}:
                            </span>
                            <div className="flex flex-col w-full">
                                <InputEditing
                                    value={data?.receiver_information?.address}
                                    onChange={value => data.receiver_information!.address = value}
                                    placeholder={t("enter_address")!}
                                />
                                {data.err_receiver_address && <span className="text-red-400 text-xs">{t(data.err_receiver_address)}</span>}
                            </div>
                        </div>
                        <div className="min-h-[22px] flex flex-row gap-2 items-center">
                            <span className="text-md w-[120px] flex-none text-gray-900 text-right ">
                            </span>
                            <div className="flex flex-col w-full">
                                <SelectCityDistrictWard
                                    placeholder={t("enter_address2")!}
                                    onSelect={(province, district, ward) => {
                                        data!.receiver_information!.district = district.name
                                        data!.receiver_information!.province = province.name
                                        data!.receiver_information!.ward = ward.name
                                        data!.receiver_information!.district_gso_id = district.gso_id
                                        data!.receiver_information!.province_gso_id = province.gso_id
                                        data!.receiver_information!.ward_gso_id = ward.gso_id
                                        forceUpdate();
                                    }}
                                    provinceProps={data?.receiver_information?.province}
                                    districtProps={data?.receiver_information?.district}
                                    wardProps={data?.receiver_information?.ward}
                                    displayValue={data?.receiver_information?.province ? `${data.receiver_information?.ward} - ${data.receiver_information?.district} - ${data.receiver_information?.province}` : undefined}
                                />
                                {data.err_receiver_address2 && <span className="text-red-400 text-xs">{t(data.err_receiver_address2)}</span>}
                            </div>
                        </div>
                    </div>
                </>
            }
            <div className="flex items-center gap-2 my-1">
                <span className={`text-md w-[120px] flex-none text-gray-900 font-medium text-right`}>
                    {TRANSFER_WITHDRAWAL_MONEY_TYPE.BILL === data.type ? t('source_account') : t('destination_account')}:
                </span>
            </div>
            {!(TRANSFER_WITHDRAWAL_MONEY_TYPE.OTHER === data.type) && <ListSourceAccountTransferWithdrawalMoney />}
            {TRANSFER_WITHDRAWAL_MONEY_TYPE.OTHER === data.type &&
                <div className="flex flex-col gap-1 w-[600px]">
                    <div className="min-h-[22px] flex flex-row gap-2 w-[600px]">
                        <span className="text-md w-[120px] flex-none text-gray-900 text-right ">
                            {t('bank')}:
                        </span>
                        <div className="flex flex-col w-full">
                            <SelecBanks
                                label={t('select_bank') || ''}
                                placeholder={t('select_bank') || ''}
                                onSelect={value => data.bank = value}
                                item={data.bank}
                            />
                            {data?.err_bank && <span className="text-red-400 text-xs">{t(data.err_bank)}</span>}
                        </div>
                    </div>
                    <div className="min-h-[22px] flex flex-row gap-2">
                        <span className="text-md w-[120px] flex-none text-gray-900 text-right ">
                            {t('name')} / {t('account_number')}:
                        </span>
                        <div className="flex flex-col w-full">
                            <InputEditing
                                value={data?.account_number}
                                onChange={value => data.account_number = value}
                                placeholder={t("enter_account_number")!}
                            />
                            {data?.err_account_number && <span className="text-red-400 text-xs">{t(data.err_account_number)}</span>}
                        </div>

                    </div>
                    <div className="min-h-[22px] flex flex-row gap-2">
                        <span className="text-md w-[120px] flex-none text-gray-900 text-right ">
                            {t('owner')}:
                        </span>
                        <div className="flex flex-col w-full">
                            <InputEditing
                                value={data?.owner}
                                onChange={value => {
                                    data!.owner = value;
                                }}
                                placeholder={t("enter_owner")!}
                            />
                            {data?.err_owner && <span className="text-red-400 text-xs">{t(data.err_owner)}</span>}
                        </div>
                    </div>
                </div>
            }
        </div>
    )
})
