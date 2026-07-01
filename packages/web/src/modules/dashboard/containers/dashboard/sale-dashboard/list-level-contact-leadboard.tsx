import { Spin, Tooltip } from "antd";
import { LeadLevelSetModel } from "core-model";
import { LevelContactDashboard } from "core-modules";
import { StatisticsAPI } from "core-server";
import { observer } from "mobx-react";
import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { ModalSelectTracker } from "web-container";
import { ItemLevelContactLeadboard } from "./item-sale-leadeboard/item-level-contact";

export const ListLevelLeadboardDashboard = observer(() => {
    const [t, i18n, ready] = useTranslation('dashboard')
    const [openTrackerModal, setOpenTrackerModal] = useState(false);
    const [loading, setLoading] = useState(false);
    const [data, setData] = useState<LevelContactDashboard[]>([]);
    const [trackerSelected, setTrackerSelected] = useState<LeadLevelSetModel | undefined>(undefined);

    const getData = async (tracker: any) => {
        setLoading(true);
        let param = {
            tracker_id: tracker?.id,
        }
        let res = await StatisticsAPI.levelTarget(param)
        if (res.Status) {
            setData(res.Data.data);
        }
        setLoading(false);
    }

    useEffect(() => {
        getData(trackerSelected);
    }, [trackerSelected])

    const trackerGrouping = useMemo(() => {
        let dataMaping: {
            parent: LevelContactDashboard
            children: LevelContactDashboard[]
        }[] = []
        data.forEach((level) => {
            if (level?.lead_level_parent_id === null) {
                dataMaping.push({
                    parent: level,
                    children: []
                })
            } else {
                let parent = dataMaping.find((group) => group.parent?.level_id === level?.lead_level_parent_id)
                if (parent) {
                    parent.children.push(level)
                }
            }
        })

        return dataMaping
    }, [data])

    console.log(trackerGrouping)

    return <div className="flex flex-col w-full h-full">
        <div className="flex flex-row justify-between">
            <div className="flex flex-col px-2.5 py-3 text-llg text-gray-900 font-medium">
                {
                    trackerSelected?.id ?
                        <span className="px-2.5">
                            {trackerSelected.name}
                        </span>
                        :
                        <span className="px-2.5">
                            {t("emty_tracker")}
                        </span>
                }
            </div>
            <Tooltip placement="topLeft" title={t("setting_tracker")}>
                <button
                    onClick={() => {
                        setOpenTrackerModal(true)
                    }}
                >
                    <IconBase icon="settings-outline" size={16} color={Colors.gray[500]} />
                </button>
            </Tooltip>
        </div>
        {
            !loading && trackerGrouping.length == 0 &&
            <div className="w-full h-full flex flex-col items-center justify-center">
                <img src='/images/app/not-found.jpg' className='w-[250px] h-[250px] object-cover' />
            </div>

        }
        {
            !loading && trackerGrouping.length > 0 &&
            <div className="w-full h-full overflow-y-auto px-3">
                {trackerGrouping.map((item, index) => <ItemLevelContactLeadboard key={index} item={item} />)}
            </div>

        }

        {
            loading &&
            <div className="w-full h-full flex flex-col items-center justify-center">
                <Spin />
            </div>

        }

        {openTrackerModal &&
            <ModalSelectTracker
                setOpen={setOpenTrackerModal}
                openModal={openTrackerModal}
                trackerCurrent={trackerSelected}
                setTrackerCurrent={setTrackerSelected}
                autoSelect={true}
            />
        }
    </div>
})