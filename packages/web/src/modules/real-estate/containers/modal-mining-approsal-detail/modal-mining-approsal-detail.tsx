import { Modal } from "antd";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonBase, IconBase } from "web-components";
import { ModalMiningApprosalDetailContent } from "./modal-mining-approsal-detail-content";
import './modal-mining-approsal-detail.css';

interface IProps {
    isOpenModal?: boolean;
    setOpenModal: (value: boolean) => void;
}

export const ModalMiningApprosalDetail = observer(({ isOpenModal, setOpenModal }: IProps) => {
    const [t] = useTranslation("real_estate", { keyPrefix: "list" });
    return <Modal
        closable={false}
        open={isOpenModal}
        footer={null}
        onCancel={() => {
            setOpenModal(false);
        }}
        className='modal-mining-approsal-detail'
    >
        <div className='w-full h-full flex flex-col justify-between text-lmd' onClick={(e) => e.stopPropagation()}>
            <div className='flex-none h-[52px] w-full'>
                <div className='flex flex-row justify-between items-center h-full w-full border-b-[1px] px-4 border-gray-100'>
                    <span className='text-llg text-black font-medium'>{t('mining_approsal_detail')}</span>
                    <button onClick={() => setOpenModal(false)}
                    >
                        <IconBase icon='close-outline' size={20} color={Colors.black} />
                    </button>
                </div>
            </div>
            <div className="w-full h-[496px] flex flex-col text-lmd text-gray-900 overflow-y-auto">
                <ModalMiningApprosalDetailContent />
            </div>

            <div className='flex-none h-[52px] w-full flex items-center justify-end space-x-2 px-4 border-t-[1px] border-gray-100'>
                <ButtonBase
                    template='ActionBlue'
                    size='xs'
                    label={t('close') || ''}
                    iconLeft="close-outline"
                    className="rounded-sm"
                    onClick={() => setOpenModal(false)}
                />
            </div>
        </div>

    </Modal>
})


