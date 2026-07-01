import { AccountBankingContactModel, BANK_ACCOUNT_TYPE, CustomerModel } from "core-model";
import { useContactDetailContext } from "core-modules";
import { BankAccountAPI } from "core-server";
import { OBJECT_TYPE_BANK_ACCOUNT } from "core/src/models/bank-account-model";
import { observer } from "mobx-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { hideLoading, showLoading } from "web-common";
import { ButtonBase, CheckBox, RadioGroup, Toast } from "web-components";
import { SelecBanks } from "web-container";

interface ICreateProps {
    customer?: CustomerModel;
    onRefresh: () => void;
    close: () => void;
    isShowClose?: boolean;
    itemUpdate?: AccountBankingContactModel;
}

export const AddAccountBankingCustomer = observer(({ customer, onRefresh, close, isShowClose, itemUpdate }: ICreateProps) => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'detail_contact' });
    const [dataCreate, setDataCreate] = useState<AccountBankingContactModel>(new AccountBankingContactModel());
    const [isValidate, setIsValidate] = useState(true);
    const { type } = useContactDetailContext()
    useEffect(() => {
        if (itemUpdate) {
            let data = new AccountBankingContactModel();
            let newItemUpdate = JSON.parse(JSON.stringify(itemUpdate))
            setDataCreate(Object.assign(data, newItemUpdate));
        }
    }, [itemUpdate])

    const onSave = async () => {
        let isValidate = true;
        if (isValidate && !dataCreate.account_number) {
            isValidate = false;
        }
        setIsValidate(isValidate);
        if (!isValidate) {
            return;
        }
        let param = {
            "object_id": customer?.id,
            "object_type": type === "CONTACT" ? OBJECT_TYPE_BANK_ACCOUNT.LEAD : OBJECT_TYPE_BANK_ACCOUNT.CUSTOMER,
            "bank_id": dataCreate.bank_id,
            "bank_name": dataCreate.bank_name,
            "bank_code": dataCreate.bank_code,
            "bank_bin": dataCreate.bank_bin,
            "bank_short_name": dataCreate.bank_short_name,
            "bank_logo": dataCreate.bank_logo,
            "bank_transfer_supported": dataCreate.bank_transfer_supported,
            "bank_lookup_supported": dataCreate.bank_lookup_supported,
            "account_number": dataCreate.account_number,
            "account_name": dataCreate.account_name,
            "account_type": dataCreate.account_type,
            "note": dataCreate.note,
            "is_default": dataCreate.is_default
        }

        showLoading()
        let res = await BankAccountAPI.createBankAccount(param);
        hideLoading()
        if (res.Status) {
            setDataCreate(new AccountBankingContactModel());
            onRefresh();
            close();
            Toast(res.Message, "success");
        } else {
            Toast(res.Message, "error");
        }
    }

    const onUpdate = async () => {
        let isValidate = true;
        if (isValidate && !dataCreate.account_number) {
            isValidate = false;
        }
        setIsValidate(isValidate);
        if (!isValidate) {
            return;
        }
        showLoading()
        let res = await BankAccountAPI.updateBankAccount(dataCreate.id, dataCreate);
        hideLoading()
        if (res.Status) {
            setDataCreate(new AccountBankingContactModel());
            onRefresh();
            close();
            Toast(res.Message, "success");
        } else {
            Toast(res.Message, "error");
        }
    }

    const onSelectBank = (bank: any) => {
        dataCreate.bank_id = bank.id;
        dataCreate.bank_name = bank.name;
        dataCreate.bank_code = bank.code;
        dataCreate.bank_bin = bank.bin;
        dataCreate.bank_short_name = bank.shortName;
        dataCreate.bank_logo = bank.logo;
        dataCreate.bank_transfer_supported = bank.transferSupported;
        dataCreate.bank_lookup_supported = bank.lookupSupported;
    }


    return <div className="flex flex-col space-y-2 p-3 bg-gray-50">
        <div className="flex flex-row space-x-2 w-full">
            <span className="w-[150px] flex-none text-right text-gray-900">{t("bank_id")}:</span>
            <input
                value={dataCreate.account_number}
                onChange={(e) => {
                    dataCreate.account_number = e.target.value;
                }}
                placeholder={t("enter_bank_id")!}
                className="px-0 mx-0 text-gray-700 bg-transparent w-full focus:outline-none border-b border-gray-200"
            />
        </div>
        {!isValidate && !dataCreate.account_number &&
            <div className="flex flex-row w-full space-x-2">
                <span className="w-[150px]" />
                <span className="text-red-400">{t("error_bank_id")}</span>
            </div>
        }
        <div className="flex flex-row space-x-2 w-full">
            <span className="w-[150px] flex-none text-right text-gray-900">{t("bank_name")}:</span>
            <SelecBanks
                label={t('bank_name') || ''}
                placeholder={t('select_bank') || ''}
                onSelect={(bank) =>
                    onSelectBank(bank)
                }
                item={{
                    name: dataCreate.bank_name,
                    shortName: dataCreate.bank_short_name,
                    id: dataCreate.bank_id,
                    code: dataCreate.bank_code,
                    bin: dataCreate.bank_bin,
                    logo: dataCreate.bank_logo,
                }}
            />
        </div>
        <div className="flex flex-row space-x-2">
            <span className="w-[150px] flex-none text-right text-gray-900">{t("owner")}:</span>
            <input
                value={dataCreate.account_name}
                onChange={(e) => {
                    dataCreate.account_name = e.target.value;
                }}
                placeholder={t("enter_owner")!}
                className="px-0 mx-0 bg-transparent text-gray-700 w-full focus:outline-none border-b border-gray-200"
            />
        </div>
        <div className="flex flex-row space-x-2">
            <span className="w-[150px] flex-none text-right text-gray-900">{t("bank_type")}:</span>
            <RadioGroup
                data={[
                    { value: BANK_ACCOUNT_TYPE.PERSONAL, label: t('personal') },
                    { value: BANK_ACCOUNT_TYPE.COMPANY, label: t('company') }
                ]}
                value={dataCreate.account_type}
                onChange={(value) => {
                    dataCreate.account_type = value;
                }}
            />
        </div>


        <div className="flex flex-row space-x-2 w-full">
            <span className="w-[150px] flex-none text-right text-gray-900">{t("note")}:</span>
            <input
                value={dataCreate.note}
                onChange={(e) => {
                    dataCreate.note = e.target.value;
                }}
                placeholder={t("enter_note")!}
                className="px-0 mx-0 bg-transparent text-gray-700 w-full focus:outline-none border-b border-gray-200"
            />
        </div>
        <div className="flex flex-row space-x-2 w-full">
            <span className="w-[144px] flex-none text-right text-gray-900"></span>
            <CheckBox
                label={t("set_default")!}
                checked={Boolean(dataCreate.is_default)}
                onChange={Value => {
                    dataCreate.is_default = Value ? 1 : 0;
                }}
                size="xs" />
        </div>

        <div className="border-t py-2 flex flex-row items-center justify-end space-x-2">
            {isShowClose &&
                <ButtonBase label={t("cancel")!} size="xs" onClick={close} template="ActionBgNone"
                />
            }
            <ButtonBase label={t("save")!} size="xs" template="ActionBlueOutline"
                onClick={itemUpdate ? onUpdate : onSave}
            />
        </div>
    </div >
})