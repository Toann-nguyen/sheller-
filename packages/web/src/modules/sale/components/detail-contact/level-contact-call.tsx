import { LeadLevelStatus } from "core-model";
import { useContactDetailContext } from "core-modules";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import { useEffect, useState } from "react";
import { isObject } from "web-common";
import { IconBase } from "web-components";
import { ListLevelContact } from "./list-level-contact2";
interface IProps {
    title?: string;
    onUpdateLevel?: (item) => void;
    activeLevelId?: number;
}

export const LevelContactCall = observer(({ title, onUpdateLevel, activeLevelId }: IProps) => {
    const [statusLevel, setStatusLevel] = useState<"1" | "2" | "3">('1');
    const [iconStatus, setIconStatus] = useState<string>('detail-1');
    const { trackers, detail, trackersFormatted } = useContactDetailContext();
    const { sessionStore } = useCoreStores()
    const [trackerCurrent, setTrackerCurrent] = useState<any>(null)
    useEffect(() => {
        if (sessionStore?.profile) {
            getTrackerCurrentOfUser()
        }
    }, [sessionStore.profile, detail, trackers])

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
    const onNextStatus = () => {
        if (statusLevel === '1') {
            setStatusLevel('2');
            setIconStatus('detail-2');
        }

        if (statusLevel === '2') {
            setStatusLevel('3');
            setIconStatus('detail-2');
        }

        if (statusLevel === '3') {
            setStatusLevel('1');
            setIconStatus('detail-1');
        }
    }

    const returnActiveLevelId = (levels?: LeadLevelStatus[], id?: number) => {
        let activeID = levels?.find(el => el.is_default == 1)?.id
        if (id) {
            activeID = id
        }
        return activeID
    }

    return (
        <div className="w-full">
            <div className="w-full flex flex-none items-center">
                <div className="w-1/2 mr-3">
                    <span className="font-medium text-black ">{title}:</span>
                    <span>{" "}</span>
                    <span className="text-md text-gray-700">{trackerCurrent?.tracker?.name}</span>
                </div>
                <div className="w-1/2 text-right">
                    <button onClick={() => onNextStatus()}>
                        <IconBase icon={iconStatus} size={16} />
                    </button>
                </div>
            </div>
            <div className="px-1 py-1 relative min-h-[30px]">
                {trackersFormatted?.filter(item => Number(item?.id) === Number(trackerCurrent?.id))?.map((el, index) => (
                    <div className="flex flex-col" key={index} >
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

            </div>
        </div>
    );
})