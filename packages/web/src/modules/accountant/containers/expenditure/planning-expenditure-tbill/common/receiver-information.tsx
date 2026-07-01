import { BanksModel } from "core-model";
import { useCreateExpenditureBillsContext } from "core-modules";
import { observer } from "mobx-react";
import React from "react";
import { useTranslation } from "react-i18next";
import { InputEditing } from "web-components";
import { SelecBanks, SelectCityDistrictWard } from "web/src/based/containers";
import { DropdownSelectBeneficiary } from "./dropdown-select-beneficiary";
interface IProps {
    isClosable?: boolean;
    onClose?: () => void;
}

export const ReceiverInformation = observer(({ }: IProps) => {
    const [t, i18n, ready] = useTranslation("accountant", { keyPrefix: "expenditure_bill" });
    const [_, forceUpdate] = React.useReducer(x => x + 1, 0)
    const { data, bankAccount, initBankAccounts } = useCreateExpenditureBillsContext()

    const onMappingReceiver = (item) => {
        item.reason_for_payment = data.receiverInformation?.reason_for_payment
        data.receiverInformation = item
    }

    const convertBankSelectTOBankDto = (item: BanksModel) => {
        if (data.bank_infor_dto) {
            if (data.bank_infor_dto!.vietqr_bank_id != item.id) {
                data.bank_infor_dto!.id = undefined
            }
            data.bank_infor_dto!.vietqr_bank_id = item.id
            data.bank_infor_dto!.bank_bin = item.bin
            data.bank_infor_dto!.bank_name = item.name
            data.bank_infor_dto!.bank_logo = item.logo
        }
    }

    const hanldeSelectBankAccount = (id) => {
        if (id) {
            initBankAccounts(id!)
        }
    }

    return (
        <div className="flex flex-col space-y-1.5 text-md">
            <div className="flex flex-row items-center space-x-2">
                <span className="flex-none">{t("receiver")}:</span>
                <DropdownSelectBeneficiary
                    value={data.receiverInformation}
                    onSelect={(value) => {
                        onMappingReceiver(value)
                        hanldeSelectBankAccount(value.receiver_id)
                    }}
                />
            </div>
            {data.errorPayername && <span className="text-red-500 text-md">{t(data.errorPayername)}</span>}
            <div className="flex flex-row items-center space-x-2">
                <span className="flex-none">{t("address_specific")}:</span>
                <InputEditing
                    placeholder={t("enter_address_specific") || ""}
                    onChange={(e) => { data.receiverInformation!.address!.address = e! }}
                    value={data.receiverInformation?.address?.address}
                />
            </div>
            <div className="flex flex-row space-x-2 items-center">
                <span className="flex-none">{t("address")}:</span>
                <SelectCityDistrictWard
                    placeholder={t("enter_address")!}
                    onSelect={(province, district, ward) => {
                        data.receiverInformation!.address!.district = district.name
                        data.receiverInformation!.address!.province = province.name
                        data.receiverInformation!.address!.ward = ward.name
                        data.receiverInformation!.address!.district_gso_id = district.gso_id
                        data.receiverInformation!.address!.province_gso_id = province.gso_id
                        data.receiverInformation!.address!.ward_gso_id = ward.gso_id
                        forceUpdate();
                    }}
                    provinceProps={data.receiverInformation!.address?.province}
                    districtProps={data.receiverInformation!.address?.district}
                    wardProps={data.receiverInformation!.address?.ward}
                    displayValue={data.receiverInformation?.address?.province ? `${data.receiverInformation!.address?.province} - ${data.receiverInformation!.address?.district} - ${data.receiverInformation!.address?.ward}` : undefined}
                />
            </div>
            {data.errorAddress && <span className="text-red-500 text-md">{t(data.errorAddress)}</span>}

            <div className="flex flex-col space-y-1">
                <span>{t("expense_details")}:</span>
                <textarea
                    placeholder={t("enter_expense_details") || ""}
                    onChange={(e) => { data.receiverInformation!.reason_for_payment = e.target.value }}
                    value={data.receiverInformation?.reason_for_payment}
                    rows={5}
                    className="outline-none border border-gray-100 w-full p-2"
                />
            </div>
            {data.errorReasonExpense && <span className="text-red-500 text-md">{t(data.errorReasonExpense)}</span>}

            <div className="flex flex-row gap-2">
                <span className="flex-none">{t("bank")}:</span>
                <SelecBanks
                    label={t('select_bank') || ''}
                    placeholder={t('select_bank') || ''}
                    onSelect={item => {
                        data.bank_select = item
                        convertBankSelectTOBankDto(item)
                    }
                    }
                    item={data.bank_select}
                />
            </div>
            {data.errorBankSelect && <span className="text-red-500 text-md">{t(data.errorBankSelect)}</span>}
            <div className="flex flex-row gap-2">
                <span className="flex-none">{t("bank_number")}:</span>
                <InputEditing
                    value={data.bank_infor_dto?.number}
                    onChange={(value) => data.bank_infor_dto!.number = value}
                    placeholder={t("enter_bank_name") || ""}
                />
            </div>
            {data.errorBankNumber && <span className="text-red-500 text-md">{t(data.errorBankNumber)}</span>}
            <div className="flex flex-row gap-2">
                <span className="flex-none">{t("bank_owner")}:</span>
                <InputEditing
                    value={data.bank_infor_dto?.owner}
                    onChange={(value) => data.bank_infor_dto!.owner = value}
                    placeholder={t("enter_bank_owner") || ""}
                />
            </div>
            {data.errorBankOwner && <span className="text-red-500 text-md">{t(data.errorBankOwner)}</span>}
        </div >
    )
})
