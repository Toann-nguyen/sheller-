import { Modal } from "antd";
import { ROLE } from "core-assets";
import { PAYMENT_ORDER_RECEIVER_TYPE, PaymentMethodInPaymenOrderType } from "core-model";
import { useCreatePaymentOrderBillContext } from "core-modules";
import { OBJECT_TYPE_BANK_ACCOUNT } from "../../../../../../../core/src/models/bank-account-model";
import { observer } from "mobx-react";
import moment from "moment";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { ItemApprover } from "src/modules/accountant/components/payment-order/item-approver";
import { DatePickerAnt, InputEditing, RadioGroup } from "web-components";
import { DropdownSelectUserVariant1 } from "web-container";
import { DropdownSelectBeneficiary } from "../dropdown/dropdown-select-beneficiary";
import { DropdownSelectBankAccount } from "../dropdown/dropdown-select-brank-account";
import { ModalCreateBankAccount } from "../modal-create-bank-account/modal-create-bank-account";
const { confirm } = Modal
interface IProps {

}

export const InforPaymentOrderBill = observer(({ }: IProps) => {
    const [t, i18n, ready] = useTranslation('payment-order');
    const { data, getDetailBankAccount, bankAccount, initBankAccounts } = useCreatePaymentOrderBillContext()
    const [triggerButtonAdd, setTriigerButtonAdd] = useState(false)
    const [isOpenModalCreateBank, setOpenModalCreateBank] = useState(false)

    useEffect(() => {
        if (data.approvers.length > 0) {
            setTriigerButtonAdd(true)
        }
        else {
            setTriigerButtonAdd(false)
        }
    }, [data.approvers.length])

    const handleSelectApprover = (user) => {
        if (data.approvers && data.approvers.length >= 4) {
            confirm({
                title: t('warning'),
                content: t('maximum_5_approvers'),
                okText: t('confirm'),
                onOk() {
                    console.log('OK');
                },
                onCancel() {
                    console.log('Cancel');
                },
            })
            return
        }
        data.approvers.push(user)
    }

    const returnOBejctType = (receiver_type) => {
        switch (receiver_type) {
            case PAYMENT_ORDER_RECEIVER_TYPE.RECEIVER_TYPE_USER:
                return OBJECT_TYPE_BANK_ACCOUNT.EMPLOYEE
            case PAYMENT_ORDER_RECEIVER_TYPE.RECEIVER_TYPE_LEAD:
                return OBJECT_TYPE_BANK_ACCOUNT.LEAD
            case PAYMENT_ORDER_RECEIVER_TYPE.RECEIVER_TYPE_CUSTOMER:
                return OBJECT_TYPE_BANK_ACCOUNT.CUSTOMER
            case PAYMENT_ORDER_RECEIVER_TYPE.RECEIVER_TYPE_VENDOR:
                return OBJECT_TYPE_BANK_ACCOUNT.VENDOR
            default:
                return OBJECT_TYPE_BANK_ACCOUNT.EMPLOYEE
        }
    }

    return (
        <div className="w-full h-[200px] flex flex-row ">
            <div className="flex-1 flex-col flex gap-1 text-md p-3">
                <div className="flex flex-row items-start gap-2">
                    <span className="min-w-[100px] text-right">{t("creator")}:</span>
                    <div className="flex flex-col gap-1 w-full">
                        <span>{data.created_by.fullname}</span>
                    </div>
                </div>
                <div className="flex flex-row items-center gap-2">
                    <span className="min-w-[100px] text-right">{t("requester")}:</span>
                    <div className="flex flex-col gap-1 w-full">
                        <DropdownSelectUserVariant1
                            showButtonAdd={false}
                            disabled={data.step > 1}
                            value={data.requirer}
                            placeholder={t("sekect_requirer") || ""}
                            exclude_ids={data.approvers.map(el => el?.id!)}
                            onSelect={user => data.requirer = user}
                        />
                        {data.error_select_requirer && <span className="text-red-300 text-xs">{t(data.error_select_requirer)}</span>}
                    </div>
                </div>
                <div className="flex flex-row items-center gap-2">
                    <span className="min-w-[100px] text-right">{t("department")}:</span>
                    <InputEditing
                        disabled={data.step > 1}
                        value={data.department}
                        onChange={(value) => data.department = value}
                    />
                </div>
                <div className="flex flex-row items-center gap-2">
                    <span className="min-w-[100px] text-right">{t("creation_date")}:</span>
                    <DatePickerAnt
                        placeholder={t('imported_at') || ''}
                        format='DD/MM/YYYY'
                        disabled={data.step > 1}
                        value={data.created_at ? moment(data.created_at, "YYYY-MM-DD HH:mm:ss") : undefined}
                        onChange={(value) => data.created_at = (moment(value).format("YYYY-MM-DD HH:mm:ss"))}
                        // minimumDate={moment().startOf('date')}
                        className="p-0 w-full"
                    />
                </div>
            </div>
            <div className="flex-1 flex-col flex text-md p-3 gap-1">
                <span className="font-medium">{t("beneficiary")}</span>
                <div className="w-full flex flex-col gap-1">
                    <DropdownSelectBeneficiary
                        disabled={data.step > 1}
                        value={data.receiverInformation}
                        onSelect={(value) => {
                            data.receiverInformation = value
                            initBankAccounts(data.receiverInformation.receiver_id!)
                        }}
                    />
                    {data.receiverInformation.receiver_id && <>
                        <span>{t("phoen_number")}: {data.receiverInformation.phoneNumber}</span>
                        <span>{t("address")}: {" "}
                            {data.receiverInformation.address?.address} {" "}
                            {data.receiverInformation.address?.ward} {" "}
                            {data.receiverInformation.address?.district} {" "}
                            {data.receiverInformation.address?.province}
                        </span>
                        <div className="flex flex-roww items-center gap-1">
                            <span>{t("type")}</span>
                            <RadioGroup
                                primary
                                disabled={data.step > 1}
                                size="xs"
                                data={[
                                    { label: t("cash"), value: PaymentMethodInPaymenOrderType.TYPE_CASH },
                                    { label: t("transfer"), value: PaymentMethodInPaymenOrderType.TYPE_BANK_TRANSFER }
                                ]}
                                value={data.payment_method_type}
                                onChange={(value) => data.payment_method_type = value}
                            />
                        </div>
                        {
                            data?.payment_method_type === PaymentMethodInPaymenOrderType.TYPE_BANK_TRANSFER &&
                            data?.bankAccountSelect?.id &&
                            <DropdownSelectBankAccount
                                data={bankAccount}
                                placeholder={t("enter_beneficiary")!}
                                disabled={data.step > 1}
                                value={data?.bankAccountSelect}
                                onSelect={(item) => { data.bankAccountSelect = item }}
                            />
                        }
                        {
                            data?.payment_method_type === PaymentMethodInPaymenOrderType.TYPE_BANK_TRANSFER &&
                            !data?.bankAccountSelect?.id &&
                            <div className="flex items-center justify-center gap-1 bg-gray-50 py-2.5 px-3">
                                <span className="text-gray-500">{t('there_are_no_beneficiary_accounts_yet')}.</span>
                                <button
                                    className="text-blue-400 cursor-pointer"
                                    onClick={() => setOpenModalCreateBank(true)}
                                >
                                    {t('add_account')}
                                </button>
                            </div>
                        }
                    </>}
                </div>
                {data.error_enter_benificiaries && <span className="text-red-300 text-xs">{t(data.error_enter_benificiaries)}</span>}
            </div>
            <div className="flex-1 flex-col flex text-md p-3 gap-1 h-full ">
                <span className="font-medium flex-none">{t("approver")}</span>
                {data.step == 1 && <div className="flex-none">
                    <DropdownSelectUserVariant1
                        role_ids={
                            [
                                ROLE.ROLE_TYPE_ADMIN,
                                ROLE.ROLE_TYPE_OWS_SALE_MANAGER,
                                ROLE.ROLE_TYPE_OWS_ACCOUNTANT,
                            ].join(",")
                        }
                        showButtonAdd={false}
                        placeholder={t("enter_approver_name") || ""}
                        exclude_ids={data.approvers.map(el => el.id!)}
                        onSelect={user => handleSelectApprover(user)}
                    />
                </div>}
                {data.approvers && data.approvers.length > 0 && <div className="flex flex-col max-h-full overflow-y-auto">
                    {data.approvers.map((user, index) => (
                        <ItemApprover approver={user} key={index} />
                    ))}
                </div>}


                {data.error_enter_approver && <span className="text-red-300 text-xs">{t(data.error_enter_approver)}</span>}
            </div>
            {isOpenModalCreateBank && <ModalCreateBankAccount
                object_id={data?.receiverInformation?.receiver_id!}
                object_type={returnOBejctType(data?.receiverInformation?.payment_order_receipt_type!)}
                open={isOpenModalCreateBank}
                setOpen={setOpenModalCreateBank}
                trigger={(id) => { getDetailBankAccount(id!) }}
            />}
        </div >
    );
})