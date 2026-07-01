import { Modal } from "antd";
import classNames from "classnames";
import { observer } from "mobx-react";
import { useTranslation } from 'react-i18next';
import { Colors } from "web-assets";
import { ButtonBase, IconBase } from "web-components";
import "./modal-to-notify.css";

interface IProps {
    icon?: string
    iconColor?: "grenn" | "orange" | "red" | "blue"
    message: string
    isOpenModal: boolean
    onCloseModal: (value: boolean) => void
    onConfirm: (e: Event) => void;
    buttonConfirmText?: string
    buttonCancelText?: string
    onCancel: () => void
}

export const ModalNotiFyWarning = observer(({ buttonConfirmText,
    iconColor = 'orange',
    buttonCancelText, onConfirm, icon, onCancel, onCloseModal, message, isOpenModal }: IProps) => {
    const [t, i18n, ready] = useTranslation("common");

    const variantColor = {
        grenn: "text-green-400",
        orange: "text-orange-400",
        red: "text-red-400",
        blue: "text-blue-400"
    }

    const iconVariant = {
        grenn: Colors.green[400],
        orange: Colors.orange[400],
        red: Colors.red[400],
        blue: Colors.blue[400]
    }


    return (
        <Modal
            closable={false}
            open={isOpenModal}
            footer={null}
            className='ant-modal-notify-warning'
        >
            <div className='w-full h-full flex flex-col'>
                <div className="w-full h-[52px] flex flex-row justify-between items-center px-4 border-b border-gray-100">
                    <span className="text-llg font-medium">{t("notify")}</span>
                    <button
                        onClick={() => {
                            onCloseModal(false);
                        }}
                    >
                        <IconBase icon="close-outline" size={21} />
                    </button>
                </div>
                <div className="flex flex-col items-center justify-center space-y-3 px-4 pt-4 pb-5 w-full ">
                    <div className="flex flex-row space-x-1 items-center">
                        {icon && <IconBase icon={icon} size={21} color={iconVariant[iconColor]} />}
                        <span className={classNames("text-llg ",
                            variantColor[iconColor] || "text-orange-400"
                        )}
                        >
                            {t("note")}
                        </span>
                    </div>
                    <span className="text-md text-center">
                        {message}
                    </span>
                </div>
                <div className="flex flex-row items-center h-[56px] justify-center space-x-3 py-3 border-t-[1px]">
                    <ButtonBase
                        className="w-[141px] flex flex-none justify-center"
                        template='ActionOrangeOutline'
                        size='small'
                        label={buttonCancelText ? buttonCancelText : t('cancel') || ''}
                        onClick={() => onCancel && onCancel()}
                    />
                    <ButtonBase
                        className="w-[141px] flex flex-none justify-center"
                        template='ActionBlue'
                        size='small'
                        label={buttonConfirmText ? buttonConfirmText : t('confirm') || ''}
                        onClick={(e) => onConfirm && onConfirm(e)}
                    />
                </div>
            </div>
        </Modal>

    );
})