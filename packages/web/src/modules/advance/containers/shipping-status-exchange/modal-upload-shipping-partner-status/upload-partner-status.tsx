import { Modal } from "antd";
import { ShippingPartnerModel } from "core-model";
import { useCreateShippingStatusExchangeContext } from "core-modules";
import { observer } from "mobx-react";
import { useCallback } from "react";
import { useTranslation } from 'react-i18next';
import { Colors } from "web-assets";
import { ButtonBase, IconBase, ImageView, Toast } from "web-components";
import { DropZoneSelectFile } from "./dropzone-select-file";
import "./upload-partner-status.css";

interface IProps {
    item: ShippingPartnerModel
    isOpenModal: boolean
    onCloseModal: (value: boolean) => void
}

let callBackToUploadFile: Function

export const ModalUploadShippingPartnerStatus = observer(({ onCloseModal, isOpenModal, item }: IProps) => {
    const [t, i18n, ready] = useTranslation('shipping_status_exchange');
    const { data } = useCreateShippingStatusExchangeContext()
    const onSelectFile = useCallback((callback: Function) => {
        callBackToUploadFile = callback
    }, [])

    const checkDataQualify = async () => {
        let pass = true
        data.dataImportFromExcell.forEach(el => {
            if (el.name == "" || el.name == null || el.name == undefined) {
                pass = false
            }
            if (el.tracking_code == "" || el.tracking_code == null || el.tracking_code == undefined) {
                pass = false
            }
        })
        return pass
    }

    const onConfirm = async () => {
        let dataNotEmty = await checkDataQualify()
        if (dataNotEmty) {
            item.status = data.dataImportFromExcell
            onCloseModal(false)
        } else {
            Toast(t("data_not_emty"), "error")
        }
    }

    return (
        <Modal
            closable={false}
            open={isOpenModal}
            footer={null}
            className='ant-upload-partner-status'
        >
            <div className='w-full h-full flex flex-col'>
                <div className="w-full h-[52px] flex flex-row justify-between items-center px-4 border-b border-gray-100">
                    <span className="text-llg font-medium">{t("shipping_status")}: {item.name}</span>
                    <button
                        onClick={() => {
                            onCloseModal(false);
                        }}
                    >
                        <IconBase icon="close-outline" size={21} />
                    </button>
                </div>
                <div className="flex flex-col items-center justify-center space-y-3 px-4 py-3 w-full ">
                    <div className="w-full flex flex-row space-x-2 items-center">
                        {item?.image_ids && item?.image_ids.length > 0 ?
                            <ImageView id={item.image_ids[0]} className="w-[120px] h-[40px] object-contain" />
                            :
                            <img className="w-[120px] h-[40px] border object-contain"
                                src="/images/logo.png"
                            />
                        }
                        {data.dataImportFromExcell && data.dataImportFromExcell.length > 0 && <div className="flex flex-row space-x-1 items-center cursor-pointer"
                            onClick={() => callBackToUploadFile()}
                        >
                            <IconBase icon="cloud-upload-outline" size={16} color={Colors.blue[400]} />
                            <span className="text-md text-blue-400">{t("upload")}</span>
                        </div>}
                    </div>
                    <div className="w-full">
                        <DropZoneSelectFile
                            item={item}
                            onSelectFileCallback={onSelectFile}
                        />
                    </div>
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