import { Modal } from 'antd';
import { AccountTransferMoneyModel, BanksModel, BENEFICIARY_TYPE, FORM_TYPE_TRANSFER_MONEY, ReceiverInformationTransferMoneyModel, SpendingPlanModel, TRANSFER_WITHDRAWAL_MONEY_RECEIVER_TYPE, TRANSFER_WITHDRAWAL_MONEY_STATUS, TRANSFER_WITHDRAWAL_MONEY_TYPE } from 'core-model';
import { useCreateTransferWithdrawalMoneyContext, useExpenseBillDetailContext } from 'core-modules';
import { observer } from 'mobx-react';
import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { hideLoading, showLoading, useWindowSize } from 'web-common';
import { ButtonBase, ButtonIcon, Toast } from 'web-components';
import { ContentCreateTransferWithdrawalMoney } from './content-create-transfer-withdrawal-money';
import "./modal-quick-withdraw.css";
const { confirm } = Modal

interface IProps {
    item: SpendingPlanModel;
    onRefresh: () => void;
}

export const ModalQuickWithdrawMoney = observer(forwardRef(({ item, onRefresh }: IProps, ref) => {
    const [t] = useTranslation("accountant", { keyPrefix: "list" });
    const [openModal, setOpenModal] = useState<boolean>(false);
    const componentRef = useRef<any>();
    // const { onRefresh } = useManagementExpenditureBillsContext();
    const { data: dataTransfer, onCreateTrnasferExpenseBillQuick } = useCreateTransferWithdrawalMoneyContext();
    const { data, loading } = useExpenseBillDetailContext();
    const [width, height] = useWindowSize();

    const onCloseModal = () => {
        setOpenModal(false);
    };

    const onOpenModal = () => {
        setOpenModal(true);
    };

    useEffect(() => {
        if (loading) {
            showLoading();
        } else {
            hideLoading();
        }
    }, [loading]);

    const onClose = () => {
        setOpenModal(false);
        onRefresh();
    };

    const mappingToBankModel = (item?: AccountTransferMoneyModel) => {
        let newData = new BanksModel();
        newData.id = item?.vietqr_bank_id as number;
        newData.name = item?.bank_name;
        newData.bin = item?.bank_bin;
        newData.logo = item?.bank_logo;
        return newData;
    };

    const mappingReceiverInformation = useCallback(() => {
        let newReceiverInformation = new ReceiverInformationTransferMoneyModel();
        const billDetail = data.billDetail;
        if (!billDetail) return newReceiverInformation;

        newReceiverInformation.type = billDetail.receiver_type === BENEFICIARY_TYPE.BUSINESS
            ? TRANSFER_WITHDRAWAL_MONEY_RECEIVER_TYPE.COMPANY
            : TRANSFER_WITHDRAWAL_MONEY_RECEIVER_TYPE.PERSONAL;

        switch (billDetail.receiver_type) {
            case BENEFICIARY_TYPE.BUSINESS:
                newReceiverInformation.phone_number = billDetail.company?.phone_number;
                newReceiverInformation.tax_code = billDetail.company?.tax_code;
                break;
            case BENEFICIARY_TYPE.CUSTOMER:
                newReceiverInformation.phone_number = billDetail.customer?.phone_number;
                break;
            case BENEFICIARY_TYPE.CONTACT:
                newReceiverInformation.phone_number = billDetail.contact?.phone_number;
                break;
            case BENEFICIARY_TYPE.USER:
                newReceiverInformation.phone_number = billDetail.user?.phone_number;
                break;
            default:
                break;
        }
        if (!newReceiverInformation.phone_number) {
            newReceiverInformation.phone_number = billDetail.receiver_information?.receiver_phone_number?.toString();
        }

        newReceiverInformation.name = billDetail.receiver_name;
        newReceiverInformation.province = billDetail.province;
        newReceiverInformation.province_gso_id = billDetail.province_gso_id;
        newReceiverInformation.district = billDetail.district;
        newReceiverInformation.district_gso_id = billDetail.district_gso_id;
        newReceiverInformation.ward = billDetail.ward;
        newReceiverInformation.ward_gso_id = billDetail.ward_gso_id;
        newReceiverInformation.address = billDetail.receiver_address;

        return newReceiverInformation;
    }, [data.billDetail]);

    const onMappingData = useCallback(() => {
        const billDetail = data.billDetail;
        if (!billDetail) return;

        dataTransfer.type = TRANSFER_WITHDRAWAL_MONEY_TYPE.BILL;
        dataTransfer.status = TRANSFER_WITHDRAWAL_MONEY_STATUS.TRANSFERRED;
        dataTransfer.code = billDetail.code;
        dataTransfer.expense_sheet_id = billDetail.id;
        dataTransfer.expanse_sheets = billDetail;
        dataTransfer.transfer_type = FORM_TYPE_TRANSFER_MONEY.BANK
        dataTransfer.amount = billDetail.amount ? String(billDetail.amount) : "0";
        dataTransfer.bank = mappingToBankModel(billDetail.bank_info);
        dataTransfer.owner = billDetail.bank_info?.owner;
        dataTransfer.account_number = billDetail.bank_info?.number;
        dataTransfer.fee = "0"; // Phí chuyển
        dataTransfer.content = billDetail.descriptions;
        dataTransfer.destination_account = billDetail.bank_info;
        dataTransfer.receiver_information = mappingReceiverInformation();
    }, [data.billDetail, mappingReceiverInformation, mappingToBankModel, dataTransfer]);

    useImperativeHandle(ref, () => ({
        componentRef,
        open: onOpenModal,
        close: onCloseModal,
    }));

    useEffect(() => {
        onMappingData();
    }, [onMappingData]);

    const modalWaarning = () => {
        confirm({
            title: t("warning"),
            content: t("message_warnning"),
            onOk() {
                handleTransferMoney();
            }
        });
    }


    const handleTransferMoney = async () => {
        showLoading();

        let res = await onCreateTrnasferExpenseBillQuick();
        if (res.status) {
            Toast(res.message || "", "success");
            onClose();
        } else {
            Toast(res.message || "", "error");
        }
        hideLoading();
    };

    return (
        <Modal
            className='modal-quick-withdraw'
            closable={false}
            width={900}
            footer={null}
            open={openModal}
        >
            <div className='h-full w-full flex flex-col'>
                <div className='flex flex-row justify-between items-center p-2 border-b border-gray-100'>
                    <span className='text-llg font-medium'>{t("transfer")}: {data.billDetail?.code}</span>
                    <ButtonIcon
                        size='xs'
                        icon='close-outline'
                        onClick={onCloseModal}
                    />
                </div>
                <div className='w-full h-full overflow-y-auto flex flex-col p-3 gap-2'>
                    <ContentCreateTransferWithdrawalMoney />
                </div>
                <div className="flex flex-row p-2 justify-end space-x-2 border-t border-gray-100">
                    <ButtonBase
                        template="ActionBase"
                        label={t("close1")!}
                        onClick={onCloseModal}
                        size="xs"
                    />
                    <ButtonBase
                        template="ActionBlue"
                        iconLeft='complete-outline'
                        label={t("save")!}
                        onClick={modalWaarning}
                        size="xs"
                    />
                </div>
            </div>
        </Modal>
    );
}));
