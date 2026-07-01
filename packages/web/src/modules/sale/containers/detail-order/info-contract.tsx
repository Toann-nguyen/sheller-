import { Modal } from "antd";
import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { CONTRACTS_TYPE, ContractsModel } from "core-model";
import { useProcessingDetailOrderV3Context } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { hideLoading, showLoading } from "web-common";
import { ButtonBase, IconBase, Toast } from "web-components";
import { SelectReferenceContractModal } from "../select-reference-contract-modal/select-reference-contract-modal";

export const InfoContract = observer(() => {
    const [t, i18n, ready] = useTranslation("sale-order-detail");
    const { data, onAddContractToOrder } = useProcessingDetailOrderV3Context();
    // const { data, loading, onUpdateTaxShippingAddress, onAddContractToOrder } = useDetailOrderContext();
    const [isOpen, setIsOpen] = useState<boolean>(false);

    const onSelect = async (values: ContractsModel[]) => {
        data!.data_contracts = values
        try {
            showLoading();
            let res = await onAddContractToOrder();
            if (res.Status) {
                Toast(res.Message, "success")
                setIsOpen(false)
            } else {
                Toast(res.Message, "error")
            }
            hideLoading();
        } catch (error) {
            hideLoading();
            console.log("error", error);
        }
    }

    const onRemoveItem = async (item) => {
        data!.data_contracts = data!.data_contracts?.filter(x => x.id !== item.id);
        data!.selected_contracts = data?.data_contracts;
        try {
            showLoading();
            let res = await onAddContractToOrder();
            if (res.Status) {
                Toast(res.Message, "success")
                setIsOpen(false)
            } else {
                Toast(res.Message, "error")
            }
            hideLoading();
        } catch (error) {
            console.log("error", error);
        }
    }

    return <div className="mt-3 w-full border border-gray-100 rounded-sm">
        <div className="h-[44px] px-3 flex flex-row items-center justify-between border-b border-gray-100">
            <div className=" flex flex-row space-x-2 text-gray-900">
                <IconBase icon="contract-outline" size={20} color="currentColor" />
                <span className=" text-llg font-medium">{t("contract")}</span>
            </div>
            {data?.data_contracts?.length! > 0 &&
                <button onClick={() => setIsOpen(true)} className=" text-blue-400">{t("add_reference")}</button>}
        </div>

        {
            data?.data_contracts?.length! === 0 &&
            <div className=" gap-y-2 text-gray-500 w-full p-3 flex flex-col items-center">
                <span>{t("not_info_feference")} </span>
                <ButtonBase
                    onClick={() => setIsOpen(true)}
                    label={t("reference_contract")!} size="xs" template="ActionBlueOutline" />
            </div>
        }
        {data?.data_contracts?.length! > 0 &&
            <div className="max-h-[200px] overflow-y-auto w-full flex flex-col text-lmd text-gray-700 ">
                {data!.data_contracts!.map(item => <div className="h-10 flex-none border-b border-gray-100 flex flex-row items-center w-full cursor-pointer hover:shadow-md" key={Math.random()}>
                    <div
                        className="w-1/4 text-start px-3">
                        #{item.contract_number}
                    </div>
                    <div className="w-1/4 space-x-1 flex flex-row items-center px-3">
                        <span>{t("effect")}: {t("from")} {moment(item.start_date).format("DD/MM/YYYY")} {t("to")} {moment(item.end_date).format("DD/MM/YYYY")}</span>
                    </div>
                    <div className="w-1/4 space-x-1 flex flex-row items-center justify-end px-3">
                        <span>{t("value")}: {currencyFormat(item.contract_value)} {CURRENCY_MONEY.VND} </span>
                    </div>
                    <div className="w-1/4 flex items-center px-3">
                        <span className="">{t("contract")} </span>
                        <span className="pl-1 lowercase ">
                            {item.contract_type == CONTRACTS_TYPE.BUY && t("buy")}
                            {item.contract_type == CONTRACTS_TYPE.SELL && t("sell")}
                            {item.contract_type == CONTRACTS_TYPE.RULE && t("rule")}
                            {item.contract_type == CONTRACTS_TYPE.OTHER && t("other")}
                            {item.contract_type == CONTRACTS_TYPE.ADDENDUM && t("addendum")}
                        </span>
                    </div>
                    <button className="mx-3 h-7 w-7 flex-none rounded-full flex items-center justify-center hover:bg-gray-100 hover:text-red-300 text-gray-400" onClick={() => onRemoveItem(item)}>
                        <IconBase icon={"delete-outline"} size={14} color={"currentColor"} />
                    </button>

                </div>)}
            </div>
        }
        <Modal
            closable={false}
            open={isOpen}
            style={{ height: '100vh' }}
            zIndex={9999}
            footer={null}
            onCancel={() => {
                setIsOpen(false);
            }}
            className='ant-reference-contract'
        >
            <SelectReferenceContractModal
                onSelect={item => onSelect(item)}
                onCloseModal={(value) => setIsOpen(value)} />
        </Modal>
    </div >
})