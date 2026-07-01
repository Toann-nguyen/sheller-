import { Modal } from "antd";
import { ShippingPartnerModel } from "core-model";
import { useManagementShippingProcessContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from 'react-i18next';
import { hideLoading, showLoading } from "web-common";
import { ButtonBase, IconBase, Toast } from "web-components";
import { DropZoneSelectFile } from "./dropzone-select-file";
import "./upload-transport-bill-and-status.css";

interface IProps {
    item: ShippingPartnerModel
    isOpenModal: boolean
    onCloseModal: (value: boolean) => void
}

export const ModalUploadTransportBillAndStatus = observer(({ onCloseModal, isOpenModal, item }: IProps) => {
    const [t, i18n, ready] = useTranslation('shipping', { keyPrefix: "shipping_process_and_quoting" });
    const { uploadMutipleBillOfLlading, dataShippingProcess, onRefresh } = useManagementShippingProcessContext()

    const onClose = () => {
        onCloseModal(false)
        dataShippingProcess.dataImportFromExcel = []
        dataShippingProcess.dataHeader = []
        dataShippingProcess.dataFirstRow = []
    }

    const onConfirm = async () => {
        showLoading()
        let res = await uploadMutipleBillOfLlading(dataShippingProcess.dataImportFromExcel)
        if (res.status) {
            Toast(res.message || "", "success")
            onClose()
            onRefresh()
        } else {
            Toast(res.message || "", "error")
        }
        hideLoading()
    }

    return (
        <Modal
            closable={false}
            open={isOpenModal}
            footer={null}
            className='ant-upload-transport-bill-and-status'
        >
            <div className='w-full h-full flex flex-col'>
                <div className="w-full h-[52px] flex flex-row justify-between items-center px-4 border-b border-gray-100">
                    <span className="text-llg font-medium">{t("update_status_and_bill_of_lading")}</span>
                    <button
                        onClick={() => {
                            onClose();
                        }}
                    >
                        <IconBase icon="close-outline" size={21} />
                    </button>
                </div>
                <div className="flex flex-col items-center justify-center w-full">
                    <DropZoneSelectFile
                        item={item}
                    />
                </div>
                <div className="flex flex-row items-center h-[56px] justify-end px-4 space-x-3 py-3 border-t-[1px]">
                    <ButtonBase
                        className="w-[141px] flex flex-none justify-center"
                        template='ActionBlue'
                        size='medium'
                        label={t('confirm') || ''}
                        onClick={() => onConfirm && onConfirm()}
                    />
                </div>
            </div>
        </Modal>

    );
})