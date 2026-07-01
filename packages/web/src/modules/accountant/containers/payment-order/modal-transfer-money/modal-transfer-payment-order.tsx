import { Modal } from "antd";
import { ExpensePrintTemplateModal } from "core-model";
import { CreateTransferWithdrawalMoneyProvider, useCreatePaymentOrderBillContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { PrintPreviewExpenseBill } from "web-container";
import './modal-transfer-payment-order.css';
import { PaymentOrderTransferMoneyContentRight } from "./payment-order-transfer-money-content-right";

interface IProps {
    setOpen: (value: boolean) => void;
    openModal: boolean;
}
export const ModalTransferPaymentOrder = observer(({ setOpen, openModal }: IProps) => {

    return (
        <Modal
            className='modal-preview-receipt'
            style={{ top: "5vh", padding: 0, paddingLeft: "12%", paddingRight: "10%" }}
            bodyStyle={{ height: "90vh", padding: 0 }}
            closable={false}
            width={"100vw"}
            footer={null}
            open={openModal}
            onCancel={() => {
                setOpen(false);
            }}
        // className="modal-transfer-payment-order"
        >
            <ContentModal
                onCloseModal={setOpen}
            />
        </Modal>
    )
});
const ContentModal = observer(({ onCloseModal }) => {
    const [t] = useTranslation('accountant', { keyPrefix: 'advance_refund_money' })
    const { data } = useCreatePaymentOrderBillContext()

    let dataPrint = useMemo(() => {
        let dataPrint: ExpensePrintTemplateModal = {
            header: {
                code: data.detailExpenseBill?.code,
                created_at: moment(data.detailExpenseBill?.payment_at),
                amount: data.detailExpenseBill?.amount,
            },
            code: data.detailExpenseBill?.code,
            created_at: moment(data.detailExpenseBill?.payment_at),
            amount: data.detailExpenseBill?.amount,
            order: {
                code: data.detailExpenseBill?.order?.code,
            },
            contract: data.detailExpenseBill?.contract,
            receiver_name: data.detailExpenseBill?.receiver_name,
            descriptions: data.detailExpenseBill?.descriptions,
            receiver_address: data.detailExpenseBill?.receiver_address,
            province: data.detailExpenseBill?.province,
            district: data.detailExpenseBill?.district,
            ward: data.detailExpenseBill?.ward,
            created_by: {
                id: data.detailExpenseBill?.receiver_information?.user_id,
                fullname: data.detailExpenseBill?.receiver_information?.user_name,
            },
            money_account: data.detailExpenseBill?.money_account,
            payment_method: data.detailExpenseBill?.payment_method,
        }
        return dataPrint
    }, [JSON.stringify(data.detailExpenseBill)])

    return (
        <div className='flex flex-col w-full h-full' onClick={e => e.stopPropagation()}>
            <div className='flex flex-row justify-between items-center h-[52px] w-full border-b p-4 border-gray-100'>
                <span className='text-llg text-black font-medium'>{t("transfer_money")}</span>
                <div onClick={() => onCloseModal(false)}>
                    <IconBase icon='close-outline' className="cursor-pointer" size='18' color={Colors.black} />
                </div>
            </div>
            <div className="w-full h-[calc(100%-52px)] flex ">
                <div className="w-2/3 flex-none pt-5 px-8 bg-gray-50 overflow-y-auto">
                    <div className="w-full scale-90">
                        <PrintPreviewExpenseBill
                            pageSize='A4'
                            dataBill={dataPrint}
                        />
                    </div>
                </div>
                <CreateTransferWithdrawalMoneyProvider>
                    <PaymentOrderTransferMoneyContentRight />
                </CreateTransferWithdrawalMoneyProvider>
            </div>

        </div>
    )
})