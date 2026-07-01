import { PaymentMethodInPaymenOrderType, PaymentOrderTemplateModel } from 'core-model';
import { useCreatePaymentOrderBillContext } from 'core-modules';
import { observer } from 'mobx-react';
import moment from 'moment';
import React, { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ButtonBase } from 'web-components';
import { ModalPreviewPrintPaymentOrderBill } from '../modal-print-payment-order/modal-print-payment-order';

export const HeaderPaymentOrderbill = observer(() => {
    const [t, i18n, ready] = useTranslation('payment-order');
    const [openPrintModal, setOpenPrintModal] = useState(false)
    const { data } = useCreatePaymentOrderBillContext()
    const modalRef = React.useRef<any>()

    let dataBill = useMemo(() => {
        let newbill: PaymentOrderTemplateModel = {
            header: {
                code: data?.code,
                created_at: moment(data?.created_at),
                amount: data?.money_amount,
            },
            code: data?.code,
            created_at: moment(data?.created_at),
            amount: data?.money_amount,
            receiver_name: data?.receiver_info?.name,
            descriptions: data?.content,
            approver_count: data?.approvers ? data.approvers.length : 4,
            receiver_address: data?.receiver_info?.address,
            request_by_name: data.requirer?.fullname,
            created_by_name: data?.created_by.fullname,
            bank_account_name: data?.payment_method_type == PaymentMethodInPaymenOrderType.TYPE_BANK_TRANSFER ? data?.receiver_bank_account?.owner : "",
            bank_account_number: data?.payment_method_type == PaymentMethodInPaymenOrderType.TYPE_BANK_TRANSFER ? data?.receiver_bank_account?.number : "",
            payment_method_name: data?.payment_method_type == PaymentMethodInPaymenOrderType.TYPE_BANK_TRANSFER ? t("transfer") : t("cash"),
            bank_receiver_name: data?.payment_method_type == PaymentMethodInPaymenOrderType.TYPE_BANK_TRANSFER ? data?.receiver_bank_account?.bank_name : "",
            province: data.receiver_info?.province,
            district: data.receiver_info?.district,
            ward: data.receiver_info?.ward,
            spending_plan_code: data.spendingPlanSelect ? data.spendingPlanSelect.code : "",
            document_list: []
        }

        return newbill
    }, [JSON.stringify(data)])


    return (
        <div>
            <div className="w-full border-dashed border-b-[1px] h-[48px] flex flex-start justify-between items-center px-4">
                <span className="text-[16px] leading-[20px] font-[500]">{t("payment_request")}</span>
                {data.step > 1 && <div className='flex flex-row space-x-3'>
                    <ButtonBase label={t("payment_request")!}
                        iconLeft='printer-outline' size='xs'
                        template='ActionBlueNoBorder'
                        onClick={() => {
                            modalRef.current?.open()
                        }}
                    />
                </div>}
            </div>
            <ModalPreviewPrintPaymentOrderBill
                dataBill={dataBill}
                ref={modalRef} />
        </div>
    )
})
