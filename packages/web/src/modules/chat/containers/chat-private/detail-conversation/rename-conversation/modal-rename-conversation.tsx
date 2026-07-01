import { Modal } from 'antd';
import { forwardRef, useImperativeHandle, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useActionConversation, useVrmWsConnector } from 'react-vrm-ws-connector';
import { Colors } from 'web-assets';
import { ButtonBase, IconBase } from 'web-components';
import './modal-rename-conversation.css';
interface IProps {
}
export const ModalRenameConversation = forwardRef(({ }: IProps, ref) => {
    const [t, i18n, ready] = useTranslation('chat');
    const [isOpen, setOpen] = useState(false);
    const [name, setName] = useState('');
    const { activeConversation, setActiveConversation } = useVrmWsConnector();
    const { renameConversation } = useActionConversation();

    const open = () => {
        setName(activeConversation?.conversationName || '');
        setOpen(true);
    }

    const close = () => {
        setOpen(false);
    }

    const onSave = async () => {
        if (activeConversation) {
            let res = await renameConversation(activeConversation, name);
            if (res) {
                setActiveConversation({
                    ...activeConversation,
                    conversationName: name
                });
            }
        }
        close();
    }

    useImperativeHandle(ref, () => ({
        open,
        close,
    }));

    return (
        <Modal
            open={isOpen}
            className='modal-rename-conversation'
            footer={null}
            closable={false}
        >
            <div className='flex flex-col relative w-[600px] rounded justify-between'>
                <div className='flex-none h-[52px] w-full'>
                    <div className='flex flex-row justify-between items-center h-[52px] w-full border-b-[1px] px-4 border-gray-100'>
                        <span className='text-llg text-black font-medium'>{t('rename_conversation')}</span>
                        <button onClick={() => setOpen(false)}>
                            <IconBase icon='close-outline' size={20} color={Colors.black} />
                        </button>
                    </div>
                </div>
                <div className='flex flex-col overflow-y-auto w-full h-full p-3' style={{ minHeight: 0 }}>
                    <input placeholder={t('enter_name_conversation')!}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        autoFocus
                        className='focus:outline-none w-full h-10 px-3 py-1  border border-gray-200 rounded'
                    />
                </div>
                <div className='flex flex-row items-center justify-end px-3 py-1 border-t space-x-2'>
                    <ButtonBase
                        size='xs'
                        label={t('cancel')!}
                        onClick={close}
                    />
                    <ButtonBase
                        disabled={!name}
                        size='xs'
                        template='ActionBlue'
                        label={t('save')!}
                        onClick={onSave}
                    />
                </div>
            </div>
        </Modal>
    );
});
