import { Modal } from "antd";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonBase, IconBase, InputEditing } from "web-components";
import './modal-add-unit-project.css';

interface IProps {
    isOpenModal?: boolean;
    setOpenModal: (value: boolean) => void;
}

export const ModalAddUnitProject = observer(({ isOpenModal, setOpenModal }: IProps) => {
    const [t] = useTranslation("real_estate", { keyPrefix: "detail" });

    return <Modal
        closable={false}
        open={isOpenModal}
        footer={null}
        onCancel={() => {
            setOpenModal(false);
        }}
        className='modal-add-unit-project'
    >
        <div className='w-full h-full flex flex-col justify-between text-lmd' onClick={(e) => e.stopPropagation()}>
            <div className='flex-none h-[52px] w-full'>
                <div className='flex flex-row justify-between items-center h-full w-full border-b-[1px] px-4 border-gray-100'>
                    <span className='text-llg text-black font-medium'>{t('add_unit')}</span>
                    <button onClick={() => setOpenModal(false)}
                    >
                        <IconBase icon='close-outline' size={20} color={Colors.black} />
                    </button>
                </div>
            </div>
            <div className="w-full h-[496px] flex flex-col text-lmd text-gray-700 overflow-y-auto p-3">
                <div className="flex items-center gap-2">
                    <span className="w-[80px] flex-none text-end">{t('unit_name')}:</span>
                    <InputEditing
                        placeholder={t("enter_unit_name")!}
                        className="placeholder:text-gray-500"
                    />
                </div>
                <div className="flex items-center gap-2 mt-2">
                    <span className="w-[80px] flex-none text-end">{t('description')}:</span>
                </div>
                <div className="flex items-center gap-2 mt-1">
                    <span className="w-[37px] flex-none text-end"></span>
                    <textarea
                        rows={3}
                        className="w-full h-[120px] outline-none border border-gray-100 px-3 py-2.5 placeholder:text-gray-500 overflow-y-auto"
                        placeholder={t('enter_description')!}
                    />
                </div>

            </div>

            <div className='flex-none h-[52px] w-full flex items-center justify-end space-x-2 px-4 border-t-[1px] border-gray-100'>
                <ButtonBase
                    label={t('cancel') || ''}
                    size='xs'
                    onClick={() => setOpenModal(false)}
                    className="rounded-sm"
                />
                <ButtonBase
                    template='ActionBlue'
                    size='xs'
                    label={t('add_new') || ''}
                    iconLeft="add-outline"
                    className="rounded-sm"
                />
            </div>
        </div>

    </Modal>
})


