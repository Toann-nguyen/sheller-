import { formatDateString, getColorFromId } from "core-common";
import { ICare } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { IconBase } from "web-components";

interface IProps {
    item?: ICare;
}

export const ItemOfflineHistoryContact = observer(({ item }: IProps) => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'history_contact' });
    const [isModalVisible, setIsModalVisible] = useState(false);

    const handleOpen = () => {
        setIsModalVisible(true);
    };

    const handleClose = () => {
        setIsModalVisible(false);
    };
    return (
        <>
            <div className="w-full">
                <div className="flex flex-row gap-3 text-gray-700">
                    <div className="flex flex-col items-center">
                        {<div className="w-6 h-6 flex-none rounded-full bg-green-500 text-white flex items-center justify-center">
                            <IconBase icon="meet" size={16} color="currentColor" />
                        </div>}
                        {/* <IconBase icon="call" size={16} color="currentColor" /> */}
                        <div className="h-full border-r border-gray-200"></div>
                    </div>
                    <div className="w-full pb-4">
                        <div className="w-full flex flex-col gap-2 p-3 border border-gray-100 rounded-[4px]">
                            <div className="flex items-start gap-2 justify-between">
                                <div className="flex gap-2">
                                    <div style={{ backgroundColor: getColorFromId(item?.created_by_id!) }}
                                        className='w-10 h-10 text-white flex-none flex flex-row justify-center items-center rounded-full'>
                                        <span className='text-[24px] font-medium leading-[36px]'>{item?.created_by_name?.charAt(0).toLocaleUpperCase()}</span>
                                    </div>
                                    <div className="flex flex-col gap-0.5">
                                        <div className="text-llg text-gray-900">
                                            <span className="font-medium">{item?.created_by_name}</span>
                                            {" "}
                                            <span className="font-normal">{t('met_in_person_at')}</span>
                                            {" "}
                                            <span className="font-medium">{`${item?.care_data?.care_offline_data?.address?.address}, ${item?.care_data?.care_offline_data?.address?.ward}, ${item?.care_data?.care_offline_data?.address?.district}, ${item?.care_data?.care_offline_data?.address?.province}`}</span>
                                        </div>
                                        <div className="flex items-center gap-3 text-lxs text-gray-500">
                                            <div className="flex items-center gap-1">
                                                <IconBase icon="clock-outline" size={16} color="currentColor" />
                                                <div>{formatDateString(item?.created_at)}</div>
                                            </div>
                                            <div className="flex items-center gap-1">
                                                <IconBase icon="vali-outline" size={13} color="currentColor" />
                                                <div>{t('sales_staff')}</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="w-auto flex-none">

                                </div>
                            </div>
                            <div className="flex flex-col gap-1 text-md">
                                <div className="">
                                    <span className="font-medium">{t('purpose')}: </span>
                                    {" "}
                                    <span>{item?.purpose}</span>
                                </div>
                                <div className="line-clamp-2">
                                    <span className="font-medium">{t('content')}: </span>
                                    {" "}
                                    <span>{item?.care_data?.content_in_call}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                    <span className="font-medium">{t('next_action')}: </span>
                                    {item?.care_data?.care_todo &&
                                        < div className="flex items-center gap-1">
                                            <IconBase icon="task-outline" size={16} color="currentColor" />
                                            <span>{item?.care_data?.care_todo?.title} {" "} {t('at_the_time')?.toLowerCase()} {moment(item?.care_data?.care_todo?.action_at).format("HH:mm DD/MM/YYYY")}</span>
                                            {/* <button className="text-blue-400 outline-none">{t('view_task')}</button> */}
                                        </div>

                                    }
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div >
            {/* <div className="w-full px-3 py-2 border-b border-gray-100">
                <div className="flex flex-row space-x-2">
                    <div className="w-36 flex flex-col items-center justify-center text-center">
                        <div className="mb-1 justify-center items-center flex border rounded-full w-8 h-8 flex-none">
                            <span className="font-medium">{item?.created_by_name?.charAt(0)}</span>
                        </div>
                        <span className="font-medium">{item?.created_by_name}</span>
                    </div>
                    <div className="w-full">
                        <div className="w-full">
                            <span className="font-normal text-gray-500"> {t('offline')}: </span>
                            <span className="font-medium">{item?.purpose} </span>
                            <span className="font-normal text-gray-500">{t('at_time')} </span>
                            <span className="font-medium">{item?.care_data?.care_offline_data.time} {moment(item?.care_data?.care_offline_data.date).format("DD/MM/YYYY")}</span>
                        </div>
                        <div className="flex flex-col">
                            <span>{t('address')}: {item?.care_data?.care_offline_data?.address?.address}, {item?.care_data?.care_offline_data?.address?.ward}, {item?.care_data?.care_offline_data?.address?.district}, {item?.care_data?.care_offline_data?.address?.province} ({t2(dataTypeAddressCareOffline.find(x => x.value === item?.care_data?.care_offline_data.address_type)?.label!)})</span>
                        </div>
                        {item?.status === 0 &&
                            <span className="font-medium">{t("not_care")}</span>
                        }
                        {item?.care_data?.care_todo && item.care_data?.care_todo.length > 0 &&
                            <div className="w-full">
                                <span className="font-medium">{t('next_action')}: </span>
                                {item.care_data.call_again_type === 9 ?
                                    <span className="font-normal">{t('do_nothing')}</span>
                                    :
                                    <>
                                        {(item.care_data.call_status === 'OTHER_CALL_END' || item.care_data.call_status === 'OTHER_CALL_ERROR') ?
                                            <span className="font-normal">{t('discussion_again_at')} {item.care_data?.care_todo[0].action_at}</span>
                                            :
                                            <span className="font-normal">{t('call_again_at')} {item.care_data?.care_todo[0].action_at}</span>
                                        }
                                    </>
                                }
                            </div>
                        }
                        {item?.care_data?.content_in_call &&
                            <div className="w-full">
                                <span className="font-medium">{t('note_discussion')}: </span>
                                <span className="font-normal">{item.care_data?.content_in_call}</span>
                            </div>
                        }
                        <div className="flex flex-row overflow-y-auto py-3 gap-x-2">
                            {item?.care_data?.care_offline_data?.media.filter((x) => x.type === "image").map((item) =>
                                <div key={item.id} className="relative">
                                    <ImageView id={item.id} className="w-[100px] h-[100px] border" />
                                </div>
                            )}
                        </div>
                        <div className="flex flex-col space-y-1">
                            {item?.care_data?.care_offline_data?.media.filter((x) => x.type === "record").map((item) =>
                                <div key={item.id} className="flex flex-row space-x-2">
                                    <AudioView id={item.id} />
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div> */}
            {/* <div
                className="flex flex-row overflow-y-auto py-3 gap-x-2"
                onClick={handleOpen}>
                {item?.care_data?.care_offline_data?.media.filter((x) => x.type === "image").map((item) =>
                    <div key={item.id} className="relative">
                        <ImageView id={item.id} className="w-[100px] h-[100px] border" />
                    </div>
                )}
            </div>
            <div className="flex flex-col space-y-1">
                {item?.care_data?.care_offline_data?.media.filter((x) => x.type === "record").map((item) =>
                    <div key={item.id} className="flex flex-row space-x-2">
                        <AudioView id={item.id} />
                    </div>
                )}
            </div>
            <Modal visible={isModalVisible} footer={null} onCancel={handleClose}>
                <Image src={item?.care_data?.care_offline_data?.media[1]} alt="Sample" />
            </Modal> */}
        </>
    );
})
