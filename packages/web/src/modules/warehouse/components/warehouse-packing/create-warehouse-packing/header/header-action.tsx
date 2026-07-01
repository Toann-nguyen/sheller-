import { useCreatePackingWarehousesContext, useManagementPackingWarehousesContext } from "core-modules";
import { observer } from "mobx-react";
import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { ButtonAdd, ButtonBase, Toast } from "web-components";
import { ModalPrintPacking } from "../modal/modal-print-combo-packing/modal-print-combo-packing";
import { ModalPrintPackingTutorial } from "../modal/modal-print-order-packing/modal-print-tutorial-packing";
import { PrintListBillPackageModal } from "../modal/print-list-bill-package-modal";

export const HeaderAction = observer(() => {
    const [t, i18n, ready] = useTranslation('warehouse-packing', { keyPrefix: 'create_packing' });
    const [labelButton, setLabelButton] = useState<"print_bill" | "print_tutorial" | "print_bill_packing">("print_bill_packing");
    const { data, clearData } = useCreatePackingWarehousesContext()
    const { setCreateOrUpdate, onRefresh } = useManagementPackingWarehousesContext()
    const [openPrintOrderPacking, setOpenPrintOrderPacking] = useState<boolean>(false)
    const [openPrintComboPacking, setOpenPrintComboPacking] = useState<boolean>(false)
    const listBillRef = useRef<any>();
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
            if (data.data_package.length === 0) {
                Toast(t('please_add_package'), 'error');
                return;
            }
            listBillRef.current?.open();
        }
        if (type === "print_tutorial") {
            onPrintPacking();
        }
    }
    const onClose = () => {
        onRefresh();
        setCreateOrUpdate(false)
        clearData()
    }

    return <>
        <div className="w-full h-12 px-3 flex flex-row justify-between items-center border-b relative">
            <span className="font-medium text-lg">{t("title")}</span>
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
                        // {
                        //     key: 'print_tutorial',
                        //     label: t('print_tutorial'),
                        //     onClick: () => {
                        //         onToggleAction("print_tutorial")
                        //     }
                        // },
                    ]}
                    iconLeft={"printer-outline"}
                    label={t(labelButton)!}
                    template='ActionBlueOutline'
                    onClick={() => onToggleAction(labelButton)}
                />
                <ButtonBase label={t("close")!}
                    iconRight="close-outline"
                    size="xs"
                    onClick={onClose}
                />
            </div>
            <ModalPrintPacking data={data} isOpen={openPrintComboPacking} onCloseModal={(value) => setOpenPrintComboPacking(value)} />
            <ModalPrintPackingTutorial isOpen={openPrintOrderPacking} onCloseModal={(value) => setOpenPrintOrderPacking(value)} />
            {/* <PrintPackageBillModal ref={packageBillRef} /> */}

        </div>
        <PrintListBillPackageModal ref={listBillRef} packages={data.data_package} />
    </>
})
