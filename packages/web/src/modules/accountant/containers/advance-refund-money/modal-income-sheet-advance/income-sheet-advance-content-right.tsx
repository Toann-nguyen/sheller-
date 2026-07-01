import { Tooltip } from "antd"
import { CURRENCY_MONEY } from "core-assets"
import { currencyFormat } from "core-common"
import { useCreateAdvanceRefundMoneyContext, useCreateTransferWithdrawalMoneyContext, useManagementAdvanceMoneyContext } from "core-modules"
import { useCoreStores } from "core-store"
import { observer } from "mobx-react"
import moment from "moment"
import { useReducer, useRef } from "react"
import { useTranslation } from "react-i18next"
import { BankAccountItem } from "src/modules/accountant/components/income-planning/bank-account"
import { Colors } from "web-assets"
import { hideLoading, showLoading } from "web-common"
import { ButtonBase, IconBase, InputEditing, Toast } from "web-components"
import { SelectCityDistrictWard } from "web-container"
import { ModalSelectBankAccount } from "../../revenue/list/planning-receip-tbill/modal-select-bank-account/modal-select-bank-account"

export const InComeSheetAdvanceContentRight = observer(({ onCloseModal }) => {
    const [t] = useTranslation('accountant', { keyPrefix: 'advance_refund_money' })
    const { itemUpdate, setOpenModalTransferMoney, setItemUpdate, onRefresh } = useManagementAdvanceMoneyContext()
    const { data, clearData, onRefundMoney, onValidateIncomeSheetAdvance } = useCreateAdvanceRefundMoneyContext()
    const { onCreateTransferMoneyForAdvance } = useCreateTransferWithdrawalMoneyContext();
    const { sessionStore } = useCoreStores()
    const [_, forceUpdate] = useReducer(x => x + 1, 0)
    const modalBankRef = useRef<any>(null)

    const onSubmit = async () => {
        if (!onValidateIncomeSheetAdvance()) return;
        showLoading()
        try {
            const rs = await onRefundMoney()
            if (rs.status) {
                setItemUpdate(undefined)
                Toast(rs.message || "", "success")
                onCloseModal(false)
                onRefresh()
            } else {
                Toast(rs.message || "", "error")
            }
        } catch (error) {
            console.log(error)
        }
        hideLoading()
    }

    const onClose = () => {
        onCloseModal(false)
        clearData()
    }

    const countDueDate = () => {
        const date = moment(data?.return_advances_due_date)
        const now = moment()
        if (date > now) return 0;

        return now.diff(date, 'days')
    }
    return (
        <>
            <div className="w-full h-full flex flex-col text-gray-900 ">
                <div className="px-3 py-2.5 bg-gray-50 w-full flex items-center justify-between">
                    <span className="text-llg font-medium">{t("collect_money")}</span>
                    <div className="flex items-center gap-1.5">
                        <div className="h-4 w-4 flex items-center justify-center text-[10px] leading-[12px] text-white bg-purple-500 rounded-full">{sessionStore?.profile?.fullname?.slice(0, 1)?.toUpperCase()}</div>
                        <span className="text-lmd">{sessionStore?.profile?.fullname}</span>
                    </div>
                </div>
                <div className="h-full p-3 flex flex-col gap-2 overflow-y-auto text-lmd text-gray-700">
                    <div className="flex flex-col gap-1 px-3 py-2.5 bg-gray-50">
                        <div className="flex items-center justify-between">
                            <span className="text-gray-900 font-medium">{data?.code && `#${data?.code}`}</span>
                            <div className="flex items-center gap-1">
                                <span>{currencyFormat(Number(data?.amount))}</span>
                                <Tooltip title={t('advance_amount2')} placement="bottomRight" arrow={false} overlayInnerStyle={{ backgroundColor: 'white', color: 'black' }}>
                                    <span>
                                        <IconBase icon="infor-outline" size="16" color={Colors.blue[600]} />
                                    </span>
                                </Tooltip>

                            </div>
                        </div>
                        <div className="flex items-center gap-1">
                            <span>{t('payer')}:</span>
                            <div className="font-medium">{data?.receiver_info?.name}</div>
                        </div>
                        <div className="flex items-center gap-1">
                            {t('address')}:
                            {" "}
                            {`${data?.receiver_info?.address}, ${data?.receiver_info?.ward}, ${data?.receiver_info?.district}, ${data?.receiver_info?.province}`}
                        </div>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1">
                                <span>{t('collection_deadline')}:</span>
                                <span>{moment(data?.return_advances_due_date).format("DD/MM/YYYY")}</span>
                            </div>
                            <div className="flex items-center gap-1">
                                <span>{t('overdue')}:</span>
                                <span>{`${countDueDate()} ${t('day')}`}</span>
                            </div>
                        </div>
                    </div>
                    <div className=" flex flex-col">
                        <div className="flex items-center gap-1 min-h-[22px] mt-1">
                            <span className="flex-none">{t('amount_collected')}:</span>
                            <InputEditing
                                value={currencyFormat(Number(data?.amount))}
                                disabled
                            />
                            <span>{CURRENCY_MONEY.VND}</span>
                        </div>
                        <div className="flex items-center gap-1 min-h-[22px] mt-1">
                            <span className="flex-none">{t('collection_day')}:</span>
                            <span>{moment().format("DD/MM/YYYY")}</span>
                        </div>
                        <div className="flex gap-1 items-center min-h-[22px] mt-1">
                            <span className="flex-none">{t('payer')}:</span>
                            <InputEditing
                                value={data?.receiver_info?.name}
                                className="font-medium"
                                onChange={(value) => {
                                    if (data?.receiver_info) {
                                        data.receiver_info.name = value
                                    }
                                }}
                            />
                        </div>
                        {data?.income_sheet_advance?.err_payer_name && <span className="text-red-400 text-lxs">{t(data?.income_sheet_advance?.err_payer_name)}</span>}
                        <div className="flex gap-1 items-center min-h-[22px] my-1">
                            <span className="flex-none">{t('address')}:</span>
                            <InputEditing
                                value={data!.receiver_info?.address}
                                className="line-clamp-1"
                                onChange={(value) => {
                                    if (data?.receiver_info) {
                                        data.receiver_info.address = value;
                                    }
                                }}
                            />
                        </div>
                        {data?.income_sheet_advance?.err_payer_address && <span className="text-red-400 text-lxs">{t(data?.income_sheet_advance?.err_payer_address)}</span>}
                        <SelectCityDistrictWard
                            placeholder={t("enter_address")!}
                            onSelect={(province, district, ward) => {
                                if (data?.receiver_info) {
                                    data.receiver_info.district = district.name;
                                    data.receiver_info.province = province.name
                                    data.receiver_info.ward = ward.name
                                    data.receiver_info.district_gso_id = district.gso_id
                                    data.receiver_info.province_gso_id = province.gso_id
                                    data.receiver_info.ward_gso_id = ward.gso_id
                                    forceUpdate();
                                }
                            }}
                            provinceProps={data?.receiver_info?.province}
                            districtProps={data?.receiver_info?.district}
                            wardProps={data?.receiver_info?.ward}
                            displayValue={data?.receiver_info?.province ? `${data?.receiver_info?.ward} - ${data?.receiver_info?.district} - ${data?.receiver_info?.province}` : undefined}
                        />
                        {data?.income_sheet_advance?.err_province && <span className="text-red-400 text-lxs">{t(data?.income_sheet_advance?.err_province)}</span>}
                    </div>
                    <div className="flex flex-col space-y-2 text-lmd mt-1">
                        <div className="flex flex-row space-x-2 items-center">
                            <span className="text-lmd font-medium">{t("collection_method")}:</span>
                            <button
                                onClick={() => modalBankRef.current.open()}
                                className="font-medium text-blue-300">
                                {data?.income_sheet_advance.money_account_id ? t("change") : t("select")}
                            </button>
                        </div>
                        {data?.income_sheet_advance.money_account_id && <BankAccountItem
                            paymentMethodId={data?.income_sheet_advance.payment_method_id}
                            moneyAccountId={data?.income_sheet_advance.money_account_id}
                        />}
                    </div>
                    {data?.income_sheet_advance?.err_payment_method && <span className="text-red-400 text-lxs">{t(data?.income_sheet_advance?.err_payment_method)}</span>}
                </div>
                <div className="flex items-center gap-3 justify-end py-2.5 px-3 border-t border-gray-100">
                    <ButtonBase
                        className="text-[16px]"
                        label={t("close")!}
                        template='ActionBase'
                        onClick={() => { onClose() }}
                        size="xs"
                    />
                    <ButtonBase
                        className="text-[16px]"
                        iconLeft={"complete"}
                        label={t("collect_money")!}
                        template='ActionBlue'
                        onClick={() => { onSubmit() }}
                        size="small"
                    />
                </div>
            </div>
            <ModalSelectBankAccount
                isShowBankAmmount={true}
                onSelect={({ account, payement }) => {
                    data!.income_sheet_advance.money_account_id = account.id
                    data!.income_sheet_advance.payment_method_id = payement.id
                    data!.income_sheet_advance.payment_method = payement
                    data!.income_sheet_advance.payment_method = account
                }}
                ref={modalBankRef} />
        </>

    )
})
