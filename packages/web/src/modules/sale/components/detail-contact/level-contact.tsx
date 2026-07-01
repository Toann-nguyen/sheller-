import { Modal, Spin, Tooltip } from "antd";
import { LeadLevelStatus } from "core-model";
import { useContactDetailContext } from "core-modules";
import { useCoreStores } from "core-store";
import { startTransition, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { hideLoading, isObject, showLoading } from "web-common";
import { IconBase, Toast } from "web-components";
import { DropdownSelectTrackerAction } from "./dropdown/dropdown-select-level-action";
import { ListLevelContact } from "./list-level-contact2";
import { ModalAddTracker } from "./modal-add-tracker/modal-add-tracker";
import { ModalSelectTracker } from "./modal-select-tracker/modal-select-tracker";
const { confirm } = Modal;

interface IProps {
    title?: string;
    loading?: boolean;
    onUpdateLevel: (item, index) => void;
}

export const LevelContact = ({ title, loading, onUpdateLevel }: IProps) => {
    const { detail, activeIndex } = useContactDetailContext();
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'detail_contact' });
    const [statusLevel, setStatusLevel] = useState<"1" | "2" | "3">('1');
    const divRef = useRef<HTMLDivElement>(null)
    const { trackersFormatted, trackers, continueTracker } = useContactDetailContext();
    const addTrackerRef = useRef<any>()
    const [openModalSelectTracker, setOpenModalSelectTracker] = useState(false)
    const { sessionStore } = useCoreStores()
    const [trackerCurrent, setTrackerCurrent] = useState<any>(null)
    useEffect(() => {
        if (sessionStore?.profile) {
            getTrackerCurrentOfUser()
        }
    }, [sessionStore.profile, detail, trackers])

    useEffect(() => {
        if (activeIndex === "2") {
            startTransition(() => {
                setTimeout(() => {
                    divRef.current?.scrollIntoView({ block: 'start', behavior: 'smooth' });
                }, 200)
            })
        }
    }, [activeIndex])

    // Hàm lấy ra bộ tracker mặc định của user ( Với mỗi contact và user sẽ có 1 bộ tracker mặc định)
    const getTrackerCurrentOfUser = () => {
        if (trackers && trackers?.length > 0) {
            if (!detail?.user_configs) {
                setTrackerCurrent(trackers[0])
            } else {
                const idUserSession = sessionStore?.profile?.id
                const rs = detail?.user_configs?.default_tracker?.find(el => Number(el?.user_id) === Number(idUserSession))
                if (isObject(rs)) {
                    setTrackerCurrent(trackers.find(el => Number(el?.tracker?.id) === Number(rs?.tracker_id)))
                } else {
                    setTrackerCurrent(trackers[0])
                }
            }
        } else {
            setTrackerCurrent(null)
        }
    }

    const returnActiveLevelId = (levels?: LeadLevelStatus[], id?: number) => {
        let activeID = levels?.find(el => el.is_default == 1)?.id
        if (id) {
            return id;
        }
        return activeID
    }

    const onAskToContinue = async (item) => {
        confirm({
            title: t("title_confirm_change_level"),
            content: t('press_to_continue'),
            onOk() {
                onContinueUsingTracker(item)
            },
            onCancel() {
                console.log('Cancel');
            },
        });
    }

    const onContinueUsingTracker = async (item) => {
        try {
            showLoading()
            let res = await continueTracker(item.tracker?.id)
            if (res.status) {
                Toast(res.message || "", 'success')
            } else {
                Toast(res.message || "", 'error')
            }
            hideLoading()
        } catch (error) {
            console.warn(error)
        }
    }
    // console.log("trackerCurrenttttt", trackersFormatted?.filter(item => Number(item!.tracker?.id) === Number(trackerCurrent?.id)))

    return (
        <div className=""
            ref={divRef}
        >
            <div className="w-full flex flex-none items-center px-3 py-2 border-b border-gray-200">
                <div className="w-1/2 flex space-x-1 items-center">
                    <IconBase icon="tracker-outline" size={20} color={Colors.blue[600]} />
                    <span className="flex-none text-llg font-medium text-blue-600">{title}{trackerCurrent?.tracker?.name && ":"}</span>
                    {/* {trackerCurrent && */}
                    <Tooltip title={trackerCurrent?.tracker?.name} placement="top">
                        <span className="line-clamp-1 text-llg text-gray-700">{trackerCurrent?.tracker?.name}</span>
                    </Tooltip>
                    {/* } */}
                </div>
                <div className="w-1/2 flex justify-end">
                    {trackers && trackers?.length > 0 && <div className="flex items-center gap-4">
                        <DropdownSelectTrackerAction
                            statusLevel={statusLevel}
                            setStatusLevel={setStatusLevel}
                            trackers={trackers}
                        />
                        <button
                            onClick={() => {
                                setOpenModalSelectTracker(true)
                            }}
                            className="flex items-center justify-center h-7 w-7 hover:bg-gray-100 hover:text-blue-400 rounded-full"
                        >
                            <IconBase icon="settings-outline" size={16} color={"currentColor"} />
                        </button>
                    </div>
                    }
                    {trackers && trackers?.length == 0 && <button
                        onClick={() => { addTrackerRef.current?.open() }}
                        className="flex flex-row space-x-1 items-center "
                    >
                        <IconBase icon="add-outline" size={15} color={Colors.blue[600]} />
                        <span className="text-blue-600 text-llg font-medium">{t("add_tracker")}</span>
                    </button>}
                    { }
                </div>
            </div>
            <div className="px-3 py-1 relative min-h-[76px] ">
                {!loading && trackersFormatted?.filter(item => Number(item?.id) === Number(trackerCurrent?.id))?.map((el, index) => (
                    <div className="flex flex-col" key={index} >
                        <div className="flex flex-row justify-between items-center">
                            {Boolean(el.is_active) === false && <button
                                onClick={() => onAskToContinue(el)}
                            >
                                <span className="text-blue-400">{t("continue")}</span>
                            </button>}
                        </div>
                        <ListLevelContact
                            onUpdateLevel={onUpdateLevel}
                            statusLevel={statusLevel}
                            title={title}
                            tracker={el}
                            activeLevelId={returnActiveLevelId(el.tracker?.levels, el.current_level?.id)}
                            trackerCurrent={trackerCurrent}
                        />
                    </div>
                ))}
                {loading &&
                    <div className="w-full min-h-[76px] opacity-100 flex justify-center items-center flex-col"
                        style={{ backgroundColor: "rgba(255,255,255,0.5)" }}>
                        <Spin />
                        <span>Loading...</span>
                    </div>
                }
                {
                    !loading && trackers?.length === 0 &&
                    <div className="w-full min-h-[76px] flex justify-center items-center flex-col">
                        <span>{t("emty_tracker")}</span>
                    </div>
                }
                <ModalAddTracker
                    ref={addTrackerRef}
                />
                {openModalSelectTracker &&
                    <ModalSelectTracker
                        setOpen={setOpenModalSelectTracker}
                        openModal={openModalSelectTracker}
                        trackerCurrent={trackerCurrent}
                        setTrackerCurrent={setTrackerCurrent}
                    />
                }
            </div>
        </div >
    );
}
