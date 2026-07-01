import { Dropdown } from "antd";
import classNames from "classnames";
import { currencyFormat } from "core-common";
import { ExpenditureType, PlanningExpenseBillActionType, SpendingPlanModel } from "core-model";
import { PlanningExpenseBillDetailProvider, useManagementExpenditureBillsContext } from "core-modules";
import { AccountingAPI } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { hideLoading, showLoading } from "web-common";
import { ButtonIcon, Toast } from "web-components";
import { ModalNotiFyWarning } from "web-container";
import { ExpensePlanDetailModal } from "../../containers/expenditure/expense-plan-modal-detial/expense-plan-detail-modal";

interface IProps {
    item: SpendingPlanModel;
    isSub?: boolean;
}

export const ItemSpendingPlan = observer(({ item, isSub }: IProps) => {
    const [t] = useTranslation("accountant", { keyPrefix: "list" });
    const modalBillRef = useRef<any>();
    const [openModal, setOpenModal] = useState(false)
    const { onRefresh } = useManagementExpenditureBillsContext()
    const [actionType, setActionType] = useState<PlanningExpenseBillActionType | undefined>(undefined)

    const onCancelPlanningExpenseditureBill = async () => {
        showLoading()
        let resApi = await AccountingAPI.onCancelExpensePlan({ id: item.id })
        if (resApi.Status) {
            Toast(resApi.Message || "", "success")
            onRefresh()
        } else {
            Toast(resApi.Message || "", "error")
        }
        hideLoading()
    }

    const renderStatus = () => {
        if (item.status === ExpenditureType.UNPAY) {
            return <div className="px-2 h-6 rounded-full bg-yellow-100 flex flex-row items-center">
                <span className='text-lmd text-yellow-400'>{t('not_yet_doneV2')}</span>
            </div>
        }
        if (item.status === ExpenditureType.OVERDUE) {
            return <div className="px-2 h-6 rounded-full bg-red-100 flex flex-row items-center">
                <span className='text-lmd text-red-300'>{t('overdue')}</span>
            </div>
        }
        if (item.status === ExpenditureType.DONE) {
            return <div className="px-2 h-6 rounded-full bg-green-50 flex flex-row items-center">
                <span className='text-lmd text-green-600'>{t('done')}</span>
            </div>
        }
        if (item.status === ExpenditureType.CANCEL) {
            return <div className="px-2 h-6 rounded-full bg-gray-50 flex flex-row items-center">
                <span className='text-lmd text-gray-300'>{t('close')}</span>
            </div>
        }
        return null;
    }

    const renderOverdue = () => {
        if (item.status === ExpenditureType.DONE) {
            let numDays = moment(item.expected_date).diff(moment(item.finish_day), 'days')
            if (numDays < 0) {
                return <span className={classNames({ "text-red-300": numDays < 0 })}>{String(numDays).replace('-', "")} {t("day").toLocaleLowerCase()}</span>
            }
            if (numDays >= 0) {
                return <span></span>
            }
        }
        if (item.status != ExpenditureType.DONE) {
            let numDays = moment(item.expected_date).diff(moment(), 'days')
            if (numDays < 0) {
                return <span className={classNames({ "text-red-300": numDays < 0 })}>{String(numDays).replace('-', "")} {t("day").toLocaleLowerCase()}</span>
            }
            if (numDays >= 0) {
                return <span></span>
            }
        }

        return null;
    }

    const onHandleActionExpenseditureBill = async () => {
        setActionType(PlanningExpenseBillActionType.EXPENSE)
        modalBillRef.current?.open()
    }
    const onHandleActionCancel = async () => {
        setOpenModal(true)
    }

    const checkDisabled = (status: any[]) => {
        return status.includes(item.status!)
    }

    const renderDropdownAction = (item) => {
        let dataMenu = [
            {
                key: 1,
                defaulAtionf: [
                    ExpenditureType.UNPAY,
                    ExpenditureType.OVERDUE,
                ],
                label: t('expenditure'),
                style: { borderRadius: 0 },
                disabled: checkDisabled([
                    ExpenditureType.DONE,
                    ExpenditureType.CANCEL
                ],),
                onClick: () => {
                    item.status == ExpenditureType.UNPAY && onHandleActionExpenseditureBill()
                    item.status == ExpenditureType.OVERDUE && onHandleActionExpenseditureBill()
                }
            },
            {
                key: 6,
                label: t('cancel'),
                style: { borderRadius: 0 },
                disabled: checkDisabled([
                    ExpenditureType.OVERDUE,
                    ExpenditureType.DONE,
                    ExpenditureType.CANCEL
                ],),
                onClick: () => {
                    item.status == ExpenditureType.UNPAY && onHandleActionCancel()
                }
            },
        ]

        let actionDefault = dataMenu.find((el) => el.defaulAtionf?.includes(item.status!))


        return <Dropdown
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

    return <>
        <div className="flex flex-row w-full h-[44px] py-1 flex-none border-b items-center text-lmd text-gray-700">
            {!isSub && <div className="px-3 w-[130px] flex "> {renderStatus()}</div>}
            <div className="px-3 w-[100px] flex ">{renderOverdue()}</div>
            <div className="px-3 w-[100px] flex">{item.expected_date ? moment(item.expected_date).format("DD/MM/YYYY") : undefined}</div>
            <div className="px-3 w-[100px] flex">{item.finish_day ? moment(item.finish_day).format("DD/MM/YYYY") : undefined}</div>
            <div className="px-3 flex-1 flex">
                <p className="line-clamp-1" title={item.receiver_name}>{item.receiver_name}</p>
            </div>
            <div className="px-3 w-[135px] flex">{currencyFormat(Number(item.expected_amount))}</div>
            <div className="w-[180px] px-3 flex justify-end">{renderDropdownAction(item)}</div>
        </div>
        <PlanningExpenseBillDetailProvider actionType={actionType} bill={item}>
            <ExpensePlanDetailModal ref={modalBillRef} />
        </PlanningExpenseBillDetailProvider>
        <ModalNotiFyWarning
            icon="warning"
            onCloseModal={setOpenModal}
            isOpenModal={openModal}
            onCancel={() => { setOpenModal(false) }}
            onConfirm={() => onCancelPlanningExpenseditureBill()}
            message={t("cancel_plan_message")}
        />
    </>
})