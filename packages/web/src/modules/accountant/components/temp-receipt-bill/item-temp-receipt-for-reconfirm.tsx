// import { Dropdown } from "antd";
// import classNames from "classnames";
// import { CURRENCY_MONEY, ROLE } from "core-assets";
// import { checkPermissionRole, currencyFormat } from "core-common";
// import { BillType, InCommingPlanModel, REFFERENCE_RECEIPT_TYPE } from "core-model";
// import { PlanningReceiptBillActionType, PlanningReceiptBillDetailProvider } from "core-modules";
// import { useCoreStores } from "core-store";
// import { observer } from "mobx-react";
// import moment from "moment";
// import { useEffect, useRef, useState } from "react";
// import { useTranslation } from "react-i18next";
// import { Colors } from "web-assets";
// import { ButtonIcon } from "web-components";
// import { PlanningBillDetailModal } from "../../containers/revenue/list/planning-receip-tbill/bill-detail-modal/planning-bill-detail-modal";
// import { ModalPreviewReceipt } from "../../containers/revenue/list/planning-receip-tbill/modal-preview-receipt/modal-preview-receipt";

// interface IProps {
//     item: InCommingPlanModel;
//     isSub?: boolean;
// }

// export const ItemTempReceiptForReConfirm = observer(({ item, isSub }: IProps) => {
//     const [t] = useTranslation("accountant", { keyPrefix: "list" });
//     const modalBillRef = useRef<any>();
//     const modalPreviewRef = useRef<any>();
//     const [actionType, setActionType] = useState<PlanningReceiptBillActionType | undefined>(undefined)
//     const { sessionStore } = useCoreStores()
//     const isAccountant = checkPermissionRole(ROLE.ROLE_TYPE_OWS_ACCOUNTANT)

//     const renderOverdue = () => {
//         if (item.status === BillType.DONE) {
//             let numDays = moment(item.payment_duedate).diff(moment(item.finish_day), 'days')
//             if (numDays < 0) {
//                 return <span className={classNames({ "text-red-300 px-2 py-1.5 rounded-full bg-red-50 ": numDays < 0 })}>{String(numDays).replace('-', "")} {t("day").toLocaleLowerCase()}</span>
//             }
//             if (numDays >= 0) {
//                 return <span className={classNames({ "text-green-500 px-2 py-1.5 rounded-lg bg-green-50": true })}>{String(0).replace('-', "")} {t("day").toLocaleLowerCase()}</span>
//             }
//         } else {
//             let numDays = moment(item.payment_duedate).diff(moment(), 'days')
//             if (numDays < 0) {
//                 return <span className={classNames({ "text-red-300 px-2 py-1.5 rounded-full bg-red-50 ": numDays < 0 })}>{String(numDays).replace('-', "")} {t("day").toLocaleLowerCase()}</span>
//             }
//             if (numDays >= 0) {
//                 return <span className={classNames({ "text-green-500 px-2 py-1.5 rounded-lg bg-green-50": true })}>{String(0).replace('-', "")} {t("day").toLocaleLowerCase()}</span>
//             }
//         }
//         return null;
//     }

//     useEffect(() => {
//         modalBillRef.current?.open()
//     }, [actionType])

//     const checkDisabled = (status: any[]) => {
//         return !status.includes(item.status!)
//     }

//     const renderDropdownAction = () => {
//         let dataMenu = [
//             {
//                 key: 1,
//                 defaulAtionof: [
//                     BillType.NOT_YET_DONE,
//                     BillType.OVERDUE
//                 ],
//                 label: t('payoff'),
//                 style: { borderRadius: 0 },
//                 disabled: checkDisabled([
//                     BillType.NOT_YET_DONE,
//                     BillType.OVERDUE,
//                 ],),
//                 onClick: () => {
//                     setActionType(PlanningReceiptBillActionType.PAYNOW);
//                     modalBillRef.current?.open()
//                 }
//             },
//             {
//                 key: 2,
//                 defaulAtionof: [
//                     isAccountant ? BillType.RECONCILIATION : undefined,
//                 ],
//                 label: t('reconciliation'),
//                 style: { borderRadius: 0 },
//                 disabled: checkDisabled([
//                     isAccountant ? BillType.RECONCILIATION : undefined,
//                 ],),
//                 onClick: () => {
//                     setActionType(PlanningReceiptBillActionType.RECONCILIATION);
//                     modalBillRef.current?.open()
//                 }
//             },
//             {
//                 key: 7,
//                 defaulAtionof: [
//                     !isAccountant ? BillType.RECONCILIATION : undefined,
//                 ],
//                 label: t('update'),
//                 style: { borderRadius: 0 },
//                 disabled: checkDisabled([
//                     !isAccountant ? BillType.RECONCILIATION : undefined,
//                 ],),
//                 onClick: () => {
//                     setActionType(PlanningReceiptBillActionType.UPDATE);
//                     modalBillRef.current?.open()
//                 }
//             },
//             {
//                 key: 8,
//                 label: t('reconfirm'),
//                 style: { borderRadius: 0 },
//                 defaulAtionof: [
//                     BillType.FAIL,
//                     BillType.RECONFIRM,
//                 ],
//                 disabled: checkDisabled([
//                     !isAccountant && BillType.FAIL,
//                     !isAccountant && BillType.RECONFIRM,
//                 ],),
//                 onClick: () => {
//                     if (!isAccountant) {
//                         setActionType(PlanningReceiptBillActionType.RECORFIRM);
//                         modalBillRef.current?.open()
//                     }
//                 }
//             },
//             {
//                 key: 6,
//                 label: t('cancel'),
//                 style: { borderRadius: 0 },
//                 disabled: checkDisabled([
//                     isAccountant ? BillType.NOT_YET_DONE : undefined,
//                 ],),
//                 onClick: () => {

//                 }
//             },
//         ]

//         let actionDefault = dataMenu.find(el => el.defaulAtionof?.includes(item.status!))

//         return <Dropdown
//             menu={{
//                 items: dataMenu,
//                 style: { paddingInline: 0, },
//             }}
//             overlayStyle={{ paddingInline: 0 }}
//             trigger={['click']}
//         >
//             <div className="flex flex-row items-center space-x-1 cursor-pointer">
//                 {actionDefault &&
//                     <button
//                         onClick={(e) => {
//                             e.stopPropagation()
//                             actionDefault.onClick()
//                         }
//                         }
//                         className="text-lmd text-blue-400">
//                         {actionDefault.label}
//                     </button>
//                 }
//                 <ButtonIcon
//                     icon="arrowdown"
//                     size="xs"
//                     color={Colors.blue[400]}
//                 />
//             </div>
//         </Dropdown>
//     }

//     const returnItemReffenceCode = () => {
//         if (item.order?.code && item.income_type == REFFERENCE_RECEIPT_TYPE.ORDER) return <span className="text-lmd">#{item.order?.code}</span>
//         if (item.contract?.contract_number && item.income_type == REFFERENCE_RECEIPT_TYPE.CONTRACT) return <span className="text-lmd">{item.contract?.contract_number}</span>
//         return ""
//     }

//     const returnBeneficiary = () => {
//         if (item.income_type == REFFERENCE_RECEIPT_TYPE.ORDER) return item.order?.buyer_name
//         if (item.income_type == REFFERENCE_RECEIPT_TYPE.CONTRACT) return item.contract?.contract_customer_serialized_data?.customer_name
//         return ""
//     }

//     const returnBeneficiaryAddress = () => {
//         if (item.income_type == REFFERENCE_RECEIPT_TYPE.ORDER) return item.order?.buyer_address
//         if (item.income_type == REFFERENCE_RECEIPT_TYPE.CONTRACT) return item.contract?.contract_customer_serialized_data?.address
//         return ""
//     }
//     // const returnItemDropdown = () => {
//     //     return (
//     //         <div className="flex flex-col rounded-lg bg-white shadow-md w-[240px] h-[120px] overflow-y-auto">
//     //             {[1, 2, 3].map((el, index) => (
//     //                 <div className="text-lmd flex flex-col gap-2 p-2.5 border" key={index}>
//     //                     <span>{t("times")} {" "} {index + 1} {moment().format("hh:mm DD/MM/YYY")}</span>
//     //                     <div className="flex flex-row items-center gap-2 ">
//     //                         <div className="bg-purple-400 py-1 px-1.5 text-white rounded-full">{"H"}</div>
//     //                         <span>Nguyen van a</span>
//     //                     </div>
//     //                 </div>
//     //             ))}
//     //         </div>
//     //     )
//     // }

//     return <>
//         <div className="flex flex-row w-full min-h-[44px] py-3 flex-none border-b items-start text-lmd text-gray-700">
//             <div className="px-3 w-[107px] flex ">{renderOverdue()}</div>
//             <div className="px-3 flex-[2] flex flex-col gap-2">
//                 <div className="flex flex-col w-full gap-0.5">
//                     <span className="text-gray-500 text-lxs">{t("buyer")}</span>
//                     <span className="text-lmd font-medium text-black">{returnBeneficiary()}</span>
//                     <span className="text-lxs">{returnBeneficiaryAddress()}</span>
//                 </div>
//                 <div className="flex flex-col w-full gap-0.5">
//                     <span className="text-gray-500 text-lxs">{t("payer_name_cash")}</span>
//                     <span className="text-lmd font-medium text-black">{item.payer_name}</span>
//                     <span className="text-lxs">{item.payer_address} {item.ward} {item.district} {item.province}</span>
//                 </div>
//             </div>
//             <div className="px-3 flex-1 flex flex-col gap-2">
//                 <span className="text-llg font-medium">{currencyFormat(Number(item.sales_receipt))}  {CURRENCY_MONEY.VND} </span>
//                 <div className="flex flex-row gap-2">
//                     <div className="w-[65px] h-[34px] border">
//                         {
//                             item.money_account?.bank_logo ?
//                                 <img className="w-full h-full object-contain" src={item.money_account?.bank_logo} />
//                                 : <img className="w-full h-full object-contain" src="/images/icons-new/icon-bank.png" />
//                         }
//                     </div>
//                     <div className="flex flex-col gap-1">
//                         <span className="text-lmd font-medium">{item.payment_method?.name}</span>
//                         <span className="text-xs">{item.money_account?.number}</span>
//                     </div>
//                 </div>
//                 <span className="text-lmd">{t("pay_date")}: {item.payment_at ? moment(item.payment_at).format("DD/MM/YYYY") : ""}</span>
//             </div>
//             <div className="px-3 flex-1 gap-2 flex flex-col">
//                 <span className="text-llg font-medium">{currencyFormat(Number())} {CURRENCY_MONEY.VND}</span>
//                 {returnItemReffenceCode()}
//                 <span className="text-lmd">{t("deadline")}: {item.payment_duedate ? moment(item.payment_duedate).format("DD/MM/YYYY") : ""}</span>
//             </div>
//             <div className="w-[180px] px-3 flex justify-end">{renderDropdownAction()}</div>
//         </div>
//         {actionType && <PlanningReceiptBillDetailProvider actionType={actionType} bill={item}>
//             <PlanningBillDetailModal ref={modalBillRef} />
//             <ModalPreviewReceipt ref={modalPreviewRef} />
//         </PlanningReceiptBillDetailProvider>}
//     </>
// })