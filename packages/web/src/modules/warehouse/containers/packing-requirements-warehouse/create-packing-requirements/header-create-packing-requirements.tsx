import { CreatePackingRequirementsWarehouseContextType, useCreatePackingRequirementsgWarehousesContext, useManagementPackingRequirementsWarehousesContext } from "core-modules";
import { observer } from "mobx-react";
import { useState } from "react";
import Barcode from "react-barcode";
import { useTranslation } from "react-i18next";
import { ButtonBase } from "web-components";
import { ModalPrintReqPacking } from "./modal-print-req-packing/modal-print-req-packing";

export const HeaderCreatePackingRequirements = observer(() => {
    const [t] = useTranslation('packing_requirements');
    const { setCreateOrUpdate } = useManagementPackingRequirementsWarehousesContext();
    const { data, clearData } = useCreatePackingRequirementsgWarehousesContext() as CreatePackingRequirementsWarehouseContextType;
    const [openPrintReqPack, setOpenPrintReqPack] = useState<boolean>(false)
    const onClose = () => {
        clearData()
        setCreateOrUpdate(false)
    }
    const onPrintReqPacking = () => {
        setOpenPrintReqPack(true);
    }

    return <div className=" w-full px-3 items-center border-dashed border-b-2 relative">
        <ModalPrintReqPacking isOpen={openPrintReqPack} onCloseModal={(value) => setOpenPrintReqPack(value)} />
        <div className="w-full h-12 flex flex-row justify-between items-center border-b relative">
            <span className="font-medium text-lg">{t("header_title")}</span>
            <div className="flex flex-row items-center space-x-2">
                <ButtonBase label={t("print_bill_packing")!}
                    iconLeft="printer-outline"
                    size="xs"
                    template='ActionBlueNoBorder'
                    onClick={() => { onPrintReqPacking() }}
                />
                <ButtonBase label={t("close")!}
                    iconRight="close-outline"
                    size="xs"
                    onClick={() => { onClose() }}
                />
            </div>
        </div>
        <div className="w-full h-[92px] flex flex-row justify-between items-center">
            <div className="w-1/3 h-[78px] flex flex-col flex-none">
                <Barcode value={data.code!} width={1} height={44} displayValue={true} marginLeft={0} fontSize={14} />
            </div>
            <div className="flex flex-col justify-center items-center space-y-1">
                <span className='text-[20px] font-[600] text-black uppercase'>{t('header_title')}</span>
            </div>
            <div className="w-1/3"> </div>
        </div>
    </div>

})