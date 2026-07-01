import { Modal } from "antd";
import { observer } from "mobx-react";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import './modal-confirmation-product-detail.css';

interface IProps {
    setOpen: (value: boolean) => void;
    open: boolean;
    modalLabel: string;
    modalTitle: string;
    modalContent: string;
    btnCancel?: string;
    btnSubmit: string;
    handleSubmit?: () => void;
}

export const ModalConfirmationProductDetail = observer(({ setOpen, open, modalLabel, modalTitle, modalContent, btnCancel, btnSubmit, handleSubmit }: IProps) => {

    return (
        <Modal
            closable={false}
            open={open !== undefined}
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
                btnCancel={btnCancel}
                btnSubmit={btnSubmit}
                onSubmit={handleSubmit}
            />
        </Modal>
    )
});
const ContentModal = ({ onCloseModal, modalLabel, modalTitle, modalContent, btnCancel, btnSubmit, onSubmit }) => {

    return (
        <div className='flex flex-col w-full h-ful'>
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
                <span className='text-md pb-4 text-center'>{modalContent || "Bạn có chắc chắn muốn xóa thông tin này không?"}</span>
            </div>
            <div className={`flex flex-row  gap-[10px] items-center h-[56px] space-x-2 px-3  border-t-[1px] border-gray-100 ${btnCancel ? 'justify-center' : 'justify-end'}`}>
                {btnCancel && <button className='text-red-400 border border-red-400 text-lmd font-medium cursor-pointer py-2 px-3 w-[141px] h-8 flex items-center justify-center gap-2'
                    onClick={() => {
                        onCloseModal(false)
                        // clearData()
                    }}
                >
                    {btnCancel}
                </button>}

                <button className='text-white bg-blue-500 text-lmd font-medium cursor-pointer w-[141px] h-8 flex items-center justify-center gap-2'
                    onClick={() => {
                        onSubmit()
                        // onComplete();
                    }}
                >
                    {btnSubmit || "Xác nhận"}
                </button>
            </div>
        </div>
    )
}