import { Dropdown } from "antd";
import classNames from "classnames";
import { ROLE } from "core-assets";
import { checkPermissionRole, currencyFormat } from "core-common";
import { BillType, InCommingPlanModel, REFFERENCE_RECEIPT_TYPE } from "core-model";
import { OrderPlanDetailProvider, PlanningReceiptBillActionType, PlanningReceiptBillDetailProvider, useManagementAccountantBillsContext } from "core-modules";
import { AccountingAPI } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { hideLoading, showLoading } from "web-common";
import { ButtonIcon, Toast } from "web-components";
import { ModalNotiFyWarning } from "web-container";
import { PlanningBillDetailModal } from "../../containers/revenue/list/planning-receip-tbill/bill-detail-modal/planning-bill-detail-modal";
import { ReconfirmBillModal } from "../../containers/revenue/list/planning-receip-tbill/bill-detail-modal/reconfirm-modal";
import { ModalOrderDetailV2 } from "../../containers/revenue/order/modal-detail-order/modal-detail-orderV2";

interface IProps {
    item: InCommingPlanModel;
    isSub?: boolean;
}

export const ItemIncomePlan = observer(({ item, isSub }: IProps) => {
    const [t] = useTranslation("accountant", { keyPrefix: "list" });
    const modalBillRef = useRef<any>();
    const modalPreviewRef = useRef<any>();
    const modalReconfirm = useRef<any>();
    const [actionType, setActionType] = useState<PlanningReceiptBillActionType | undefined>(undefined)
    const [openModal, setOpenModal] = useState(false)
    const { onRefresh } = useManagementAccountantBillsContext()
    const [activeModal, setActiveModal] = useState(false)
    const isAccountant = checkPermissionRole(ROLE.ROLE_TYPE_OWS_ACCOUNTANT)

    const handleCancelIncomPlan = async () => {
        showLoading()
        let resApi = await AccountingAPI.onCancelIncomeplan({ id: item.id })
        if (resApi.Status) {
            Toast(resApi.Message || "", "success")
            onRefresh()
            setOpenModal(false)
        } else {
            Toast(resApi.Message || "", "error")
        }
        hideLoading()
    }

    const renderStatus = () => {
        if (item.status === BillType.NOT_YET_DONE) {
            return <div className="px-2 h-6 rounded-full bg-yellow-100 flex flex-row items-center">
                <span className='text-lmd text-yellow-400'>{t('not_yet_done')}</span>
            </div>
        }
        if (item.status === BillType.OVERDUE) {
            return <div className="px-2 h-6 rounded-full bg-red-100 flex flex-row items-center">
                <span className='text-lmd text-red-300'>{t('overdue')}</span>
            </div>
        }
        if (item.status === BillType.RECONCILIATION) {
            return <div className="px-2 h-6 rounded-full bg-blue-50 flex flex-row items-center">
                <span className='text-lmd text-blue-600'>{t('reconciliation')}</span>
            </div>
        }

        if (item.status === BillType.RECONFIRM) {
            return <div className="px-2 h-6 rounded-full bg-purple-50 flex flex-row items-center">
                <span className='text-lmd text-purple-300'>{t('reconfirm')}</span>
            </div>
        }
        if (item.status === BillType.FAIL) {
            return <div className="px-2 h-6 rounded-full bg-orange-50 flex flex-row items-center">
                <span className='text-lmd text-orange-300'>{t('fail')}</span>
            </div>
        }
        if (item.status === BillType.CANCEL) {
            return <div className="px-2 h-6 rounded-full bg-gray-200 flex flex-row items-center">
                <span className='text-lmd text-gray-700'>{t('cancel')}</span>
            </div>
        }
        if (item.status === BillType.DONE) {
            return <div className="px-2 h-6 rounded-full bg-green-50 flex flex-row items-center">
                <span className='text-lmd text-green-600'>{t('done')}</span>
            </div>
        }

        return null;
    }

    const renderOverdue = () => {
        if (item.status === BillType.DONE) {
            let numDays = moment(item.payment_duedate).diff(moment(item.income_sheet_tmp?.payment_at), 'days')
            if (numDays < 0) {
                return <span className={classNames({ "text-red-300": numDays < 0 })}>{String(numDays).replace('-', "")} {t("day").toLocaleLowerCase()}</span>
            }
            if (numDays >= 0) {
                return <span>{0} {t("day").toLocaleLowerCase()}</span>
            }
        } else if (item.status === BillType.NOT_YET_DONE || item.status === BillType.OVERDUE) {
            let numDays = moment(item.payment_duedate).diff(moment(), 'days')
            if (numDays < 0) {
                return <span className={classNames({ "text-red-300": numDays < 0 })}>{String(numDays).replace('-', "")} {t("day").toLocaleLowerCase()}</span>
            }
            if (numDays >= 0) {
                return <span>{0} {t("day").toLocaleLowerCase()}</span>
            }
        } else {
            let numDays = moment(item.payment_duedate).diff(moment(item.income_sheet_tmp?.sales_receipt_at), 'days')
            if (numDays < 0) {
                return <span className={classNames({ "text-red-300": numDays < 0 })}>{String(numDays).replace('-', "")} {t("day").toLocaleLowerCase()}</span>
            }
            if (numDays >= 0) {
                return <span>{0} {t("day").toLocaleLowerCase()}</span>
            }
        }
        return null;
    }

    const returnRealColectDate = () => {
        if (item.status === BillType.DONE) {
            return item.income_sheet_tmp?.payment_at ? moment(item.income_sheet_tmp?.payment_at).format("DD/MM/YYYY") : undefined
        }
        if (item.status === BillType.RECONFIRM || item.status === BillType.FAIL || item.status === BillType.RECONCILIATION) {
            return item.income_sheet_tmp?.sales_receipt_at ? moment(item.income_sheet_tmp?.sales_receipt_at).format("DD/MM/YYYY") : undefined
        }
        return null
    }

    let isAtPayDay = moment().isSame(item.payment_duedate, 'day')

    const checkDisabled = (status: any[]) => {
        return !status.includes(item.status!)
    }

    const renderDropdownAction = () => {
        let dataMenu = [
            {
                key: 1,
                defaulactionof: [
                    BillType.NOT_YET_DONE,
                    BillType.OVERDUE
                ],
                label: t('payoff'),
                style: { borderRadius: 0 },
                disabled: checkDisabled([
                    BillType.NOT_YET_DONE,
                    BillType.OVERDUE,
                ],),
                onClick: () => {
                    setActionType(PlanningReceiptBillActionType.PAYNOW);
                    modalBillRef.current?.open()
                }
            },
            {
                key: 2,
                defaulactionof: [
                    isAccountant ? BillType.RECONCILIATION : undefined,
                ],
                label: t('reconciliation'),
                style: { borderRadius: 0 },
                disabled: checkDisabled([
                    isAccountant ? BillType.RECONCILIATION : undefined,
                ],),
                onClick: () => {
                    setActionType(PlanningReceiptBillActionType.RECONCILIATION);
                    modalBillRef.current?.open()
                }
            },
            {
                key: 7,
                defaulactionof: [
                    !isAccountant ? BillType.RECONCILIATION : undefined,
                ],
                label: t('update'),
                style: { borderRadius: 0 },
                disabled: checkDisabled([
                    !isAccountant ? BillType.RECONCILIATION : undefined,
                ],),
                onClick: () => {
                    setActionType(PlanningReceiptBillActionType.UPDATE);
                    modalBillRef.current?.open()
                }
            },
            {
                key: 8,
                label: t('reconfirm'),
                style: { borderRadius: 0 },
                defaulactionof: [
                    BillType.FAIL,
                    BillType.RECONFIRM,
                ],
                disabled: checkDisabled([
                    !isAccountant && BillType.FAIL,
                    !isAccountant && BillType.RECONFIRM,
                ],),
                onClick: () => {
                    if (!isAccountant) {
                        setActionType(PlanningReceiptBillActionType.RECORFIRM);
                        modalReconfirm.current?.open()
                    }
                }
            },
            {
                key: 6,
                label: t('cancel'),
                style: { borderRadius: 0 },
                disabled: checkDisabled([
                    (isAccountant && !isAtPayDay) ? BillType.NOT_YET_DONE : undefined,
                ],),
                onClick: () => {
                    setOpenModal(true)
                }
            },
        ]

        let actionDefault = dataMenu.find(el => el.defaulactionof?.includes(item.status!))

        return <Dropdown
            menu={{
                items: dataMenu,
                style: { paddingInline: 0, },
                // onClick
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

    const returnItemReffenceCode = () => {
        if (item.code) return item.code
        if (item.contract_number) return item.contract_number
        return "N/A"
    }

    const returnDataToProvider = () => {
        if (item.status == BillType.NOT_YET_DONE || item.status == BillType.OVERDUE || item.status == BillType.CANCEL) {
            return item
        }
        if (item.status == BillType.RECONFIRM || item.status == BillType.FAIL || item.status == BillType.RECONCILIATION) {
            return item.income_sheet_tmp
        }
        return item
    }

    return <>
        <div className="flex flex-row w-full h-[44px] flex-none border-b items-center text-lmd text-gray-700">
            {!isSub && <div className="px-3 w-[130px] flex "> {renderStatus()}</div>}
            <div className="px-3 w-[100px] flex ">{renderOverdue()}</div>
            <div className="px-3 w-[100px] flex">{item.payment_duedate ? moment(item.payment_duedate).format("DD/MM/YYYY") : undefined}</div>
            <div className="px-3 w-[100px] flex">{returnRealColectDate()}</div>
            <div className="px-3 w-[135px] flex text-blue-400">
                <button onClick={() => {
                    if (item.income_type == REFFERENCE_RECEIPT_TYPE.ORDER) {
                        setActiveModal(true)
                    }
                }}>
                    {returnItemReffenceCode()}
                </button>
            </div>
            <div className="px-3 flex-[4] flex ">
                <span title={item.payer_name} className="line-clamp-1">{item.payer_name}</span>
            </div>
            <div className="px-3 w-[130px] flex">{currencyFormat(Number(item.amount))}</div>
            <div className="w-[180px] px-3 flex justify-end">{renderDropdownAction()}</div>
        </div>
        <PlanningReceiptBillDetailProvider actionType={actionType} bill={returnDataToProvider()}>
            <PlanningBillDetailModal ref={modalBillRef} />
            <ReconfirmBillModal ref={modalReconfirm} />
        </PlanningReceiptBillDetailProvider>
        <ModalNotiFyWarning
            icon="warning"
            onCloseModal={setOpenModal}
            isOpenModal={openModal}
            onCancel={() => { setOpenModal(false) }}
            onConfirm={() => handleCancelIncomPlan()}
            message={t("cancel_plan_message")}
        />
        {activeModal && <OrderPlanDetailProvider id={item.order_id!}>
            <ModalOrderDetailV2
                openModal={activeModal}
                onCloseModal={(value) => setActiveModal(value)}
            />
        </OrderPlanDetailProvider>}
    </>
})