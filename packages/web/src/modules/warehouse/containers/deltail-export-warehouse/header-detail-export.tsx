import classNames from "classnames";
import { INVENTORY_EXPORT_STATUS } from "core-model";
import { useDetailExportContext } from "core-modules";
import { observer } from "mobx-react";
import { useState } from "react";
import Barcode from "react-barcode";
import { useTranslation } from "react-i18next";
import { CompleteExport } from "src/modules/warehouse/components/export-warehouse/complete-export";
import { ButtonBase } from "web-components";
import { ModalPrintProductExport } from "../export-warehouse/modals/modal-print-product-export/modal-print-product-export";

export const HeaderDetailExport = observer(() => {
    const [t] = useTranslation("detail-export-warehouse")
    const { detail } = useDetailExportContext();
    const [openPrintModal, setOpenPrintModal] = useState(false)
    return (
        <div>
            <div className="w-full px-3 py-2 flex justify-between items-center font-medium border-b border-dashed">
                <span className="text-llg ">{t("title")} {detail?.code}</span>
                <ButtonBase iconLeft="printer-outline"
                    onClick={() => setOpenPrintModal(true)}
                    label={t("printer")!} size="xs" template="ActionBlueNoBorder" />
            </div>
            <div className="w-full h-[92px] px-4 flex flex-row justify-between items-center border-dashed border-b-2 relative">
                <div className="w-[165px] h-[78px] flex flex-col flex-none">
                    {detail.code &&
                        <>
                            <Barcode value={detail?.code} width={1} height={44} displayValue={false} marginLeft={0} />
                            <span className='font-normal text-lxs px-[9px]'>{t('code')}: {detail?.code}</span>
                        </>
                    }
                </div>
                <div className="flex flex-col justify-center items-center space-y-1">
                    <span className='text-[20px] font-[600] text-black uppercase'>{t('export')}</span>
                </div>
                <div className="flex flex-row items-center space-x-1">
                </div>

                {detail?.step === INVENTORY_EXPORT_STATUS.STATUS_FINISHED &&
                    <CompleteExport />
                }

                {detail?.step === INVENTORY_EXPORT_STATUS.STATUS_IN_PROGRESS &&
                    <div className={classNames("w-[200px] h-[52px] py-[2px] px-[2px] absolute top-16 right-1/3 border-2 border-orange-300 rounded-[2px] origin-bottom -rotate-12")} >
                        <div className="w-full h-full flex justify-center items-center border border-orange-300 rounded-[2px]">
                            <span className="font-medium text-xl text-orange-300 uppercase">{t('check_and_export')} </span>
                        </div>
                    </div>
                }
            </div>
            <ModalPrintProductExport isOpen={openPrintModal}
                onCloseModal={(value) => setOpenPrintModal(value)}
                data={detail}
            />
        </div>
    )
})