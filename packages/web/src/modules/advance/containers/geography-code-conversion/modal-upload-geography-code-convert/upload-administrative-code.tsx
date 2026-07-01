import { Modal } from "antd";
import { ShippingPartnerModel } from "core-model";
import { observer } from "mobx-react";
import { useTranslation } from 'react-i18next';
import { IconBase, ImageView } from "web-components";
import { DropZoneSelectFile } from "./dropzone-select-file";
import "./upload-administrative-code.css";

interface IProps {
    item: ShippingPartnerModel
    isOpenModal: boolean
    onCloseModal: (value: boolean) => void
}


export const ModalUploadAdminstrativeCode = observer(({ onCloseModal, isOpenModal, item }: IProps) => {
    const [t, i18n, ready] = useTranslation('geography-code-conversion');
    return (
        <Modal
            closable={false}
            open={isOpenModal}
            footer={null}
            className='ant-upload-administrative-code'
        >
            <div className='w-full h-full flex flex-col'>
                <div className="w-full h-[52px] flex flex-row justify-between items-center px-4 border-b border-gray-100">
                    <span className="text-llg font-medium">{t("geography_code_conversion")}: {item.name}</span>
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
                    </div>
                    <div className="w-full">
                        <DropZoneSelectFile
                            item={item}
                        />
                    </div>
                </div>
            </div>
        </Modal>

    );
})