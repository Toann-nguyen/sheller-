import { Modal } from 'antd';
import classNames from 'classnames';
import { getLastName, uuidToColor } from 'core-common';
import { Emoji } from 'emoji-picker-react';
import { forwardRef, memo, useImperativeHandle, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Conversation, Message, User } from 'react-vrm-ws-connector';
import { Colors } from 'web-assets';
import { IconBase } from 'web-components';
import './list-reaction-message-modal.css';
interface IProps {
    item: Message;
    activeConversation?: Conversation;
}
export const ModalListReactionMessage = forwardRef(({ item, activeConversation }: IProps, ref) => {
    const [t, i18n, ready] = useTranslation('chat');
    const [isOpen, setOpen] = useState(false);
    const [activeView, setActiveView] = useState('all');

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

    const listReaction = item.reactions?.filter((value, index, self) =>
        index === self.findIndex((obj) => obj.symbol === value.symbol)
    );

    const renderItemEmoji = (reaction, i) => {
        let count = item.reactions?.filter(x => x.symbol === reaction.symbol).length;
        return <div key={i}
            onClick={() => setActiveView(reaction.symbol)}
            className={classNames("cursor-pointer flex-none h-10 items-center flex flex-row px-3 justify-between",
                { "bg-blue-100": activeView === reaction.symbol },
            )}>
            <Emoji unified={reaction.symbol} size={16} />
            <span className='text-lmd text-gray-700'>{count || 0}</span>
        </div>
    }

    const renderEmojiInUser = (reaction, i) => {

        return <div key={i}
            className={classNames("flex-none",)}>
            <Emoji unified={reaction.symbol} size={16} />
        </div>
    }

    const renderReactionInUser = (user) => {
        let reactions = item.reactions?.filter(x => x.createdBy === user?.userId);
        if (activeView !== 'all') {
            reactions = item.reactions?.filter(x => x.symbol === activeView && x.createdBy === user?.userId);
        }
        return <div className='flex flex-row space-x-1'>
            {reactions?.map((reaction, i) =>
                renderEmojiInUser(reaction, i)
            )}
            <span className='text-lmd text-gray-700'>{reactions?.length}</span>
        </div>
    }

    const renderItemUser = (userId, i) => {
        let user = activeConversation?.participants.find((x) => x.userId === userId);
        return <div key={i} className='px-3 h-12 items-center justify-between flex flex-row'>
            <div className='flex flex-row items-center space-x-2'>
                <Avatar user={user!} />
                <span className="text-lmd font-medium">{user?.nickName || user?.name}</span>
            </div>
            {renderReactionInUser(user)}
        </div>
    }

    const renderUser = () => {
        let usersReaction = item.reactions?.filter((value, index, self) =>
            index === self.findIndex((obj) => obj.createdBy === value.createdBy)
        );

        if (activeView !== 'all') {
            usersReaction = item.reactions?.filter(x => x.symbol === activeView);
        }

        return <div className="flex flex-col">
            {usersReaction?.map((user, i) =>
                renderItemUser(user.createdBy, i)
            )}
        </div>
    }

    return (
        <Modal
            open={isOpen}
            className='list-reaction-message-modal'
            footer={null}
            closable={false}
        >
            <div className='flex flex-col relative w-[600px] h-[400px] rounded justify-between'>
                <div className='flex-none h-[52px] w-full'>
                    <div className='flex flex-row justify-between items-center h-[52px] w-full border-b-[1px] px-4 border-gray-100'>
                        <span className='text-llg text-black font-medium'>{t('reaction_title')}</span>
                        <button onClick={() => setOpen(false)}>
                            <IconBase icon='close-outline' size={20} color={Colors.black} />
                        </button>
                    </div>
                </div>
                <div className='flex flex-row w-full h-full' style={{ minHeight: 0 }}>
                    <div className='w-1/5 h-full rounded-bl-lg bg-blue-50'>
                        <div
                            onClick={() => setActiveView("all")}
                            className={classNames("cursor-pointer flex-none h-10 items-center flex flex-row px-3 justify-between",
                                { "bg-blue-100": activeView === 'all' },
                            )}>
                            <span>{t("all")}</span>
                            <span className='text-lmd text-gray-700'>{item.reactions?.length || 0}</span>
                        </div>
                        {listReaction?.map((reaction, i) =>
                            renderItemEmoji(reaction, i)
                        )}
                    </div>
                    <div className='w-4/5 h-full'>
                        {renderUser()}
                    </div>
                </div>

            </div>
        </Modal>
    );
});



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