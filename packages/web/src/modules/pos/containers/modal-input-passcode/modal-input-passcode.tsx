import { Modal } from "antd";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from 'react-i18next';
import { ButtonBase, IconBase } from "web-components";
import OTPInput from "../../components/opt-input";
import "./modal-input-passcode.css";

interface IProps {
    isOpenModal: boolean
    passKey?: string
    onCloseModal: (value: boolean) => void
    onConfirm?: (e: Event) => void;
    unLockAutoMachine?: (value: boolean) => void
    onCancel?: () => void
}

export const ModalInputPassCode = observer(({ onCancel, onCloseModal, isOpenModal, passKey, unLockAutoMachine }: IProps) => {
    const [t, i18n, ready] = useTranslation("pos");
    const [pin, setPin] = useState('' as string)
    const [errorKey, setErrorKey] = useState(false)

    const handleSubmit = (pin: string) => {
        setPin(pin)
    }

    const onClear = () => {
        setPin('')
        setErrorKey(false)
    }

    const handleConfirm = (e: Event) => {
        if (passKey == pin) {
            onCloseModal(false)
            unLockAutoMachine && unLockAutoMachine(false)
            onClear()
        } else {
            setErrorKey(true)
        }
    }

    return (
        <Modal
            closable={false}
            open={isOpenModal}
            footer={null}
            width={600}
            className='modal-input-passcode'
        >
            <div className='w-full h-full flex flex-col'>
                <div className="w-full h-[52px] flex flex-row justify-between items-center px-4 border-b border-gray-100">
                    <span className="text-llg font-medium">{t("unLock")}</span>
                    <button
                        onClick={() => {
                            onCloseModal(false);
                        }}
                    >
                        <IconBase icon="close-outline" size={21} />
                    </button>
                </div>
                <div className="flex text-lmd flex-col gap-[30px] p-4 w-full min-h-[200px]">
                    <div className="flex flex-col gap-2">
                        <span className="font-medium">Xin chào, Khải</span>
                        <span>{t("enter_pass")}</span>
                    </div>
                    <div className="w-full flex flex-row px-[126px]">
                        <OTPInput length={5} onComplete={handleSubmit} />
                    </div>
                    {errorKey && <span className="text-red-500">Mã pin không đúng</span>}
                </div>
                <div className="flex flex-row items-center h-[56px] justify-end space-x-3 p-3 border-t-[1px]">
                    <ButtonBase
                        className="w-[141px] flex flex-none justify-center"
                        template='ActionBase'
                        size='small'
                        label={t('close_modal') || ''}
                        onClick={() => onCloseModal(false)}
                    />
                    <ButtonBase
                        className="w-[141px] flex flex-none justify-center"
                        template='ActionBlue'
                        size='small'
                        label={t('confirm') || ''}
                        onClick={(e) => handleConfirm(e)}
                    />
                </div>
            </div>
        </Modal>

    );
})