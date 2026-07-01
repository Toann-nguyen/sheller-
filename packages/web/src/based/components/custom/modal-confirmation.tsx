import { Modal } from "antd";
import { observer } from "mobx-react";
import { Colors } from "web-assets";
import { hideLoading, showLoading } from "web-common";
import { IconBase, Toast } from "../common";

interface IProps {
    setOpen: (value: boolean) => void;
    openModal: boolean;
    modalLabel: string;
    modalTitle: string;
    modalContent: string;
    modalCancel: string;
    modalSave: string;
    onClickSave?: () => void;
}

export const ModalConfirmationDelete = observer(({ setOpen, openModal, modalLabel, modalTitle, modalContent, modalCancel, modalSave, onClickSave }: IProps) => {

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
                modalLabel={modalLabel}
                modalTitle={modalTitle}
                modalContent={modalContent}
                modalCancel={modalCancel}
                modalSave={modalSave}
                onClickSave={onClickSave}
            />
        </Modal>
    )
});
const ContentModal = ({ onCloseModal, modalLabel, modalTitle, modalContent, modalCancel, modalSave, onClickSave }) => {


    const onComplete = async () => {
        try {

            showLoading()
            const rs = await onClickSave();
            if (rs.status) {
                Toast(rs.message, "success")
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
                <span className='text-llg text-black font-medium'>{modalLabel || "Thông báo"}</span>
                <div onClick={() => onCloseModal(false)}>
                    <IconBase icon='close-outline' className="cursor-pointer" size='18' color={Colors.black} />
                </div>
            </div>
            <div className='p-4  flex flex-col items-center gap-3'>
                <div className="flex gap-1 items-center">
                    <IconBase icon='warning' size='20' color={Colors.orange[400]} />
                    <span className='text-llg text-orange-400 font-medium'>{modalTitle || "Lưu ý"}:</span>
                </div>
                <span className='text-md pb-4'>{modalContent || "Bạn có chắc chắn muốn xóa thông tin này không?"}</span>
            </div>
            <div className='flex flex-row justify-center gap-[10px] items-center h-[56px] space-x-2 px-3  border-t-[1px] border-gray-100'>
                <button className='text-red-400 border border-red-400 text-lmd font-medium cursor-pointer py-2 px-3 w-[141px] h-8 flex items-center justify-center gap-2'
                    onClick={() => {
                        onCloseModal(false)
                        // clearData()
                    }}
                >
                    {modalCancel || "Hủy bỏ"}
                </button>

                <button className='text-white bg-blue-500 text-lmd font-medium cursor-pointer w-[141px] h-8 flex items-center justify-center gap-2'
                    onClick={() => {
                        onComplete()
                    }}
                >
                    {modalSave || "Xác nhận"}
                </button>
            </div>
        </div>
    )
}