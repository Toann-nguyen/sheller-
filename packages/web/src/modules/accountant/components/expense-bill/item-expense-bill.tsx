import { Dropdown } from "antd";
import { currencyFormat, getImageViewUrl } from "core-common";
import { ExpenditureType, ExpensePrintTemplateModal, PlanningExpenseBillActionType, SpendingPlanModel } from "core-model";
import { CreateTransferWithdrawalMoneyProvider, ExpenseBillDetailProvider, useManagementExpenditureBillsContext } from "core-modules";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import moment from "moment";
import { useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonIcon, CheckMarkOutline } from "web-components";
import { PrintPreviewExpenseBill } from "web-container";
import { ButotnDownloadExpensePdf } from "../../containers/expenditure/planning-expenditure-tbill/modal-preview-expense/lbutton-download-expense-pdf";
import { ModalPreviewExpensediture } from "../../containers/expenditure/planning-expenditure-tbill/modal-preview-expense/modal-preview-expense";
import { ModalQuickWithdrawMoney } from "../../containers/expenditure/planning-expenditure-tbill/modal-quick-withdraw/modal-quick-withdraw";
import { ModalUpdateAllocation } from "../../containers/expenditure/planning-expenditure-tbill/modal-update-allocation/modal-update-allocation";

interface IProps {
    item: SpendingPlanModel;
    isSub?: boolean;
}

export const ItemExpensetBill = observer(({ item, isSub }: IProps) => {
    const [t] = useTranslation("accountant", { keyPrefix: "list" });
    const componentRef = useRef<any>();
    const contentRef = useRef<any>();
    const headerRef = useRef<any>();
    const footerRef = useRef<any>();
    const modalPreviewRef = useRef<any>();
    const modalAllocationRef = useRef<any>();
    const modalQuickWithDrawRef = useRef<any>();
    const { onRefresh } = useManagementExpenditureBillsContext()
    const [actionType, setActionType] = useState<PlanningExpenseBillActionType | undefined>(undefined)
    const { cacheStore: { infoCompany } } = useCoreStores()

    let dataPrint = useMemo(() => {
        let dataPrint: ExpensePrintTemplateModal = {
            header: {
                code: item?.code,
                created_at: moment(item?.payment_at),
                amount: item?.amount,
            },
            code: item?.code,
            created_at: moment(item?.payment_at),
            amount: item?.amount,
            order: {
                code: item?.order?.code,
            },
            contract: item?.contract,
            receiver_name: item?.receiver_name,
            descriptions: item?.descriptions,
            receiver_address: item?.receiver_address,
            province: item?.province,
            district: item?.district,
            ward: item?.ward,
            created_by: {
                id: item?.receiver_information?.user_id,
                fullname: item?.receiver_information?.user_name,
            },
            money_account: item?.money_account,
            payment_method: item?.payment_method,
            footer: {
                infoCompany: infoCompany,
                logoUrl: getImageViewUrl(infoCompany.image_ids),
                system_publisher_logo: "/images/logo2.png",
            }
        }
        return dataPrint
    }, [JSON.stringify(item)])

    const activeActionQuickWithDraw = () => {
        setActionType(PlanningExpenseBillActionType.WITHDRAW);
        modalQuickWithDrawRef.current.open();
    }

    const activeActionAllocation = () => {
        setActionType(PlanningExpenseBillActionType.UPDATE);
        modalAllocationRef.current.open();
    }

    const activeActionPrint = () => {
        setActionType(PlanningExpenseBillActionType.PRINT);
        modalPreviewRef.current.open();
    }

    const onActionDownload = async (e, callAsync) => {
        try {
            await callAsync(dataPrint)
        } catch (error) {
            console.warn(error)
        }
    }

    const renderStatus = () => {
        if (item.status === ExpenditureType.UNPAY) {
            return <div style={{ width: 'fit-content' }} className="px-2 h-6 rounded-full bg-orange-50 flex flex-row items-center">
                <span className='text-lmd text-orange-400'>{t('watting_transfer')}</span>
            </div>
        }
        if (item.status === ExpenditureType.DONE) {
            return <div style={{ width: 'fit-content' }} className="px-2 h-6 rounded-full bg-green-50 flex flex-row items-center">
                <span className='text-lmd text-green-600'>{t('done')}</span>
            </div>
        }
        return null;
    }

    const renderDropdownAction = () => {
        let dataMenu = [
            {
                key: 1,
                defaulAtionf: [
                    ExpenditureType.EXPENSE_SHEET_COMPLETE,
                ],
                label: <ButotnDownloadExpensePdf
                    onClick={onActionDownload}
                    classNames=''
                    label={t('download_expense_bill')}
                />,
                style: { borderRadius: 0 },
                onClick: () => {
                }
            },
            {
                key: 2,
                label: t('print_expense_bill'),
                style: { borderRadius: 0 },
                onClick: () => {
                    activeActionPrint()
                }
            },
            {
                key: 3,
                defaulAtionf: [
                    ExpenditureType.EXPENSE_SHEET_WATTING_HANDLE,
                ],
                label: t('transfer'),
                style: { borderRadius: 0 },
                onClick: () => {
                    activeActionQuickWithDraw()
                }
            },
        ]

        let actionDefault = dataMenu.find((el) => el.defaulAtionf?.includes(item.status!))


        return <Dropdown
            className="w-full"
            menu={{
                items: dataMenu,
                style: { paddingInline: 0, },
            }}
            overlayStyle={{ paddingInline: 0 }}
            trigger={['click']}
        >
            <div className="flex flex-row items-center space-x-1 cursor-pointer">
                {actionDefault &&
                    <button
                        onClick={(e) => {
                            e.stopPropagation()
                            actionDefault.onClick()
                        }
                        }
                        className="text-lmd text-blue-400">
                        {actionDefault.label}
                    </button>
                }
                <ButtonIcon
                    icon="arrowdown"
                    size="xs"
                    color={Colors.blue[400]}
                />
            </div>
        </Dropdown>
    }

    const returnReferenceCode = () => {
        if (item.order?.order_code) {
            return item.order?.order_code
        }
        if (item.contract?.contract_number) {
            return item.contract?.contract_number
        }
        return "N/A"
    }

    return <>
        <div className="flex flex-row w-full h-[44px] flex-none border-b items-center text-lmd text-gray-700">
            <div className="px-3 min-w-[150px]"> {renderStatus()}</div>
            <div className="px-3 w-1/4 flex text-blue-400 ">
                <span
                    onClick={() => {
                        setActionType(PlanningExpenseBillActionType.PRINT)
                        modalPreviewRef.current.open()
                    }}
                    className="cursor-pointer">{item.code}</span>
            </div>
            <div className="px-3 w-1/4 flex">{item.payment_at ? moment(item.payment_at).format("DD/MM/YYYY") : undefined}</div>
            <div className="px-3 w-1/4 flex text-blue-600">{returnReferenceCode()}</div>
            <div className="px-3 w-1/4 flex">
                <p className="line-clamp-1" title={item.receiver_name}>{item.receiver_name}</p>
            </div>
            <div className="px-3 w-1/4 flex">{currencyFormat(Number(item.amount))}</div>
            <div className="px-3 w-[108px] flex-none">
                <CheckMarkOutline
                    checked={item.json_detail && item.json_detail.length > 0}
                    onChange={() => {
                        activeActionAllocation()
                    }}
                    color="green"
                />
            </div>
            <div className="w-[140px] px-3 flex-none">{renderDropdownAction()}</div>
        </div>
        <div className="fixed top-0 -left-[200%]">
            <PrintPreviewExpenseBill
                pageSize='A4'
                dataBill={dataPrint}
                componentRef={componentRef}
                headerRef={headerRef}
                footerRef={footerRef}
                contentRef={contentRef}
            />
        </div>
        <ModalPreviewExpensediture dataBill={dataPrint} ref={modalPreviewRef} />
        <CreateTransferWithdrawalMoneyProvider >
            <ExpenseBillDetailProvider actionType={actionType} bill={item}>
                <ModalQuickWithdrawMoney
                    onRefresh={onRefresh}
                    item={item} ref={modalQuickWithDrawRef} />
            </ExpenseBillDetailProvider>
        </CreateTransferWithdrawalMoneyProvider>
        <ExpenseBillDetailProvider actionType={actionType} bill={item}>
            <ModalUpdateAllocation ref={modalAllocationRef} />
        </ExpenseBillDetailProvider>
    </>
})