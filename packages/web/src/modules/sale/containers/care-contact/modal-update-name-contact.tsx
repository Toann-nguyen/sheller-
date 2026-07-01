import { Modal } from 'antd';
import { ContactModel } from 'core-model';
import { ContactsContextType } from 'core-modules';
import { observer } from 'mobx-react';
import { useContext, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ButtonBase, InputEditing, Toast } from 'web-components';

interface IProps {
    context: any;
    isOpen: boolean;
    onClose: () => void;
    contactUpdate?: ContactModel;
}
export const ModalUpdateNameContact = observer(({ onClose, contactUpdate, context, isOpen }: IProps) => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'modal_update_name_contact' });
    const [fullname, setFullName] = useState<string>();
    const { onUpdateContact } = useContext(context) as ContactsContextType;

    useEffect(() => {
        setFullName(contactUpdate?.fullname)
    }, [isOpen])
    const onSubmit = async () => {
        const res = await onUpdateContact(contactUpdate?.id, { fullname: fullname })
        if (res.status) {
            contactUpdate!.fullname = fullname;
            Toast(res.message, "success");
            onClose();
        }else {
            Toast(res.message, "error");
        }
    }
    return (
        <Modal closable={false} open={isOpen} footer={null}>
            <div className='w-full flex flex-col space-y-4'>
                <div className='text-center w-full'>
                    <span className='text-llg font-medium'>{t("title")}</span>
                </div>
                <div className='flex flex-row space-x-2'>
                    <span className='flex flex-none'>{t("fullname")}:</span>
                    <InputEditing placeholder={t("enter_name")!}
                        value={fullname}
                        onChange={(value) => setFullName(value)} />
                </div>
                <div className='flex flex-row space-x-2 justify-end'>
                    <ButtonBase template='ActionBase' size='small' label={t("cancel")!}
                        onClick={onClose}
                    />
                    <ButtonBase template='ActionBlue' size='small' label={t("update")!}
                        onClick={onSubmit}
                    />
                </div>
            </div>
        </Modal>
    );
});
