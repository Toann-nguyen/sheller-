import { mdiBellOffOutline, mdiCheckCircle, mdiCloseCircleOutline } from "@mdi/js";
import { Icon } from "@mdi/react";
import { Dropdown, Modal } from "antd";
import classNames from "classnames";
import { getColorFromId } from "core-common";
import { PosAPI, WarehouseAPI } from "core-server";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import moment from "moment";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { clearIndexedDB } from "src/database/useDatabase";
import { Colors } from "web-assets";
import { useStores } from "web-store";
import { ButtonBase, IconBase } from "../common";
import { ImageView } from "../custom";
interface IProps {
    onClose: () => void;
}
export const ProfileHeader = observer(({ onClose }: IProps) => {
    const [t, i18n, ready] = useTranslation('profile')
    const { sessionStore } = useCoreStores()
    const { uiStore } = useStores()
    const [isOpen, setOpen] = useState(false)
    const [isOpenPOS, setOpenPOS] = useState(false)
    const [isShowStatus, setShowStatus] = useState(false)
    const navigate = useNavigate();
    const dataMenu = [
        {
            id: 1,
            icon: 'report-outline',
            label: t("report")
        },
        {
            id: 2,
            icon: 'settings-outline',
            label: t("setting")
        },
        {
            id: 3,
            icon: 'request-outline',
            label: t("help")
        },
        {
            id: 4,
            icon: 'history-outline',
            label: t("history_export")
        },
        {
            id: 5,
            icon: 'logout-outline',
            label: t("logout"),
            action: () => onLogout()
        }
    ]

    const onLogout = async () => {
        sessionStore.logout();
        clearIndexedDB()
        navigate('/login', { replace: true });
    }

    const isRevelStoreWorking = () => {
        let isRevel = false;
        if (sessionStore.role_working?.pos && sessionStore.role_working?.pos?.length > 0) {
            isRevel = true;
        }
        return isRevel;
    }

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

    const renderStatus = () => {
        return <div className="bg-white border shadow-lg rounded">
            {dataStatus.map((item, index) =>
                <div key={index}
                    onClick={() => {
                        uiStore.status = item.type as any
                        setShowStatus(false)
                    }}
                    className="cursor-pointer flex flex-row items-center space-x-2 px-3 py-1.5 hover:bg-gray-50">
                    <Icon path={item.icon} size={"16px"} color={item.color} />
                    <span>{item.label}</span>
                </div>
            )}
        </div>
    }

    let activeStatus = dataStatus.find(x => x.type === uiStore.status)

    return <div className="flex flex-col w-[360px] border-b border-x shadow bg-white rounded -mr-2">
        <div className="p-3 flex flex-row items-end justify-between border-b border-[#ECEDEF]">
            <div className="flex flex-row space-x-2">
                <div className="relative">
                    {sessionStore.profile?.avatar_image_id ?
                        <ImageView id={sessionStore.profile?.avatar_image_id}
                            className='w-[64px] h-[64px] rounded-full border object-cover' />
                        :
                        <div className='w-[64px] h-[64px] rounded-full flex justify-center items-center border'
                            style={{ backgroundColor: getColorFromId(sessionStore.profile?.id!) }}
                        >
                            <span className='text-[42px] text-white font-medium'>{sessionStore.profile?.fullname?.charAt(0).toLocaleUpperCase()}</span>
                        </div>
                    }
                    <Dropdown
                        trigger={['click']}
                        open={isShowStatus}
                        dropdownRender={() =>
                            renderStatus()
                        }
                        onOpenChange={(value) => setShowStatus(value)}
                    >
                        <div onClick={() => setShowStatus(!isShowStatus)}
                            className="flex flex-row cursor-pointer absolute items-center bottom-0 right-0 border bg-white border-white rounded-full">
                            <Icon path={activeStatus!.icon} size={"20px"} color={activeStatus!.color} />
                        </div>
                    </Dropdown>
                </div>
                <div className="flex flex-col">
                    <span onClick={() => {
                        navigate("/profile")
                        onClose()
                    }}
                        className="text-lxl cursor-pointer mb-1 font-medium text-blue-600">{sessionStore.profile?.fullname}</span>
                    <span className="text-gray-500 text-lmd">{sessionStore.profile?.phone_number}</span>
                    {sessionStore.profile?.roles &&
                        <span className="text-gray-500 text-lmd">{sessionStore.profile?.roles[0].name}</span>
                    }
                </div>
            </div>
            <button onClick={() => {
                navigate("/profile")
                onClose()
            }}>
                <span className="underline text-lxs italic text-blue-400">{t("update")}</span>
            </button>
        </div>
        {sessionStore.warehouse_working &&
            <div className="px-3 py-2 border-b border-[#ECEDEF]">
                <span className="text-xs text-gray-500">{t("in_warehouse")}</span>
                <div className="flex flex-row items-center justify-between space-x-4">
                    <div className="flex flex-row space-x-2">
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
                            <span className='line-clamp-1 text-llg font-medium text-gray-900'>{sessionStore.warehouse_working?.name}</span>
                            <span className='text-lxs text-gray-500 line-clamp-1'>{sessionStore.warehouse_working?.address}, {sessionStore.warehouse_working?.ward?.name}, {sessionStore.warehouse_working?.district?.name}, {sessionStore.warehouse_working?.province?.name}</span>
                        </div>
                    </div>
                    <button
                        onClick={() => {
                            setOpen(true)
                            onClose()
                        }}
                        className="flex flex-col flex-none justify-center items-center">
                        <IconBase icon="reload1-outline" size={26} color={Colors.blue[400]} />
                        <span className="text-blue-400 text-xs">{t("change")}</span>
                    </button>
                </div>
            </div>
        }
        {isRevelStoreWorking() &&
            <>
                {sessionStore.posAddress ?
                    <div className="px-3 py-2 border-b border-[#ECEDEF]">
                        <span className="text-xs text-gray-500">{t("in_store")}</span>
                        <div className="flex flex-row items-center justify-between space-x-4">
                            <div className="flex flex-row space-x-2">
                                {sessionStore.posAddress.image_ids && sessionStore.posAddress.image_ids?.length > 0 ?
                                    <div className='h-[34px] aspect-[16/9] flex-none bg-white flex justify-center items-center'>
                                        <ImageView id={sessionStore.posAddress.image_ids[0]} className="h-[34px] aspect-[16/9]" />
                                    </div>
                                    :
                                    <div className='h-[34px] aspect-[16/9] flex-none bg-white flex justify-center items-center'>
                                        <IconBase size={'32px'} icon='storehouse-outline' color={Colors.gray[500]} />
                                    </div>
                                }
                                <div className='flex flex-col items-start '>
                                    <span className='line-clamp-1 text-llg font-medium text-gray-900'>{sessionStore.posAddress?.name}</span>
                                    <span className='text-lxs text-gray-500 line-clamp-1'>{sessionStore.posAddress?.address}, {sessionStore.posAddress?.ward}, {sessionStore.posAddress?.district}, {sessionStore.posAddress?.province}</span>
                                </div>
                            </div>
                            <button
                                onClick={() => {
                                    setOpenPOS(true)
                                    onClose()
                                }}
                                className="flex flex-col flex-none justify-center items-center">
                                <IconBase icon="reload1-outline" size={26} color={Colors.blue[400]} />
                                <span className="text-blue-400 text-xs">{t("change")}</span>
                            </button>
                        </div>
                    </div>
                    :
                    <div className="px-3 py-2 border-b border-[#ECEDEF]">
                        <span className="text-xs text-gray-500">{t("in_store")}</span>
                        <div className="flex flex-row items-center justify-center space-x-4 h-[34px] border border-dashed">
                            <button
                                onClick={() => {
                                    setOpenPOS(true)
                                    onClose()
                                }}
                                className="text-blue-400">
                                {t("select_pos")}
                            </button>
                        </div>
                    </div>
                }
            </>
        }
        <div>
            {dataMenu.map((item, index) =>
                <button key={index}
                    onClick={item.action}
                    className="flex flex-row hover:bg-gray-50 items-center justify-between space-x-2 px-3 h-9 border-b border-[#ECEDEF] w-full">
                    <div className="flex flex-row items-center space-x-2">
                        <IconBase icon={item.icon} size={16} color={Colors.gray[700]} />
                        <span className="text-gray-700">{item.label}</span>
                    </div>
                    <IconBase icon="arrowright" size={16} color={Colors.gray[500]} />
                </button>
            )}
        </div>
        <div className="h-[50px] flex items-end justify-center text-xs space-x-5 pb-4 text-gray-500">
            <button onClick={() => { }}
                className="hover:underline"
            >
                <span>{t("privacy")}</span>
            </button>
            <button onClick={() => { }}
                className="hover:underline"
            >
                <span>{t("policy")}</span>
            </button>
            <button>
                <span>{"INFINITLAB © " + moment().year()}</span>
            </button>
        </div>
        <Modal className="selecrt-role-warehouse-working" open={isOpen} footer title={null} closable={false}>
            <div className="w-full h-full flex flex-col">
                <SelectWarehouseWorking onClose={() => setOpen(false)} />
            </div>
        </Modal>
        <Modal className="selecrt-role-warehouse-working" open={isOpenPOS} footer title={null} closable={false}>
            <div className="w-full h-full flex flex-col">
                <SelectStoreWorking onClose={() => setOpenPOS(false)} />
            </div>
        </Modal>
    </div>
})


interface IModalProps {
    onClose: () => void
}
const SelectWarehouseWorking = observer(({ onClose }: IModalProps) => {
    const [t, i18n, ready] = useTranslation('common', { keyPrefix: "modal_select_warehouse_working" });
    const [t2] = useTranslation('common');
    const { sessionStore } = useCoreStores();
    const { uiStore } = useStores();
    const onDone = (item) => {
        onClose();
        sessionStore.warehouse_working = item
        uiStore.showLoadingCustom(t2('navigate_to_warehouse') + ": " + item.name)
        WarehouseAPI.getDetailWarehouses(sessionStore.warehouse_working.id).then((res) => {
            if (res.Status) {
                sessionStore.warehouse_working = res.Data.data;
                window.location.reload();
            }
        })
    }

    return <div>
        <div className="p-3 w-full h-full flex flex-row justify-between">
            <span className="font-medium text-lg">{t("title")}</span>
            <button onClick={onClose}>
                <IconBase icon="close-outline" size={16} />
            </button>
        </div>
        <div className="border-t h-[200px] overflow-y-auto">
            {sessionStore.role_working?.warehouse?.map((item, index) =>
                <div key={index}
                    className={classNames("border-b rounded-lg px-3 py-2 w-full flex flex-row items-center justify-between group2 hover:bg-gray-50")}>
                    <div className="flex flex-row items-center space-x-2">
                        {item.image_ids && item.image_ids?.length > 0 ?
                            <div className='h-[34px] aspect-[16/9] flex-none bg-white flex justify-center items-center'>
                                <ImageView id={item.image_ids[0]} className="h-[34px] aspect-[16/9]" />
                            </div>
                            :
                            <div className='h-[34px] aspect-[16/9] flex-none bg-white flex justify-center items-center'>
                                <IconBase size={'32px'} icon='storehouse-outline' color={Colors.gray[500]} />
                            </div>
                        }
                        <div className="flex flex-col">
                            <span className="font-medium">{item.name}</span>
                            <span className='text-lxs text-gray-500 text-start'>{item.address}</span>
                        </div>
                    </div>
                    <div className="group2-hover:visible invisible flex-none">
                        <ButtonBase label={t("go_to")!} template="ActionBlue" size="xxs"
                            onClick={() => onDone(item)}
                        />
                    </div>
                </div>
            )}
        </div>
    </div>
})

const SelectStoreWorking = observer(({ onClose }: IModalProps) => {
    const [t, i18n, ready] = useTranslation('common', { keyPrefix: "modal_select_pos_working" });
    const { sessionStore } = useCoreStores();
    const onDone = (item) => {
        sessionStore.posAddress = item
        PosAPI.detailAddress(sessionStore.posAddress?.id).then((res) => {
            if (res.Status) {
                sessionStore.posAddress = res.Data.data;
            }
        })
    }

    return <div>
        <div className="p-3 w-full h-full flex flex-row justify-between">
            <span className="font-medium text-lg">{t("title")}</span>
            <button onClick={onClose}>
                <IconBase icon="close-outline" size={16} />
            </button>
        </div>
        <div className="border-t h-[200px] overflow-y-auto">
            {sessionStore.role_working?.pos?.map((item, index) =>
                <div key={index}
                    className={classNames("border-b rounded-lg px-3 py-2 w-full flex items-center justify-between group2 hover:bg-gray-50")}>
                    <div className="flex flex-row items-center space-x-2">
                        {item.image_ids && item.image_ids?.length > 0 ?
                            <div className='h-[34px] aspect-[16/9] flex-none bg-white flex justify-center items-center'>
                                <ImageView id={item.image_ids[0]} className="h-[34px] aspect-[16/9]" />
                            </div>
                            :
                            <div className='h-[34px] aspect-[16/9] flex-none bg-white flex justify-center items-center'>
                                <IconBase size={'32px'} icon='storehouse-outline' color={Colors.gray[500]} />
                            </div>
                        }
                        <div className="flex flex-col">
                            <span className="font-medium">{item.name}</span>
                            <span className='text-lxs text-gray-500 text-start'>{item.address}</span>
                        </div>
                    </div>
                    <div className="group2-hover:visible invisible flex-none">
                        <ButtonBase label={t("go_to")!} template="ActionBlue" size="xxs"
                            onClick={() => onDone(item)}
                        />
                    </div>
                </div>
            )}
            {sessionStore.role_working?.pos?.length === 0 &&
                <div className="w-full h-full justify-center items-center flex">
                    <span className="text-center text-gray-500">{t("no_data")}</span>
                </div>
            }
        </div>
    </div>
})