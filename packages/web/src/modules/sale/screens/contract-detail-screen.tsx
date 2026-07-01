import { ContractDetailsProvider, useContractDetailsContext, useCreateContractHook } from "core-modules";
import { CreateContractsModel } from "core-server";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useLocation } from "react-router-dom";
import { hideLoading, showLoading } from "web-common";
import { ButtonBase } from "web-components";
import { ItemContractDetail } from "../components/contracts/item-contracts-detail";
import { TabContractDetail } from "../containers/contracts/contract-detail/tab-contract-detail";
import { ModalPreviewContract } from "../containers/contracts/create/modal-preview-contract/modal-preview-contract";

export const ContractDetailScreen = observer(() => {
    const pathNames = useLocation().pathname;
    const contractId = pathNames.split("/").pop()

    return (
        <ContractDetailsProvider contractId={contractId!}>
            <ContractDetail />
        </ContractDetailsProvider>
    )
})

const ContractDetail = observer(() => {
    const [t, i18n, ready] = useTranslation("contracts")
    const item = useContractDetailsContext()
    const [data, _] = useState(new CreateContractsModel())
    const { inintData } = useCreateContractHook(data)
    const [opentPreview, setOpentPreview] = useState(false)

    const handleQuickVieContract = async (itemValue) => {
        try {
            showLoading()
            let res = await inintData(itemValue.id)
            if (res.status) {
                setOpentPreview(true)
            }
            hideLoading()
        } catch (error) {

        }
    }

    return (
        <div id="contracts" className="w-full h-full flex flex-col overflow-y-auto">
            <div className="flex flex-row text-llg font-medium border-b border-gray-100 p-3 justify-between items-center">
                <span>#{item.contract_number} - {item.contract_customer_serialized_data?.object_name} (MST: {item.contract_customer_serialized_data?.code})</span>
                <ButtonBase
                    onClick={() => handleQuickVieContract(item)}
                    iconLeft="eye-outline"
                    label={t("see_first")!}
                    template="ActionBlueOutline"
                    size="xs" />
            </div>
            <ItemContractDetail item={item} />
            <TabContractDetail />
            <ModalPreviewContract
                onCloseModal={(value) => setOpentPreview(value)}
                htmlContent={data.contract_template?.template_text || ""}
                openModal={opentPreview}
                dataMaping={data as any}
                viewCase="create_view" />
        </div>
    )
})