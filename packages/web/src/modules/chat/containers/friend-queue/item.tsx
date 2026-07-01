import { LoadingOutlined } from '@ant-design/icons';
import { Dropdown, MenuProps, Spin } from 'antd';
import { FRIEND_QUEUE_STATE, FriendQueueModel, UserAccountInquueType } from 'core-model';
import { FriendQueueContextType } from 'core-modules';
import moment from 'moment';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { IconBase } from 'web-components';
interface IProps {
    item: FriendQueueModel;
    context?: any;
}
export const ItemFriendQueue = ({ item, context }: IProps) => {
    const { } = useContext(
        context
    ) as FriendQueueContextType;
    const [t, i18n, ready] = useTranslation('friend-queue');


    const menus: MenuProps['items'] = [
        {
            key: 1,
            label: t('resend_the_friend_request'),
            onClick: () => { },
        },
        {
            key: 2,
            label: t('cancle_friend_request'),
            onClick: () => { },
        },
        {
            key: 3,
            label: t('check_friend_status'),
            onClick: () => { },
        },
        {
            key: 4,
            label: t('cancle_friend'),
            onClick: () => { },
        }


    ];
    const onSelectType = (key, item) => {
        if (key == 1) {
        }
    };

    const onActiveNotify = (e) => {
        e.stopPropagation();
        // Toast(`${t("notification1")} ${item.name} ${t("notification2")} ${"trong hàng chờ"}`, 'info')
    }

    return (
        <div className=" group2 hover:drop-shadow-md p-3 flex w-full bg-white flex-row  flex-none items-center  text-lmd text-gray-700">
            <div className="w-[10%] flex flex-none">00{item.id}</div>
            <div className="w-[15%] px-3 flex flex-none"> {moment(item.created_at).isValid() && moment(item.created_at).format("HH:mm DD/MM/YYYY")}</div>
            <div className="w-[25%] px-3 flex flex-none"> {item.snsUser.sns_name} </div>
            <div className="w-[25%] px-3 flex flex-row space-x-2 items-center">
                {
                    item.type == UserAccountInquueType.zalo && <IconBase icon="zalo-outline" color={Colors.blue[500]} size={20} />
                }
                {
                    item.type == UserAccountInquueType.facebook && <IconBase icon="facebook-outline" color={Colors.blue[500]} size={20} />
                }
                <span>{item.snsAccount.account_name}</span>
            </div>

            <div className="w-[20%] px-3 flex flex-row  flex-none">
                {item.state == FRIEND_QUEUE_STATE.INPROGESS && <div className='flex flex-col space-y-1 justify-center items-center'>
                    <div className='flex flex-row items-center space-x-2 bg-orange-50 rounded-lg py-1 px-2.5'>
                        <Spin indicator={<LoadingOutlined className='text-lmd text-orange-400' spin />} />
                        <span className='text-orange-400 text-lmd'>{t("in_queue")}</span>
                    </div>
                </div>
                }
                {item.state == FRIEND_QUEUE_STATE.SUCCESS && <div className='flex flex-col space-y-1 justify-center items-center'>
                    <div className='flex flex-row space-y-1 justify-center items-center space-x-2 bg-blue-50 rounded-lg py-1 px-2.5'>
                        <span className='text-green-600 text-lmd'>{t("send")}</span>
                    </div>
                </div>
                }
                {item.state == FRIEND_QUEUE_STATE.NEW && <div className='flex flex-col  space-y-1 justify-center items-center'>
                    <div className='flex flex-row space-y-1 justify-center items-center space-x-2 bg-blue-50 rounded-lg py-1 px-2.5'>
                        <span className='text-blue-600 text-lmd'>{t("send")}</span>
                    </div>
                </div>
                }
                {item.state == FRIEND_QUEUE_STATE.IS_REJECT && <div className='flex flex-col  space-y-1 justify-center items-center'>
                    <div className='flex flex-row space-y-1 justify-center items-center space-x-2 bg-blue-50 rounded-lg py-1 px-2.5'>
                        <span className='text-orange-600 text-lmd'>{t("reject")}</span>
                    </div>
                </div>
                }
                {
                    (
                        item.state == FRIEND_QUEUE_STATE.ERROR ||
                        item.state == FRIEND_QUEUE_STATE.IS_NO_ACCEPT_AND_NAVIGATION ||
                        item.state == FRIEND_QUEUE_STATE.TARGET_INVALID

                    ) && <div className='flex space-y-1 justify-center items-center' >
                        <div className='flex flex-row space-y-1 justify-center items-center space-x-2 bg-red-50 rounded-lg py-1 px-2.5'>
                            <span className='text-red-400 text-lmd'>{t("warning")}</span>
                        </div>
                    </div >
                }
                {
                    item.state == FRIEND_QUEUE_STATE.CANCEL && < div className='flex space-y-1 justify-center items-center' >
                        <div className='flex flex-row items-center space-x-2 bg-gray-50 rounded-lg py-1 px-2.5'>
                            <span className='text-gray-600 text-lmd'>{t("cancel")}</span>
                        </div>
                    </div >
                }
            </div>
            <div className=' w-[5%] self-end text-end  '>
                <Dropdown
                    trigger={["click"]}
                    menu={{
                        items: menus,
                        selectable: true,
                        onClick: ({ key, domEvent }) => {
                            window.alert("Tính năng đang phát triển")
                            // onSelectType(key, item)
                            // domEvent.stopPropagation();
                        }
                    }}
                >
                    <button className=' p-1.5 rounded-full hover:bg-gray-50 group2-hover:visible group2-focus-within:visible invisible'
                        onClick={(e) => onActiveNotify(e)}                  >
                        <IconBase icon='more-2' color={Colors.gray[500]} size={16} />
                    </button>
                </Dropdown>
            </div>
        </div>
    );
};
