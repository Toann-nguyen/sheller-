import { mdiBellOffOutline, mdiCheckboxMarkedOutline, mdiCheckCircle, mdiCloseCircleOutline } from '@mdi/js';
import { Icon } from '@mdi/react';
import { Dropdown } from 'antd';
import classNames from 'classnames';
import { checkPermission, getColorFromId, GroupCodeKey, PermissionShortKey } from 'core-common';
import { WarehouseAPI } from 'core-server';
import { useCoreStores } from 'core-store';
import { observer } from 'mobx-react';
import { memo, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation, useNavigate } from 'react-router-dom';
import { clearIndexedDB } from 'src/database/useDatabase';
import { PopupNotification } from 'src/modules/advance/containers/notification-setting/notify-popup/popup-notification';
import { ConversationHeader } from 'src/modules/chat/containers/conversation-header';
import { Colors } from 'web-assets';
import { useStores } from 'web-store';
import { CallingHeader } from '../call/calling-header';
import { IconBase } from '../common';
import { ImageView } from '../custom';
import { MultiCart } from './multi-cart-header';
import { ProfileHeader } from './profile-header';

export const AdminHeader = observer(() => {
    const [t] = useTranslation("common")
    const { sessionStore } = useCoreStores()
    const { uiStore } = useStores();
    const [isSelect, setSelect] = useState(false)
    const [isOpenProfile, setOpenProfile] = useState(false);
    const navigate = useNavigate()


    const dataStatus = [
        {
            id: 1,
            type: "online",
            icon: mdiCheckCircle,
            color: Colors.green[500],
            label: t("online")
        },
        {
            id: 2,
            type: "offline",
            icon: mdiCloseCircleOutline,
            color: Colors.gray[500],
            label: t("offline")
        },
        {
            id: 3,
            type: "do_not_disturb",
            icon: mdiBellOffOutline,
            color: Colors.red[500],
            label: t("do_not_disturb")
        }
    ]

    const location = useLocation()
    let arrays = location.pathname.substring(1, location.pathname.length).split("/")
    const onSelect = (item) => {
        sessionStore.warehouse_working = item;
        uiStore.showLoadingCustom(t('navigate_to_warehouse') + ": " + item.name)
        WarehouseAPI.getDetailWarehouses(sessionStore.warehouse_working.id).then((res) => {
            if (res.Status) {
                sessionStore.warehouse_working = res.Data.data;
                window.location.reload();
            }
        })
    }

    useEffect(() => {
        if (!sessionStore.session?.token) {
            clearIndexedDB();
        }
    }, [sessionStore.session?.token])

    const renderWarehouse = () => {
        return <div className='bg-white shadow border-b border-x max-h-[300px] w-[358px] overflow-y-auto mt-0 -ml-2'>
            {sessionStore.role_working?.warehouse?.filter(x => x.id !== sessionStore.warehouse_working.id).map((item, index) =>
                <button
                    onClick={() => {
                        onSelect(item)
                        setSelect(false)
                    }}
                    className='flex flex-row space-x-2 px-2 w-full hover:bg-gray-50 border-b py-3'>
                    <div className='w-[60px] h-[34px] flex-none bg-gray-50 rounded flex justify-center items-center'>
                        <IconBase size={'20px'} icon='storehouse-outline' color={Colors.gray[500]} />
                    </div>
                    <div className='flex flex-col items-start '>
                        <span className='line-clamp-1 text-left text-llg font-medium text-gray-900'>{item.name}</span>
                        <span className='text-lxs text-gray-500 text-left'>{item.address}</span>
                    </div>
                </button>
            )}
        </div>
    }

    let activeStatus = dataStatus.find(x => x.type === uiStore.status)

    return (
        <div className='w-full h-[56px] flex flex-none justify-between items-center pl-4 pr-3'>
            <>
                <img className='h-12 object-contain' src='/images/logo2.png' />
                <div className='flex'>
                    <CallingHeader />
                    <div className='border rounded flex flex-row space-x-2 items-center pr-3 h-[46px] pl-[1px]'>
                        {arrays.length > 0 && arrays[0] === 'warehouses' && sessionStore.warehouse_working &&
                            <Dropdown
                                open={isSelect}
                                destroyPopupOnHide
                                trigger={['click']}
                                dropdownRender={() => renderWarehouse()}
                                onOpenChange={(value) => setSelect(value)}
                                arrow
                            >
                                <button className={classNames('flex flex-row space-x-2 max-w-[303px] min-w-[150px] h-[42px] pl-1.5 items-center', { "shadow border rounded": isSelect })}>
                                    {sessionStore.warehouse_working.image_ids && sessionStore.warehouse_working.image_ids?.length > 0 ?
                                        <div className='h-[34px] aspect-[16/9] flex-none bg-white flex justify-center items-center'>
                                            <ImageView id={sessionStore.warehouse_working.image_ids[0]} className="h-[34px] aspect-[16/9]" />
                                        </div>
                                        :
                                        <div className='h-[34px] aspect-[16/9] flex-none bg-white flex justify-center items-center'>
                                            <IconBase size={'32px'} icon='storehouse-outline' color={Colors.gray[500]} />
                                        </div>
                                    }
                                    <div className='flex flex-col items-start '>
                                        <div className='flex flex-row'>
                                            <span className='text-llg font-medium line-clamp-1 text-gray-900'>{sessionStore.warehouse_working?.name}</span>
                                            <IconBase icon='arrowdown' size={20} className={Colors.gray[500]} />
                                        </div>
                                        <span className='text-lxs text-gray-500 line-clamp-1'>{sessionStore.warehouse_working?.address}, {sessionStore.warehouse_working?.ward?.name}, {sessionStore.warehouse_working?.district?.name}, {sessionStore.warehouse_working?.province?.name}</span>
                                    </div>
                                </button>
                            </Dropdown>
                        }
                        <div className='flex flex-row items-center pl-1.5'>
                            <button onClick={() => navigate("/task/my_tasks")}
                                className='w-8 h-8 flex-none flex justify-center items-center'>
                                <Icon path={mdiCheckboxMarkedOutline} size={"20px"} color={Colors.gray[900]} />
                            </button>
                            <div onClick={() => { navigate("/camera/tracking") }}
                                className='w-8 h-8 cursor-pointer flex justify-center items-center'>
                                <IconBase icon='cameraAI-outline' size={20} color={Colors.gray[900]} />
                            </div>
                            {checkPermission(GroupCodeKey.cart)?.find(x => x === PermissionShortKey.list) &&
                                <MultiCart />
                            }
                            {/* {checkPermission(GroupCodeKey.chat_socket)?.find(x => x === PermissionShortKey.add) && */}
                            <ConversationHeader />
                            {/* } */}
                            {
                                <PopupNotification />
                            }
                            {checkPermission(GroupCodeKey.order)?.find(x => x === PermissionShortKey.createV2) &&
                                <button className='w-8 h-8  flex justify-center items-center'
                                    onClick={() => navigate("/pos")}
                                >
                                    <IconBase size={20} icon='devices-outline' color={Colors.gray[900]} />
                                </button>
                            }
                            <Dropdown
                                trigger={["click"]}
                                open={isOpenProfile}
                                onOpenChange={(value) => setOpenProfile(value)}
                                dropdownRender={() => <ProfileHeader onClose={() => setOpenProfile(false)} />}
                                arrow
                            >
                                <div className='relative cursor-pointer'>
                                    {sessionStore.profile?.avatar_image_id ?
                                        <ImageView id={sessionStore.profile?.avatar_image_id}
                                            className='w-10 h-10 rounded-full border object-cover flex-none' />
                                        :
                                        <Avatar fullname={sessionStore.profile?.fullname} id={sessionStore.profile?.id} />
                                    }
                                    <div
                                        className="flex flex-row cursor-pointer absolute items-center bottom-0 right-0 border bg-white border-white rounded-full">
                                        <Icon path={activeStatus!.icon} size={"16px"} color={activeStatus!.color} />
                                    </div>
                                </div>
                            </Dropdown>
                        </div>
                    </div>
                </div>
            </>
        </div>
    );
})

const Avatar = memo(({ fullname, id }: { fullname?: string, id?: number }) => {
    return <div style={{ backgroundColor: getColorFromId(id!) }}
        className='w-10 h-10 rounded-full flex justify-center items-center flex-none'>
        <span className='text-[28px] text-white font-medium'>{fullname?.charAt(0).toLocaleUpperCase()}</span>
    </div>
}, (prev, next) => prev.fullname === next.fullname)