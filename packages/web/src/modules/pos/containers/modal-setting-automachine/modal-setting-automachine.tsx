import { Modal } from "antd";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from 'react-i18next';
import { ButtonBase, IconBase, RadioGroup } from "web-components";
import "./modal-setting-automachine.css";

interface IProps {
    isOpenModal: boolean
    onCloseModal: (value: boolean) => void
    onConfirm?: (setting: any) => void;
    onCancel?: () => void
}

export const ModalAutoMachineSetting = observer(({ onConfirm, onCancel, onCloseModal, isOpenModal }: IProps) => {
    const [t, i18n, ready] = useTranslation("pos");
    const [defaultSetting, setDefaultSetting] = useState('1' as string)

    const settingOption = [
        {
            value: '1',
            label: t('auto_scan_every_second')
        },
        {
            value: '2',
            label: t('scan_when_clicking_pay')
        }
    ]

    const onConfirmSetting = () => {
        onCloseModal(false)
        onConfirm && onConfirm(defaultSetting)
    }

    return (
        <Modal
            closable={false}
            open={isOpenModal}
            footer={null}
            className='modal-setting-automachine'
        >
            <div className='w-full h-full flex flex-col'>
                <div className="w-full h-[52px] flex flex-row justify-between items-center px-4 border-b border-gray-100">
                    <span className="text-llg font-medium">{t("scan_settings")}</span>
                    <button
                        onClick={() => {
                            onCloseModal(false);
                        }}
                    >
                        <IconBase icon="close-outline" size={21} />
                    </button>
                </div>
                <div className="flex flex-col justify-center space-y-3 px-4 pt-4 pb-5 w-full ">
                    <div className="flex flex-row items-center gap-2">
                        <span className="text-lg font-medium">{t('scan_device')}</span>
                        <span className="">{"may bán tự động 1"}</span>
                    </div>
                    <RadioGroup
                        primary
                        size="xs"
                        data={settingOption}
                        vertical
                        onChange={(value) => setDefaultSetting(value)}
                        value={defaultSetting}
                    />
                </div>
                <div className="flex flex-row items-center h-[56px] justify-end  p-3 border-t-[1px]">
                    <ButtonBase
                        className="w-[141px] flex flex-none justify-center"
                        template='ActionBase'
                        size='small'
                        label={t('close_modal') || ''}
                        onClick={() => onCancel && onCancel()}
                    />
                    <ButtonBase
                        className="w-[141px] flex flex-none justify-center"
                        template='ActionBlue'
                        size='small'
                        label={t('confirm') || ''}
                        onClick={(e) => onConfirm && onConfirmSetting()}
                    />
                </div>
            </div>
        </Modal>

    );
})