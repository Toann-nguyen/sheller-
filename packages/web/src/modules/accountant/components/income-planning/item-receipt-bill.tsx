import { Dropdown } from "antd";
import classNames from "classnames";
import { currencyFormat } from "core-common";
import { BillType, InCommingPlanModel } from "core-model";
import { PlanningReceiptBillActionType } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonIcon } from "web-components";

interface IProps {
    item: InCommingPlanModel;
    isSub?: boolean;
}

export const ItemIncomePlan = observer(({ item, isSub }: IProps) => {
    const [t] = useTranslation("accountant", { keyPrefix: "list" });
    const modalBillRef = useRef<any>();
    const modalPreviewRef = useRef<any>();
    const [actionType, setActionType] = useState<PlanningReceiptBillActionType>()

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
                <span className='text-lmd text-orange-300'>{t('reject')}</span>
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
            let numDays = moment(item.payment_duedate).diff(moment(item.finish_day), 'days')
            if (numDays < 0) {
                return <span className={classNames({ "text-red-300": numDays < 0 })}>{String(numDays).replace('-', "")} {t("day").toLocaleLowerCase()}</span>
            }
            if (numDays > 0) {
                numDays = 0;
                return <span className={classNames({ "text-red-300": numDays < 0 })}>{String(numDays).replace('-', "")} {t("day").toLocaleLowerCase()}</span>
            }
        } else {
            let numDays = moment(item.payment_duedate).diff(moment(), 'days')
            if (numDays < 0) {
                return <span className={classNames({ "text-red-300": numDays < 0 })}>{String(numDays).replace('-', "")} {t("day").toLocaleLowerCase()}</span>
            }
            if (numDays > 0) {
                numDays = 0;
                return <span className={classNames({ "text-red-300": numDays < 0 })}>{String(numDays).replace('-', "")} {t("day").toLocaleLowerCase()}</span>
            }
        }
        return null;
    }

    useEffect(() => {
        modalBillRef.current?.open()
    }, [actionType])

    const renderDropdownAction = () => {
        let dataMenu = [
            {
                key: 1,
                defaulAtionof: [
                    BillType.NOT_YET_DONE,
                    BillType.OVERDUE
                ],
                label: t('payoff'),
                style: { borderRadius: 0 },
                // disabled: checkDisabled([
                //     BillType.NOT_YET_DONE,
                //     BillType.OVERDUE
                // ],),
                onClick: () => {
                    setActionType(PlanningReceiptBillActionType.PAYNOW);
                    modalBillRef.current?.open()
                }
            },
            {
                key: 2,
                defaulAtionof: [BillType.RECONCILIATION],
                label: t('reconciliation'),
                style: { borderRadius: 0 },
                // disabled: checkDisabled([
                //     BillType.RECONCILIATION,
                //     BillType.NOT_YET_DONE
                // ],),
                onClick: () => {
                    setActionType(PlanningReceiptBillActionType.RECONCILIATION);
                    modalBillRef.current?.open()
                }
            },
            {
                key: 7,
                defaulAtionof: [
                    BillType.FAIL,
                    BillType.DONE,
                ],
                label: t('update'),
                style: { borderRadius: 0 },
                // disabled: checkDisabled([
                //     BillType.FAIL,
                //     BillType.DONE,
                //     BillType.RECONFIRM
                // ],),
                onClick: () => {
                    setActionType(PlanningReceiptBillActionType.UPDATE);
                    modalBillRef.current?.open()
                }
            },
            {
                key: 3,
                label: t('cancel_confirm'),
                style: { borderRadius: 0 },
                // disabled: checkDisabled([
                //     BillType.RECONFIRM
                // ],),
                onClick: () => {
                    setActionType(PlanningReceiptBillActionType.CANCEL_CONFIRM);

                }
            },
            {
                key: 8,
                label: t('reconfirm'),
                style: { borderRadius: 0 },
                // disabled: checkDisabled([
                //     BillType.RECONFIRM
                // ],),
                onClick: () => {
                    setActionType(PlanningReceiptBillActionType.RECORFIRM);
                    modalBillRef.current?.open()
                }
            },
            {
                key: 4,
                label: t('download_bill'),
                style: { borderRadius: 0 },
                // disabled: checkDisabled([
                //     BillType.NOT_YET_DONE,
                //     BillType.OVERDUE,
                //     BillType.RECONCILIATION,
                //     BillType.RECONFIRM,
                //     BillType.DONE,
                //     BillType.FAIL,
                //     BillType.CANCEL,
                // ],),
                onClick: () => {
                    setActionType(PlanningReceiptBillActionType.DOWNLOAD);

                }
            },
            {
                key: 5,
                label: t('print_bill'),
                style: { borderRadius: 0 },
                // disabled: checkDisabled([
                //     BillType.NOT_YET_DONE,
                //     BillType.OVERDUE,
                //     BillType.RECONCILIATION,
                //     BillType.RECONFIRM,
                //     BillType.DONE,
                //     BillType.FAIL,
                //     BillType.CANCEL,
                // ],),
                onClick: () => {
                    setActionType(PlanningReceiptBillActionType.PRINT);
                    modalPreviewRef.current.open();
                }
            },
            {
                key: 6,
                label: t('cancel_bill'),
                style: { borderRadius: 0 },
                // disabled: checkDisabled([
                //     BillType.NOT_YET_DONE,
                // ],),
                onClick: () => {

                }
            },
        ]

        let actionDefault = dataMenu.find(el => el.defaulAtionof?.includes(item.status!))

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
                {/* <IconBase icon="arrowdown" size={16} color={Colors.blue[400]} /> */}
            </div>
        </Dropdown>
    }

    return <>
        <div className="flex flex-row w-full h-[44px] flex-none border-b items-center text-lmd text-gray-700">
            {!isSub && <div className="px-3 flex-1 flex "> {renderStatus()}</div>}
            <div className="px-3 flex-1 flex ">{renderOverdue()}</div>
            <div className="px-3 flex-1 flex">{item.payment_duedate ? moment(item.payment_duedate).format("DD/MM/YYYY") : undefined}</div>
            {/* <div className="px-3 flex-1 flex">{item.sales_receipt_at ? moment(item.sales_receipt_at).format("DD/MM/YYYY") : undefined}</div>
            <div className="px-3 flex-1 flex">{item.payment_at ? moment(item.payment_at).format("DD/MM/YYYY") : undefined}</div> */}
            <div className="px-3 flex-1 flex">{item.finish_day ? moment(item.finish_day).format("DD/MM/YYYY") : undefined}</div>
            <div className="px-3 flex-1 flex">{item.payer_name}</div>
            <div className="px-3 flex-1 flex">{currencyFormat(Number(item.amount))}</div>
            <div className="w-[120px] px-3 flex">{renderDropdownAction()}</div>
        </div>
        {/* {actionType && <PlanningReceiptBillDetailProvider actionType={actionType} bill={item}>
            <BillDetailModal ref={modalBillRef} />
            <ModalPreviewReceipt ref={modalPreviewRef} />
        </PlanningReceiptBillDetailProvider>} */}
    </>
})