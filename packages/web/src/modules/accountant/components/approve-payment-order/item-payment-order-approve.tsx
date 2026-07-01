import { currencyFormatRound } from "core-common";
import { APPROVE_PAYMENT_ORDER_TYPE, PAYMENT_ORDER_APPROVE_STATUS, PaymentMethodInPaymenOrderType, PaymentOrderModel, PaymentOrderTemplateModel } from "core-model";
import { useApprovePaymentOrderContext } from "core-modules";
import { AccountingAPI } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useMemo, useRef } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { hideLoading, showLoading } from "web-common";
import { ButtonIcon, IconBase, Toast } from "web-components";
import { ModalPreviewPaymentOrderBill } from "../../containers/approve-payment-order/modal-approve-payment-order/modal-approve-payment-order";
import { AvatarApprove } from "./dropdown-avatar-approve";

interface IProps {
    item: PaymentOrderModel;
}


export const ItemPaymentOrderApprove = observer(({ item }: IProps) => {
    const [t] = useTranslation("payment-order");
    const modalRef = useRef<any>();
    const { onRefresh } = useApprovePaymentOrderContext()

    const dataFilter = [
        {
            id: PAYMENT_ORDER_APPROVE_STATUS.WATTING_APPROVE,
            name: t('pending_approval'),
            color: Colors.yellow[100],
            colorText: Colors.yellow[400],
        },
        {
            id: PAYMENT_ORDER_APPROVE_STATUS.APPROVED,
            name: t('accepted'),
            color: Colors.green[100],
            colorText: Colors.green[400],
        },
        {
            id: PAYMENT_ORDER_APPROVE_STATUS.REJECT,
            name: t('decline'),
            color: Colors.red[100],
            colorText: Colors.red[400],
        },
    ]

    const onApprovePaymentOrder = async (approval_status: APPROVE_PAYMENT_ORDER_TYPE) => {
        showLoading()
        let params = {
            approval_status: approval_status
        }
        let res = await AccountingAPI.approvePaymentOrder(item.id!, params)
        if (res.Status) {
            Toast(res.Message, "success")
            modalRef.current?.close()
            onRefresh()
        } else {
            Toast(res.Message, "error")
        }
        hideLoading()
    }

    let currentStatus = dataFilter.find(x => x.id == item.status);

    let dataBill = useMemo(() => {
        let newbill: PaymentOrderTemplateModel = {
            header: {
                code: item?.code,
                created_at: moment(item?.created_at),
                amount: item?.amount,
            },
            code: item?.code,
            created_at: moment(item?.created_at),
            amount: item?.amount,
            receiver_name: item?.receiver_info?.name,
            descriptions: item?.content,
            approver_count: item?.approvals ? item.approvals.length : 4,
            receiver_address: item?.receiver_info?.address,
            request_by_name: item.requested_by_name,
            created_by_name: item?.created_by_name,
            bank_account_name: item?.type == PaymentMethodInPaymenOrderType.TYPE_BANK_TRANSFER ? item?.receiver_bank_account?.owner : "",
            bank_account_number: item?.type == PaymentMethodInPaymenOrderType.TYPE_BANK_TRANSFER ? item?.receiver_bank_account?.number : "",
            payment_method_name: item?.type == PaymentMethodInPaymenOrderType.TYPE_BANK_TRANSFER ? t("transfer") : t("cash"),
            bank_receiver_name: item?.type == PaymentMethodInPaymenOrderType.TYPE_BANK_TRANSFER ? item?.receiver_bank_account?.bank_name : "",
            province: item.receiver_info?.province,
            district: item.receiver_info?.district,
            ward: item.receiver_info?.ward,
            spending_plan_code: item.expense_plan ? item.expense_plan.code : "",
            document_list: []
        }

        return newbill
    }, [item])

    return (
        <div className="w-full px-3 py-2 gap-2">
            <div className="w-full flex flex-row items-center justify-between">
                <div className="flex flex-row gap-2 items-center">
                    <span className="text-llg text text-gray-700 font-medium">{item?.code}</span>
                    <div className="flex flex-row gap-2">
                        <div
                            className="py-0.5 px-2 rounded-full"
                            style={{ backgroundColor: currentStatus?.color, color: currentStatus?.colorText }}
                        >
                            {currentStatus?.name}
                        </div>
                    </div>
                </div>
                <ButtonIcon
                    onClick={() => modalRef.current?.open()}
                    icon='auction-outline' size={'xs'} />
            </div>
            <div className="w-full flex flex-row space-x-3">
                <div className="flex flex-col gap-1 flex-[2] text-lmd">
                    <div className="flex flex-row gap-2 items-center">
                        <IconBase size={16} icon="profile-outline" />
                        <span>{t("requester")}: {item.requested_by_name}</span>
                    </div>
                    <div className="flex flex-row gap-2 items-center">
                        <IconBase size={16} icon="vali-outline" />
                        <span>{t("department")}: {item.department}</span>
                    </div>
                    <div className="flex flex-row gap-2 items-center">
                        <IconBase size={16} icon="profile-outline" />
                        <span>{t("creation_date")}: {item.created_by_name}</span>
                    </div>
                    <div className="flex flex-row gap-2 items-center">
                        <IconBase size={16} icon="detail-3" />
                        <span>{t("creation_date")}: {moment(item.created_at).format("DD/MM/YYYY")}</span>
                    </div>
                    <span className="text-blue-400">{item.expense_plan?.code}</span>
                </div>
                <div className="flex flex-col gap-1 flex-[2]">
                    <span className="text-lmd text-gray-500">{t("beneficiary")}</span>
                    <span className="text-lmd font-medium">{item.receiver_info?.name}</span>
                    <span className="text-lmd">{t("phoen_number")}: {item.receiver_info?.phone_number}</span>
                    <span className="text-lmd">{t("address")}: {item.receiver_info?.address} {item.receiver_info?.ward} {item.receiver_info?.district} {item.receiver_info?.province}</span>
                    {item.type == PaymentMethodInPaymenOrderType.TYPE_BANK_TRANSFER ? <div className="flex flex-row gap-2">
                        <div className="w-[65px] h-[34px] border">
                            {
                                <img className="w-full h-full object-contain" src={item.receiver_bank_account?.bank_logo ? item.receiver_bank_account?.bank_logo : "/images/icons-new/icon-bank.png"} />
                            }
                        </div>
                        <div className="flex flex-col gap-1">
                            <span className="font-medium text-llg">{item.receiver_bank_account?.number}</span>
                            <span className="text-lxs text-gray-700">{item.receiver_bank_account?.bank_name}</span>
                        </div>
                    </div> :
                        <div className="flex flex-row gap-2 font-medium">
                            <span>{t("cash_propose")}</span>
                        </div>
                    }
                </div>
                <div className="flex flex-col gap-4 flex-1">
                    <div className="flex flex-col gap-1 flex-[1]">
                        <span className="text-lmd text-gray-500">{t("content")}</span>
                        <span className="text-lmd font-medium">{item.content}</span>
                    </div>
                    <div className="flex flex-col gap-1 flex-[1]">
                        <span className="text-lmd text-gray-500">{t("amount")}</span>
                        <span className="text-lmd font-medium">{currencyFormatRound(item.amount)}</span>
                    </div>
                </div>
                <div className="flex flex-col gap-1 flex-[2] text-lmd">
                    <span className="text-lmd text-gray-500">{t("approver")}: {item.approvals?.length}</span>
                    <div className="flex flex-row gap-2 w-full">
                        {item.approvals?.map((el, index) => (
                            <AvatarApprove item={el} key={index} />
                        ))}
                    </div>
                </div>
            </div>
            <ModalPreviewPaymentOrderBill
                onApprove={onApprovePaymentOrder}
                dataBill={dataBill}
                ref={modalRef} />
        </div >
    )
})