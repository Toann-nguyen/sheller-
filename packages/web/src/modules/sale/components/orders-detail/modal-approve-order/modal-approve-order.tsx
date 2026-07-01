import { Modal } from "antd";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { hideLoading, showLoading } from "web-common";
import { IconBase, Toast } from "web-components";

interface IProps {
    setOpen: (value: boolean) => void;
    openModal: boolean;
    label: string;
    content: string;
    onClickSave?: () => void;
    onRefresh?: () => void;
}

export const ModalApproveOrder = observer(({ setOpen, openModal, label, content, onClickSave, onRefresh }: IProps) => {
    const [t] = useTranslation("order", { keyPrefix: "order_detail" })
    return (
        <Modal
            closable={false}
            open={openModal !== undefined}
            style={{ height: '100vh' }}
            zIndex={9999}
            footer={null}
            onCancel={() => {
                setOpen(false);
            }}
            className="custome-modal-confirmation"
        >
            <ContentModal
                onCloseModal={setOpen}
                label={label}
                content={content}
                onClickSave={onClickSave}
                onRefresh={onRefresh}
            />
        </Modal>
    )
});
const ContentModal = ({ onCloseModal, label, content, onClickSave, onRefresh }) => {
    const [t] = useTranslation("order", { keyPrefix: "order_detail" })

    const onComplete = async () => {
        try {
            showLoading()
            const rs = await onClickSave();
            if (rs.status) {
                Toast(rs.message, "success")
                onRefresh && onRefresh()
            } else {
                Toast(rs.message, "error")
            }
            onCloseModal(false);
            hideLoading()

        } catch (error) {
            console.log(error)
        }
    }
    return (
        <div className='flex flex-col w-full h-ful' onClick={e => e.stopPropagation()}>
            <div className='flex flex-row justify-between items-center h-[52px] w-full border-b px-4 border-gray-100'>
                <span className='text-llg text-black font-medium'>{label}</span>
                <div onClick={() => onCloseModal(false)}>
                    <IconBase icon='close-outline' className="cursor-pointer" size='18' color={Colors.black} />
                </div>
            </div>
            <div className='min-h-[112px] px-4 pt-[26px] pb-5 flex flex-col items-center gap-3 text-lmd text-gray-700'>
                <span className='text-md text-center'>{content}</span>
            </div>
            <div className='flex flex-row justify-center gap-[10px] items-center h-[56px] space-x-2 px-3  border-t-[1px] border-gray-100'>
                <button className='text-white bg-blue-500 text-lmd font-medium cursor-pointer w-[141px] h-8 flex items-center justify-center gap-2 rounded-sm hover:bg-blue-400'
                    onClick={() => {
                        onComplete()
                    }}
                >
                    {t('confirm')}
                </button>
                <button className='text-red-400 border border-red-400 text-lmd font-medium cursor-pointer py-2 px-3 w-[141px] h-8 flex items-center justify-center gap-2 rounded-sm hover:bg-red-300 hover:text-white'
                    onClick={() => {
                        onCloseModal(false)
                        // clearData()
                    }}
                >
                    {t('cancel')}
                </button>
            </div>
        </div>
    )
}
