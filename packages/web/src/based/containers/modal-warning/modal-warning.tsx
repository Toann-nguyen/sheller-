import { Modal } from "antd";
import { useTranslation } from 'react-i18next';
import { Colors } from "web-assets";
import { ButtonBase, IconBase } from "web-components";
import "./modal-warning.css";

interface IProps {
    onConfirm?: (e?: Event) => void;
    onCancel?: () => void
    message: string
    isOpenModal: boolean
    onCloseModal: (value: boolean) => void
}

export const ModalWarning = ({ onConfirm, onCancel, onCloseModal, message, isOpenModal }: IProps) => {
    const [t, i18n, ready] = useTranslation("common");

    return (
        <Modal
            className='ant-modal-warning'
            closable={false}
            width={"460px"}
            footer={null}
            open={isOpenModal}
        >
            <div className='w-full h-full flex flex-col'>
                <div className="w-full h-[52px] flex flex-row justify-between items-center px-4 border-b border-gray-100">
                    <div className="flex flex-row items-center">
                        <IconBase icon="warning" size={21} color={Colors.red[300]} />
                        <span className="text-llg text-red-300 font-medium">{t("warning")}</span>
                    </div>
                    <button
                        onClick={() => {
                            onCloseModal(false);
                        }}
                    >
                        <IconBase icon="close-outline" size={21} />
                    </button>
                </div>
                <div className="flex flex-col py-[30px] px-3.5">
                    <span className="text-md ">{message}</span>
                </div>
                <div className="flex flex-row items-center justify-end space-x-3 py-2.5 px-3 border-t-[1px]">
                    <ButtonBase
                        className="w-[141px] flex flex-none justify-center"
                        template='ActionBase'
                        size='small'
                        label={t('cancel') || ''}
                        onClick={() => onCancel && onCancel()}
                    />
                    <ButtonBase
                        className="w-[141px] flex flex-none justify-center"
                        template='ActionBlue'
                        iconLeft="complete"
                        size='small'
                        label={t('confirm') || ''}
                        onClick={(e) => onConfirm && onConfirm(e)}
                    />
                </div>
            </div>
        </Modal >
    );
}