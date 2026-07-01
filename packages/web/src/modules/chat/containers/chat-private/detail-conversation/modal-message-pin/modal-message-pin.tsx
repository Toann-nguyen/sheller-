import { Modal } from 'antd';
import { useChatPrivateContext } from 'core-modules';
import { forwardRef, useImperativeHandle, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { PhotoProvider } from 'react-photo-view';
import { Colors } from 'web-assets';
import { IconBase } from 'web-components';
import { ItemMessagePin } from './item-message-pin';
import './modal-message-pin.css';
interface IProps {
}
export const ModalMessagePin = forwardRef(({ }: IProps, ref) => {
    const [t, i18n, ready] = useTranslation('chat', { keyPrefix: 'message_pin_modal' });
    const [isOpen, setOpen] = useState(false);
    const { data, fetchMessagePin } = useChatPrivateContext();

    const open = () => {
        fetchMessagePin();
        setOpen(true);
    }

    const close = () => {
        setOpen(false);
    }

    useImperativeHandle(ref, () => ({
        open,
        close,
    }));

    return (
        <Modal
            open={isOpen}
            className='modal-message-pin'
            footer={null}
            closable={false}
        >
            <div className='flex flex-col relative w-[900px] h-[600px] rounded justify-between'>
                <div className='flex-none h-[52px] w-full'>
                    <div className='flex flex-row justify-between items-center h-[52px] w-full border-b-[1px] px-4 border-gray-100'>
                        <span className='text-llg text-black font-medium'>{t('title')}</span>
                        <button onClick={() => setOpen(false)}>
                            <IconBase icon='close-outline' size={20} color={Colors.black} />
                        </button>
                    </div>
                </div>
                <div className='flex flex-col overflow-y-auto w-full h-full p-3' style={{ minHeight: 0 }}>
                    <PhotoProvider>
                        {data?.messagesPin?.map((item, index) => (
                            <ItemMessagePin item={item} key={index} refresh={fetchMessagePin} />
                        ))}
                    </PhotoProvider>
                    {data?.messagesPin && data?.messagesPin?.length === 0 && (
                        <div className='w-full h-full flex justify-center items-center'>
                            <span className='text-md text-gray-500'>{t('no_message_pin')}</span>
                        </div>
                    )}
                </div>
            </div>
        </Modal>
    );
});
