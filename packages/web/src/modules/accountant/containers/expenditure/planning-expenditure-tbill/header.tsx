import { getImageViewUrl } from "core-common";
import { ExpensePrintTemplateModal } from "core-model";
import { useCreateExpenditureBillsContext } from "core-modules";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import { useMemo, useRef } from "react";
import { useTranslation } from "react-i18next";
import { useReactToPrint } from 'react-to-print';
import { ButtonAdd, ButtonBase, IconBase } from "web-components";
import { PrintPreviewExpenseBill } from "web-container";
import { ButotnDownloadExpensePdf } from "./modal-preview-expense/lbutton-download-expense-pdf";
import { ModalPreviewExpensediture } from "./modal-preview-expense/modal-preview-expense";

type ActionType = "create" | "print" | "download"

export const HeaderExpenseBillToobar = observer(() => {
    const [t, i18n, ready] = useTranslation('accountant', { keyPrefix: 'expenditure_bill' });
    const modalRef = useRef<any>();
    const componentRef = useRef<any>();
    const headerRef = useRef<any>();
    const footerRef = useRef<any>();
    const contentRef = useRef<any>();
    const { data } = useCreateExpenditureBillsContext()
    const { sessionStore, cacheStore: { infoCompany } } = useCoreStores()

    let dataBill = useMemo(() => {
        let newbill: ExpensePrintTemplateModal = {
            header: {
                code: "",
                amount: data.expect_bill_amount,
                created_at: data.payment_date,
            },
            code: "",
            amount: data.expect_bill_amount,
            created_at: data.payment_date,
            order: {
                code: data.orderSelect?.code ? data.orderSelect?.code : undefined,
            },
            contract: {
                contract_number: data.contractSelect?.contract_number,
            },
            receiver_name: data.receiverInformation?.receiver_name,
            descriptions: data.receiverInformation?.reason_for_payment,
            receiver_address: data.receiverInformation?.address?.address,
            province: data.receiverInformation?.address?.province,
            district: data.receiverInformation?.address?.district,
            ward: data.receiverInformation?.address?.ward,
            created_by: {
                id: sessionStore.profile?.id,
                fullname: sessionStore.profile?.fullname,
            },
            money_account: data.money_account_select ? data.money_account_select : undefined,
            payment_method: data.payment_method ? data.payment_method : undefined,
            footer: {
                infoCompany: infoCompany,
                logoUrl: getImageViewUrl(infoCompany.image_ids),
                system_publisher_logo: "/images/logo2.png",
            }
        }
        return newbill
    }, [JSON.stringify(data)])

    const onToggleAction = (type: ActionType) => () => {
        if (type === "print") {
            handlePrintContract()
        }
        if (type === "download") {
        }
    }
    const handlePrintContract = useReactToPrint({
        pageStyle: `@media print {
            @page { size: A4; }
            .dx-quill-container ql-container ql-disabled{
                border: none;
            }
         }`,
        content: () => componentRef.current
    })

    const onActionDownload = async (e, callAsync) => {
        try {
            await callAsync(dataBill)
        } catch (error) {
            console.warn(error)
        }
    }


    return (
        <div className="flex flex-row px-3 py-2 justify-between border-b items-center">
            <span className="text-llg font-medium">{t("expense_voucher")}</span>
            <div className="flex flex-row space-x-2">
                <ButtonBase
                    label={t("preview")!}
                    iconLeft='eye-outline'
                    size='xs'
                    template='ActionBlueNoBorder'
                    onClick={() => {
                        modalRef.current?.open()
                    }}
                />
                <ButtonAdd
                    menus={[
                        {
                            key: '1',
                            icon: <IconBase icon='download-outline' size={'16px'} />,
                            label: <ButotnDownloadExpensePdf
                                onClick={onActionDownload}
                                classNames=''
                                label={t('download')}
                            />,
                            onClick: () => { }
                        },
                    ]}
                    iconLeft={"printer-outline"}
                    label={t("print_bill") || ""}
                    template='ActionBlue'
                    onClick={onToggleAction("print")}
                />
            </div>
            <div className="fixed top-0 -left-[200%]">
                <PrintPreviewExpenseBill
                    pageSize='A4'
                    dataBill={dataBill}
                    componentRef={componentRef}
                    headerRef={headerRef}
                    footerRef={footerRef}
                    contentRef={contentRef} />
            </div>
            <ModalPreviewExpensediture dataBill={dataBill} ref={modalRef} />
        </div>
    )
})
