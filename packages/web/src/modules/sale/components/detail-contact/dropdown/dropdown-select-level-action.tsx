import { Dropdown } from "antd";
import { TrackerModel } from "core-model";
import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { ModalAddTracker } from "../modal-add-tracker/modal-add-tracker";
import { ModalChangeTracker } from "../modal-change-tracker/modal-change-tracker";
import { ModalPauseTracker } from "../modal-pause-tracker/modal-pause-tracker";
import { ModalResetTracker } from "../modal-reset-tracker/modal-reset-tracker";
import { ModalStopTracker } from "../modal-stop-tracker/modal-stop-tracker";

interface Iprops {
    setStatusLevel: (value: "1" | "2" | "3") => void
    statusLevel: "1" | "2" | "3"
    trackers?: TrackerModel[]
}


export const DropdownSelectTrackerAction = ({ setStatusLevel, statusLevel, trackers }: Iprops) => {
    const addTrackerRef = useRef<any>()
    const resetTrackerREf = useRef<any>()
    const changeTrackerRef = useRef<any>()
    const pauseTrackerRef = useRef<any>()
    const stopTrackerRef = useRef<any>()
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'detail_contact' });
    const [isActiveDropdown, setIsActiveDropdown] = useState<boolean>(false);

    const handleSwithViewMode = (view) => {
        switch (view) {
            case "1":
                setStatusLevel("2")
                break;
            case "2":
                setStatusLevel("3")
                break;
            case "3":
                setStatusLevel("1")
                break;
            default:
                break;
        }
    }

    const handleActionActive = (activeKey) => {
        setIsActiveDropdown(false)

        if (activeKey == 1) {
            addTrackerRef.current.open()
        }
        if (activeKey == 2) {
            resetTrackerREf.current.open()
        }
        if (activeKey == 3) {
            changeTrackerRef.current.open()
        }
        if (activeKey == 4) {
            pauseTrackerRef.current.open()
        }
        if (activeKey == 5) {
            stopTrackerRef.current.open()
        }
    }

    const labelReturn = () => {
        switch (statusLevel) {
            case "1":
                return t('short')
            case "2":
                return t('detail')
            case "3":
                return t('full')
            default:
                return t('full')
        }
    }


    const dataItem = [
        {
            key: 1,
            label: t("add_tracker"),
            icon: <IconBase icon="add-outline" size={16} />,
            // onClick: () => { handleActionActive(1) }
        },
        {
            key: 2,
            label: t("reset_tracker"),
            icon: <IconBase icon="refresh-outline" size={16} />,
            // onClick: () => { handleActionActive(2) }
        },
        {
            key: 3,
            label: t("change_tracker"),
            icon: <IconBase icon="change-outline" size={16} />,
            // onClick: () => { handleActionActive(3) },
        },
        {
            key: 4,
            label: t("pause_tracking"),
            icon: <IconBase icon="pause-outline" size={16} />,
            // onClick: () => { handleActionActive(4) }
        },
        {
            key: 5,
            label: t("stop_tracking"),
            icon: <IconBase icon="stop-outline" size={16} />,
            // onClick: () => { handleActionActive(5) },
        },
    ]

    const dropdownRenderAction = () => {
        return (
            <div className="min-w-[186px] bg-white shadow-lg rounded-md border py-2">
                {dataItem.map((el, index) => (
                    <div
                        key={index}
                        className="flex flex-row items-center py-2.5 px-3 space-x-2 cursor-pointer hover:bg-blue-50"
                        onClick={() => {
                            handleActionActive(el.key)
                            setIsActiveDropdown(false)
                        }}
                    >
                        {el.icon}
                        <span className="font-normal text-lmd text-gray-700">{el.label}</span>
                    </div>
                ))}
            </div>
        )
    }

    return (
        <>
            <div className="flex flex-row space-x-2 items-center">
                <div
                    onClick={() => { handleSwithViewMode(statusLevel) }}
                    className="flex flex-row space-x-2 cursor-pointer">
                    <IconBase icon="detail-2" size={16} color={Colors.gray[700]} />
                    <span className="text-lmd font-medium text-gray-700">{labelReturn() || ""}</span>
                </div>
                <Dropdown
                    trigger={["click"]}
                    open={isActiveDropdown}
                    dropdownRender={dropdownRenderAction}
                    onOpenChange={(open) => setIsActiveDropdown(open)}
                >
                    <button className="flex items-start"
                        onClick={() => setIsActiveDropdown(!isActiveDropdown)}
                    >
                        <IconBase icon="arrowdown" size={16} color={Colors.gray[500]} />
                    </button>
                </Dropdown>
            </div>
            <ModalAddTracker
                ref={addTrackerRef}
            />
            <ModalResetTracker
                ref={resetTrackerREf}
            />
            <ModalChangeTracker
                ref={changeTrackerRef}
            />
            <ModalPauseTracker
                ref={pauseTrackerRef}
            />
            <ModalStopTracker
                ref={stopTrackerRef}
            />
        </>
    )
}
