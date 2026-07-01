import { Dropdown, MenuProps, Modal } from "antd";
import { currencyFormatRound } from "core-common";
import { PAYMENT_ORDER_APPROVE_STATUS, PaymentOrderModel } from "core-model";
import { useManagementPaymentOrdersContext } from "core-modules";
import { AccountingAPI } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { hideLoading, showLoading } from "web-common";
import { ButtonIcon, Toast } from "web-components";
const { confirm } = Modal
interface IProps {
    item: PaymentOrderModel;
}


export const ItemPaymentOrder = observer(({ item }: IProps) => {
    const [t] = useTranslation("payment-order");
    const { setItemUpdate, setCreateOrUpdate } = useManagementPaymentOrdersContext()

    const menus: MenuProps['items'] = [
        {
            key: 'update',
            label: t('update'),
        },
        {
            key: 'cancel',
            label: t('cancel'),
            disabled: [
                PAYMENT_ORDER_APPROVE_STATUS.APPROVED,
                PAYMENT_ORDER_APPROVE_STATUS.EXPENSE,
                PAYMENT_ORDER_APPROVE_STATUS.PAID,
                PAYMENT_ORDER_APPROVE_STATUS.CANCEL,
            ].includes(item.status!)
        },
    ];

    const onAskeToCancel = () => {
        confirm({
            title: t('warning'),
            content: t('cancel_bill_warnning'),
            okText: t('confirm'),
            onOk() {
                rejectBill()
            },
            onCancel() {
                // onClose()
            },
        })
    }

    const onSelectType = (key, item) => {
        if (key == 'update') {
            setItemUpdate(item)
            setCreateOrUpdate(true)
        }
        if (key == 'cancel') {
            onAskeToCancel()
        }
    }

    const listApproveStatus =
        [
            {
                id: PAYMENT_ORDER_APPROVE_STATUS.WATTING_APPROVE,
                name: t('pending_approval')
            },
            {
                id: PAYMENT_ORDER_APPROVE_STATUS.APPROVED,
                name: t('accepted')
            },
            {
                id: PAYMENT_ORDER_APPROVE_STATUS.REJECT,
                name: t('decline')
            },
        ]

    const dataTab = [
        {
            id: PAYMENT_ORDER_APPROVE_STATUS.NEW,
            name: t("new_payment_request"),
        },
        {
            id: PAYMENT_ORDER_APPROVE_STATUS.WATTING_APPROVE,
            name: t("pending_approval"),
        },
        {
            id: PAYMENT_ORDER_APPROVE_STATUS.APPROVED,
            name: t("approve_payment"),
        },
        {
            id: PAYMENT_ORDER_APPROVE_STATUS.REJECT,
            name: t("decline"),
        },
        {
            id: PAYMENT_ORDER_APPROVE_STATUS.PAID,
            name: t("paid"),
        },
        {
            id: PAYMENT_ORDER_APPROVE_STATUS.CANCEL,
            name: t("cancel1"),
        },
        {
            id: PAYMENT_ORDER_APPROVE_STATUS.EXPENSE,
            name: t("pay"),
        },
    ]


    const rejectBill = async () => {
        showLoading()
        let resApi = await AccountingAPI.onCancelPaymentOrder(item.id!);
        if (resApi.Status) {
            Toast(resApi.Message, 'success')
        } else {
            Toast(resApi.Message, 'error')
        }
        hideLoading()
    }

    return (
        <div key={item.id} className="w-full px-3 py-2 justify-between">
            <div className="w-full flex flex-row items-center justify-between">
                <span className="text-llg text text-gray-700 font-medium">{item?.code}</span>
                <div className="flex flex-row space-x-2 items-center">
                    <span className="text-lmd font-medium">{dataTab.find(el => el.id == item.status)?.name}</span>
                    <Dropdown
                        trigger={['click']}
                        menu={{
                            items: menus,
                            selectable: true,
                            onClick: ({ key }) => {
                                onSelectType(key, item);
                            }
                        }}
                    >
                        <ButtonIcon icon='more-2' size={"xs"} />
                    </Dropdown>
                </div>
            </div>
            <div className="w-full flex flex-row items-center gap-3">
                <div className="flex flex-col gap-1 flex-[2] text-lmd">
                    <span>{t("requester")}: {item.requested_by_name}</span>
                    <span>{t("creation_date")}: {moment(item.created_at).format("DD/MM/YYYY")}</span>
                    <span>{t("content")}: {item.content}</span>
                </div>
                <div className="flex flex-col gap-1 flex-[2]">
                    <span className="text-lmd text-gray-500">{t("beneficiary")}</span>
                    <span className="text-lmd font-medium">{item.receiver_info?.name}</span>
                    {item.receiver_bank_account ? <div className="flex flex-row gap-2">
                        <div className="w-[65px] h-[34px] border">
                            {
                                <img className="w-full h-full object-contain" src={item.receiver_bank_account?.bank_logo ? item.receiver_bank_account?.bank_logo : "/images/icons-new/icon-bank.png"} />
                            }
                        </div>
                        <div className="flex flex-col gap-1">
                            <span className="font-medium text-llg">{item.receiver_bank_account?.number}</span>
                            <span className="text-lxs text-gray-700">{item.receiver_bank_account?.bank_name}</span>
                        </div>
                    </div>
                        :
                        <div className="text-llg font-medium">
                            {t("cash")}
                        </div>
                    }
                </div>

                <div className="flex flex-col gap-1 flex-[1]">
                    <span className="text-lmd text-gray-500">{t("amount")}</span>
                    <span className="text-lmd font-medium">{currencyFormatRound(item.amount)}</span>
                </div>

                <div className="flex flex-col gap-1 flex-[2] text-lmd">
                    <span>{t("plan")}: {Boolean(item.expense_plan) ? t("existing") : t("none")}</span>
                    <span>{t("send_request")}: {listApproveStatus.find(el => el.id == item.status)?.name}</span>
                    <span>{t("approval")}: {!item.approvable ? t("approval") : t("not_approved")}</span>
                    <span>{t("pay")}: {Boolean(item.expense_sheet) ? t("pay") : t("un_pay")}</span>
                </div>
            </div>
        </div >
    )
})