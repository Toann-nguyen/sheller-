import { useDetailPackingWarehousesContext } from "core-modules";
import { observer } from "mobx-react";
import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { ButtonAdd, Toast } from "web-components";
import { ModalPrintPacking } from "../../warehouse-packing/create-warehouse-packing/modal/modal-print-combo-packing/modal-print-combo-packing";
import { PrintListBillPackageModal } from "../../warehouse-packing/create-warehouse-packing/modal/print-list-bill-package-modal";
;

export const DetailHeaderAction = observer(() => {
    const [t, i18n, ready] = useTranslation('warehouse-packing', { keyPrefix: 'create_packing' });
    const [labelButton, setLabelButton] = useState<"print_bill" | "print_tutorial" | "print_bill_packing">("print_bill_packing");
    const { detail } = useDetailPackingWarehousesContext()
    const packageBillRef = useRef<any>();
    const listBillRef = useRef<any>();
    const [openPrintOrderPacking, setOpenPrintOrderPacking] = useState<boolean>(false)
    const [openPrintComboPacking, setOpenPrintComboPacking] = useState<boolean>(false)
    const onPrintPacking = () => {
        setOpenPrintOrderPacking(true);
    }
    const onPrintComboPacking = () => {
        setOpenPrintComboPacking(true);
    }

    const onToggleAction = (type: "print_bill" | "print_tutorial" | "print_bill_packing") => {
        setLabelButton(type);
        if (type === "print_bill_packing") {
            onPrintComboPacking()
        }
        if (type === "print_bill") {
            if (detail.data_package.length === 0) {
                Toast(t('please_add_package'), 'error');
                return;
            }
            listBillRef.current?.open();
        }
        if (type === "print_tutorial") {
            onPrintPacking();
        }
    }

    return <>
        <div className="w-full h-12 px-3 flex flex-row justify-between items-center border-b relative">
            <span className="font-medium text-lg">{t("detail_title")} {detail.code}</span>
            <div className="flex flex-row items-center space-x-2">
                <ButtonAdd
                    selectedKeys={labelButton}
                    menus={[
                        {
                            key: 'print_bill_packing',
                            label: t('print_bill_packing'),
                            onClick: () => {
                                onToggleAction("print_bill_packing")
                            }
                        },
                        {
                            key: 'print_bill',
                            label: t('print_bill'),
                            onClick: () => {
                                onToggleAction("print_bill")
                                listBillRef.current?.open();
                            }
                        },
                    ]}
                    iconLeft={"printer-outline"}
                    label={t(labelButton)!}
                    template='ActionBlueOutline'
                    onClick={() => onToggleAction(labelButton)}
                />
                <ModalPrintPacking data={detail} isOpen={openPrintComboPacking} onCloseModal={(value) => setOpenPrintComboPacking(value)} />
            </div>
        </div>
        <div className="relative">
            <PrintListBillPackageModal ref={listBillRef} packages={detail.data_package} />
        </div>
    </>

})
