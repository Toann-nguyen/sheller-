import { Modal } from "antd";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";

import { CreateAdvanceRefundMoneyModel } from "core-model";
import { InComeSheetAdvanceContent } from "./income-sheet-advance-content";
import { InComeSheetAdvanceContentRight } from "./income-sheet-advance-content-right";
import './modal-income-sheet-advance.css';

interface IProps {
    setOpen: (value: boolean) => void;
    openModal: boolean;
    data?: CreateAdvanceRefundMoneyModel
}
export const ModalInComeSheetAdvance = observer(({ setOpen, openModal, data }: IProps) => {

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
            className="custome-modal-income-sheet-advance"
        >
            <ContentModal
                onCloseModal={setOpen}
                data={data}
            />
        </Modal>
    )
});

interface IProps2 {
    data?: CreateAdvanceRefundMoneyModel;
}
const ContentModal = ({ onCloseModal, data }) => {
    const [t] = useTranslation('accountant', { keyPrefix: 'advance_refund_money' })
    console.log(data)
    return (
        <div className='flex flex-col w-full h-full' onClick={e => e.stopPropagation()}>
            <div className='flex flex-row justify-between items-center h-[52px] w-full border-b p-4 border-gray-100'>
                <span className='text-llg text-black font-medium'>{t("collect_money")}</span>
                <div onClick={() => onCloseModal(false)}>
                    <IconBase icon='close-outline' className="cursor-pointer" size='18' color={Colors.black} />
                </div>
            </div>
            <div className="w-full h-[calc(100%-52px)] flex ">
                <div className="w-[522px] flex-none pt-5 px-8 bg-gray-50 overflow-y-auto">
                    <InComeSheetAdvanceContent />
                </div>
                <InComeSheetAdvanceContentRight onCloseModal={onCloseModal}/>
            </div>

        </div>
    )
}