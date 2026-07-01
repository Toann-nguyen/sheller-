import { Tooltip } from "antd";
import classNames from "classnames";
import { LeadLevelSetModel } from "core-model";
import { useHookContacts } from "core-modules";
import { AddvanceSettingAPI } from "core-server";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonIcon, IconBase } from "web-components";
import { useStores } from "web-store";
import { ListLevelContact } from "./list-level-contact2";

export const ContactFilterDefault = observer(() => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'filter' });
    const [statusLevel, setStatusLevel] = useState<"1" | "2" | "3" | "4">('1');
    const { trackerSelected, filter, onRefresh, dataView } = useHookContacts();
    const [checkAll, setCheckAll] = useState(false);
    const { uiStore, } = useStores();
    const { cacheStore } = useCoreStores();
    let isHidden = dataView.length > 0;

    const returnIcon = () => {
        if (statusLevel == '1') return 'detail-1';
        if (statusLevel == '2') return 'detail-2';
        return 'detail-1';
    }

    const onSelectAllLevelStatus = (item: LeadLevelSetModel) => {
        let lstItemStatus: any[] = filter.level_ids ? filter.level_ids.split(',') : [];
        for (let index = 0; index < item?.levels.length; index++) {
            const element = item.levels[index];
            if (!lstItemStatus.includes(String(element.id))) {
                lstItemStatus = [...lstItemStatus, String(element.id)];
            }
        }
        filter.level_ids = lstItemStatus.join(',');
        onRefresh();
    }

    useMemo( async() => {

        console.log(uiStore?.trackerContact, "uiStore?.trackerContact")
        console.log(cacheStore.systemDefaultConfig, "cacheStore.systemDefaultConfig")
        if(uiStore?.trackerContact) {
            return 
        }
        if(cacheStore.systemDefaultConfig) {
            let id: any = undefined
            if(cacheStore.systemDefaultConfig?.value["sales.tracking-rules.no_tracker_rules"].tracker_for_importing.tracker_id) {
                id = cacheStore.systemDefaultConfig?.value["sales.tracking-rules.no_tracker_rules"].tracker_for_importing.tracker_id
            } else {
                id = cacheStore.systemDefaultConfig?.value["sales.tracking-rules.has_tracker_rules"][0].tracker_id
            }
            let tracker = await AddvanceSettingAPI.getDetailLevelSet(id)
            if(tracker.Status) {
                uiStore!.trackerContact = tracker.Data.data
            }
        }

    }, [uiStore?.trackerContact, cacheStore])

    const onUnselectAllLevelStatus = () => {
        filter.level_ids = "";
        onRefresh();
    }

    return (
        <>
            {!isHidden && <div className={classNames(
                "flex flex-row items-start justify-between gap-2 px-3 py-2 w-full h-auto border-t-[1px] border-gray-100",
            )}>
                <div className={classNames(
                    'flex flex-row items-center space-x-3 w-full',
                )}>
                    <div className="flex flex-row items-center gap-1 py-2 self-start">
                        <IconBase icon='diamond-outline' size={12} color={Colors.gray[500]} />
                        <span className='text-lmd text-gray-500'>{t('tracker')}:</span>
                    </div>
                    {!uiStore?.trackerContact ?
                        <span className="text-lmd text-orange-400">{t("emty_tracker")}</span>
                        :
                        <div className='flex flex-row items-center'>
                            <ListLevelContact
                                statusLevel={statusLevel}
                                tracker={uiStore?.trackerContact}
                            />
                        </div>}
                </div>
                <div className="flex-none flex flex-row space-x-2 items-center">
                    {uiStore?.trackerContact &&
                        <div>
                            {
                                checkAll ?
                                    <button
                                        onClick={() => {
                                            setCheckAll(false);
                                            onUnselectAllLevelStatus();
                                        }}
                                        className="text-blue-400 text-lmd">{t("un_select_all")}</button>
                                    :
                                    <button
                                        onClick={() => {
                                            setCheckAll(true);
                                            onSelectAllLevelStatus(uiStore?.trackerContact!);
                                        }}
                                        className="text-blue-400 text-lmd">{t("select_all")}</button>
                            }

                        </div>
                    }
                    <Tooltip title={t("switch_view")}>
                        <span>
                            <ButtonIcon
                                disabled={!uiStore?.trackerContact}
                                icon={returnIcon()}
                                size={"xs"}
                                onClick={() => {
                                    if (statusLevel == '1') setStatusLevel('2');
                                    if (statusLevel == '2') setStatusLevel('1');
                                }}
                            />
                        </span>
                    </Tooltip>
                </div>
            </div>}
        </>
    )
})
