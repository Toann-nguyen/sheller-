import { Dropdown } from "antd";
import classNames from "classnames";
import { CURRENCY_MONEY, ROLE } from "core-assets";
import { checkPermissionRole, convertUTCTolocalTime, currencyFormat } from "core-common";
import { BillType, InCommingPlanModel, REFFERENCE_RECEIPT_TYPE } from "core-model";
import { PlanningReceiptBillActionType, PlanningReceiptBillDetailProvider } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonIcon } from "web-components";
import { PlanningBillDetailModal } from "../../containers/revenue/list/planning-receip-tbill/bill-detail-modal/planning-bill-detail-modal";
import { ReconfirmBillModal } from "../../containers/revenue/list/planning-receip-tbill/bill-detail-modal/reconfirm-modal";

interface IProps {
    item: InCommingPlanModel;
    index?: number;
    isShowStatus?: boolean;
    isShowHistory?: boolean;
}

export const ItemTempReceiptBill = observer(({ item, index, isShowStatus = false, isShowHistory = false }: IProps) => {
    const [t] = useTranslation("accountant", { keyPrefix: "list" });
    const modalBillRef = useRef<any>();
    const modalPreviewRef = useRef<any>();
    const [actionType, setActionType] = useState<PlanningReceiptBillActionType | undefined>(undefined)
    const isAccountant = checkPermissionRole(ROLE.ROLE_TYPE_OWS_ACCOUNTANT)
    const modalReconfirm = useRef<any>();

    const renderOverdue = () => {
        let numDays = moment(item.payment_duedate).diff(moment(item.sales_receipt_at), 'days')
        if (numDays < 0) {
            return <span className={classNames({ "text-red-300 px-2 py-1.5 rounded-full bg-red-50 ": numDays < 0 })}>{String(numDays).replace('-', "")} {t("day").toLocaleLowerCase()}</span>
        }
        if (numDays >= 0) {
            return <span className={classNames({ "text-green-500 px-2 py-1.5 rounded-lg bg-green-50": true })}>{String(0).replace('-', "")} {t("day").toLocaleLowerCase()}</span>
        }
        return null;
    }

    const renderStatus = () => {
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

        return null;
    }

    const checkDisabled = (status: any[]) => {
        return !status.includes(item.status!)
    }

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
                defaulAtionof: [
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
                defaulAtionof: [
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
                defaulAtionof: [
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
                    isAccountant ? BillType.NOT_YET_DONE : undefined,
                ],),
                onClick: () => {

                }
            },
        ]

        let actionDefault = dataMenu.find(el => el.defaulAtionof?.includes(item.status!))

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

    const returnItemReffenceCode = () => {
        if (item.order?.code && item.income_type == REFFERENCE_RECEIPT_TYPE.ORDER) return <span className="text-lmd">#{item.order?.code}</span>
        if (item.contract?.contract_number && item.income_type == REFFERENCE_RECEIPT_TYPE.CONTRACT) return <span className="text-lmd">{item.contract?.contract_number}</span>
        return ""
    }

    const returnBeneficiary = () => {
        if (item.income_type == REFFERENCE_RECEIPT_TYPE.ORDER) return item.order?.buyer_name
        if (item.income_type == REFFERENCE_RECEIPT_TYPE.CONTRACT) return item.contract?.contract_customer_serialized_data?.object_name
        return ""
    }

    const returnBeneficiaryAddress = () => {
        if (item.income_type == REFFERENCE_RECEIPT_TYPE.ORDER) return item.order?.buyer_address
        if (item.income_type == REFFERENCE_RECEIPT_TYPE.CONTRACT) return item.contract?.contract_customer_serialized_data?.address
        return ""
    }

    const returnItemDropdown = () => {
        return (
            <div className="flex flex-col rounded-lg bg-white shadow-md w-[240px] h-[120px] overflow-y-auto border">
                {item.incomeVerificationHistories.map((el, index) => (
                    <div className="text-lmd flex flex-col gap-2 p-2.5 border" key={index}>
                        <span>{t("times")} {" "} {index + 1}  {convertUTCTolocalTime(el.request_at)} </span>
                        <div className="flex flex-row items-center gap-2 ">
                            <div className="bg-purple-400 py-1 px-1.5 text-white rounded-full">{el.user_request_name?.charAt(0).toUpperCase()}</div>
                            <span>{el?.user_request_name}</span>
                        </div>
                    </div>
                ))}
            </div>
        )
    }

    return <>
        <div className="flex flex-col w-full py-3 border-b items-start text-lmd text-gray-700">
            <div className="flex flex-row w-full">
                <div className="px-3 w-[107px] flex flex-col items-start justify-start ">{renderOverdue()}</div>
                <div className="px-3 flex-[2] flex flex-col gap-2">
                    <div className="flex flex-col w-full gap-0.5">
                        <span className="text-gray-500 text-lxs">{t("buyer")}</span>
                        <span className="text-lmd font-medium text-black">{returnBeneficiary()}</span>
                        <span className="text-lxs">{returnBeneficiaryAddress()}</span>
                    </div>
                    <div className="flex flex-col w-full gap-0.5">
                        <span className="text-gray-500 text-lxs">{t("payer_name_cash")}</span>
                        <span className="text-lmd font-medium text-black">{item.payer_name}</span>
                        <span className="text-lxs">{item.payer_address} {item.ward} {item.district} {item.province}</span>
                    </div>
                </div>
                <div className="px-3 flex-1 flex flex-col gap-5">
                    <div className="flex flex-col gap-2">
                        <span className="text-llg font-medium">{currencyFormat(Number(item.sales_receipt))}  {CURRENCY_MONEY.VND} </span>
                        <div className="flex flex-row gap-1.5">
                            <div className="w-[65px] h-[34px] border">
                                {
                                    item.money_account?.bank_logo ?
                                        <img className="w-full h-full object-contain" src={item.money_account?.bank_logo} />
                                        : <img className="w-full h-full object-contain" src="/images/icons-new/icon-bank.png" />
                                }
                            </div>
                            <div className="flex flex-col gap-1">
                                <span className="text-lmd font-medium">{item.payment_method?.name}</span>
                                <span className="text-xs">{item.money_account?.number}</span>
                            </div>
                        </div>
                        <span>{t("pay_date")}: {item.sales_receipt_at ? moment(item.sales_receipt_at).format("DD/MM/YYYY") : ""}</span>
                    </div>

                    {isShowHistory && <Dropdown
                        trigger={["hover"]}
                        dropdownRender={() => returnItemDropdown()}
                    >
                        <span className="text-blue-400">{t("request_history")}</span>
                    </Dropdown>}
                </div>
                <div className="px-3 flex-1 flex flex-col ">
                    <span className="text-llg font-medium">{currencyFormat(Number(item.amount))} {CURRENCY_MONEY.VND}</span>
                    {returnItemReffenceCode()}
                    <span>{t("deadline")}: {item.payment_duedate ? moment(item.payment_duedate).format("DD/MM/YYYY") : ""}</span>
                </div>
                {isShowStatus && <div className="flex-[0.5] flex flex-col items-center justify-center ">
                    <span>{renderStatus()}</span>
                </div>}
                <div className="flex-[0.5] px-3 flex flex-col items-end">
                    <span>{renderDropdownAction()}</span>
                </div>
            </div>
        </div>
        <PlanningReceiptBillDetailProvider actionType={actionType} bill={item}>
            <PlanningBillDetailModal ref={modalBillRef} />
            <ReconfirmBillModal ref={modalReconfirm} />
        </PlanningReceiptBillDetailProvider>
    </>
})