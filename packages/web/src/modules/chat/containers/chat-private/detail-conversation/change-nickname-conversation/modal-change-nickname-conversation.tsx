import { Modal } from 'antd';
import { getLastName, uuidToColor } from 'core-common';
import { forwardRef, memo, useImperativeHandle, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useActionParticipan, User, useVrmWsConnector } from 'react-vrm-ws-connector';
import { Colors } from 'web-assets';
import { ButtonIcon, IconBase } from 'web-components';
import './modal-change-nickname-conversation.css';
interface IProps {
}
export const ModalNicknameConversation = forwardRef(({ }: IProps, ref) => {
    const [t, i18n, ready] = useTranslation('chat');
    const [isOpen, setOpen] = useState(false);

    const { activeConversation, setActiveConversation } = useVrmWsConnector();

    const onRefresh = () => {
        setActiveConversation({ ...activeConversation, participants: activeConversation?.participants } as any);
    }

    const open = () => {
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
            className='modal-change-nickname-conversation'
            footer={null}
            closable={false}
        >
            <div className='flex flex-col relative w-[600px] max-h-[400px] rounded justify-between'>
                <div className='flex-none h-[52px] w-full'>
                    <div className='flex flex-row justify-between items-center h-[52px] w-full border-b-[1px] px-4 border-gray-100'>
                        <span className='text-llg text-black font-medium'>{t('rename_conversation')}</span>
                        <button onClick={() => setOpen(false)}>
                            <IconBase icon='close-outline' size={20} color={Colors.black} />
                        </button>
                    </div>
                </div>
                <div className='flex flex-col overflow-y-auto space-y-3 w-full h-full p-3' style={{ minHeight: 0 }}>
                    {activeConversation?.participants?.map((participant) => (
                        <ItemUserConversation user={participant} key={participant.userId} onRefresh={onRefresh} />
                    ))}

                </div>
            </div>
        </Modal>
    );
});


const ItemUserConversation = ({ user, onRefresh }: { user: User, onRefresh: () => void }) => {
    const [t, i18n, ready] = useTranslation('chat');
    const [isEdit, setIsEdit] = useState(false);
    const [name, setName] = useState('');
    const { updateParticipan } = useActionParticipan();

    const onEdit = () => {
        setName(user.nickName || '');
        setIsEdit(true)
    }

    const onUpdateParticipan = async () => {
        if (name) {
            let res = await updateParticipan(user.conversationId, { ...user, nickName: name });
            if (res) {
                user.nickName = name;
                onRefresh();
            }
        }
        setIsEdit(false);
    }

    const renderName = () => {
        if (user.nickName) {
            return <div className='flex flex-col'>
                <span className='text-llg font-medium text-black'>{user.nickName}</span>
                <span className='text-lmd text-gray-500'>{user.name}</span>
            </div>
        }
        return <div className='flex flex-col'>
            <span className='text-llg font-medium text-black'>{user.name}</span>
            <span className='text-lmd text-gray-500'>{t("set_nickname")}</span>
        </div>
    }
    return (
        <div key={user.userId} className='flex flex-row items-center p-2 space-x-2 justify-between'>
            <div className='flex flex-row items-center space-x-2 w-full'>
                <Avatar user={user} />
                {isEdit ?
                    <input placeholder={user.nickName || user.name}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        autoFocus
                        onBlur={onUpdateParticipan}
                        className='focus:outline-none w-full h-10 px-3 py-1  border-b border-gray-200'
                    />
                    :
                    renderName()
                }

            </div>
            {!isEdit &&
                <ButtonIcon icon='edit-outline' size='xs'
                    onClick={onEdit}
                />
            }
        </div>
    )
}


const Avatar = memo(({ user }: { user: User }) => {
    if (user.avatar) {
        return <img src={user.avatar}
            className="w-[36px] h-[36px] rounded-full border flex-none"
        />
    }
    return (
        <div
            style={{ backgroundColor: uuidToColor(user.userId) }}
            className="w-[36px] h-[36px] rounded-full border text-white flex-none justify-center items-center flex">
            <span className="font-medium text-[20px]">{getLastName(user.name)?.charAt(0).toLocaleUpperCase()}</span>
        </div>
    )


}, (prev, next) => false)