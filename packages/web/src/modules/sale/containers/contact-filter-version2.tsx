import { Spin, Tooltip } from "antd";
import classNames from "classnames";
import { ContactDynamicFilterKey, LeadDynamicFilter, LeadFilterOptionCombineType, SocialPlatform, SouceType } from "core-model";
import { ContactsContext, ContactsContextType, useDinamicFilterContact } from "core-modules";
import { useCoreStores } from "core-store";
import { cloneDeep } from "lodash";
import { observer, useLocalObservable } from "mobx-react";
import { useContext, useEffect, useMemo, useReducer, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { BaseSelectV2, ButtonIcon, IconBase, ItemChipRounded } from "web-components";
import { FilterSelectEmployee } from "./filter-contact/filter-select-employee";
import { FilterSelectMarketter } from "./filter-contact/filter-select-marketer";
import { FilterSelectProduct } from "./filter-contact/filter-select-product";
import { ModalCreateSource } from "./modal-create-source-v2/modal-create-source";
import { ModalPreviewSource } from "./modal-preview-soruce/modal-preview-source";

export const ContactFilterContainerV2 = observer(() => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'filter' })
    const { filter, onRefresh,onRefreshCustom ,setFilter } = useContext(ContactsContext) as ContactsContextType;
    const { cacheStore } = useCoreStores()
    const [fetchingData, setFetchingData] = useState(false);
    const addSoureRef = useRef<any>(null);
    const openPreviewSourceRef = useRef<any>(null);
    const [_, forceUpdate] = useReducer(x => x + 1, 0);
    const { dataDynamicFilter, setDataDynamicFilter, leadSourceFilter, httpClientsLocal, loading } = useDinamicFilterContact()

    const checkItemExitIn = (dataString: any, key: any) => {
        if (!dataString) return false
        const containsValue = String(dataString)?.split(",")?.includes(String(key));
        return containsValue
    }

    const onCheckFilterHasActiveKey = useMemo(() => {
        let check = false;
        let keyList = dataDynamicFilter?.map(x => x.filter_key);
        if (keyList && keyList.length === 0) return false;
        for (let index = 0; index < keyList.length; index++) {
            const element = keyList[index];
            if (filter[element as string]) {
                check = true;
                break;
            }
        }
        return check;
    }, [(dataDynamicFilter), JSON.stringify(filter)])

    const onRefreshSouce = async () => {
        httpClientsLocal?.get(leadSourceFilter?.filter_option_source?.source_url || "", {
            page_size: 5
        }).then(res =>
            setDataDynamicFilter(dataDynamicFilter.map(el => el.type === ContactDynamicFilterKey.FILTER_TYPE_LEAD_SOURCE ? {
                ...el,
                filter_options: res.Data.data
            } : el))
        )
    }

    const localStore = useLocalObservable(() => ({
        selectAllUser: false,
        selectAllMarketer: false,
        usersList: [] as any[],
        marketersList: [] as any[],
        triggerSelectAllUser() {
            this.selectAllUser = !this.selectAllUser;
        },

        setUserList(list: any[]) {
            this.usersList = list;
        },

        setMarketerList(list: any[]) {
            this.marketersList = list;
        },

        triggerSelectAllMarketer() {
            this.selectAllMarketer = !this.selectAllMarketer;
        }
    }));

    const onChangeStateAssign = (filterOpt: LeadDynamicFilter, item: LeadFilterOptionCombineType) => {
        let check = checkItemExitIn(filter[filterOpt.filter_key as any], item.option_value)
        if (check) {
            let splitArray = filter[filterOpt.filter_key!].toString().split(",")
            filter[filterOpt.filter_key!] = splitArray.filter((x: any) => x != item.option_value).join(",")
        } else {
            filter[filterOpt.filter_key!] = filter[filterOpt.filter_key!] ? filter[filterOpt.filter_key!] + "," + item.option_value : item.option_value
        }
        onRefreshCustom()
    }

    const checkSelectLeadSource = (filterOpt: LeadDynamicFilter, item: LeadFilterOptionCombineType) => {
        let check = checkItemExitIn(filter[filterOpt.filter_key as any], item.id)
        if (check) {
            let splitArray = filter[filterOpt.filter_key!].toString().split(",")
            filter[filterOpt.filter_key!] = splitArray.filter((x: any) => x != item.id).join(",")
        } else {
            filter[filterOpt.filter_key!] = filter[filterOpt.filter_key!] ? filter[filterOpt.filter_key!] + "," + item.id : item.id
        }
        onRefreshCustom()
    }

    const unSelectAll = () => {
        dataDynamicFilter.forEach(el => {
            filter[el.filter_key!] = ""
        })
        onRefreshCustom()
    }

    const handleChangeFilter = (item: SocialPlatform[]) => {
        let leadSourceFiler = dataDynamicFilter.find(el => el.type == ContactDynamicFilterKey.FILTER_TYPE_LEAD_SOURCE)
        if (leadSourceFiler) {
            leadSourceFiler.filter_options = []
            leadSourceFiler.filter_options = item
            let ids = item.map(x => x.id).join(",")
            filter[leadSourceFiler.filter_key!] = ids
            onRefreshCustom()
        }
    }
    const returnQuantity = (filterOpt: LeadDynamicFilter) => {
        let quantity = 0
        let value = filter[filterOpt.filter_key!]
        if (Boolean(value)) {
            if (String(value).includes(",")) {
                quantity = filter[filterOpt.filter_key!].split(",").length
            } else {
                quantity = 1
            }
        }
        return quantity
    }

    const passSourceFilter = useMemo(() => {
        let sources: any = []
        if (leadSourceFilter) {
            sources = cloneDeep(leadSourceFilter.filter_options);
        }
        return sources
    }, [leadSourceFilter])

    useEffect(() => {
        setFetchingData(Boolean(loading))
    }, [loading])

    return (
        <div className="flex-none border-r flex flex-col h-full relative">
            <div className="flex flex-row items-center bg-white justify-between p-3 border-b border-gray-100">
                <div className="flex flex-row gap-1 ">
                    <IconBase icon="filter-outline" size={20} color={Colors.gray[900]} />
                    <span className="text-llg text-gray-900 font-medium">{t("filter")}</span>
                </div>
                {onCheckFilterHasActiveKey && <button
                    onClick={() => unSelectAll()}
                    className="hover:text-red-300 text-llg text-gray-700">{t("un_select_all")}</button>}
            </div>
            <div className={"block relative h-full overflow-y-auto"}>
                {!fetchingData && dataDynamicFilter.length > 0 && <div className="flex flex-col sm:max-w-xs max-h-full p-3 ">
                    {dataDynamicFilter.slice(0, 3).map((item, index) => (
                        <div key={index}>
                            {item.type == ContactDynamicFilterKey.FILTER_TYPE_STATE &&
                                <BaseSelectV2
                                    key={index}
                                    // hasColpsed={true}
                                    quanity={returnQuantity(item)}
                                    title={item.title || ""}
                                >
                                    <div className="flex flex-row flex-wrap gap-2 py-2">
                                        {item.filter_options?.map((option, index) =>
                                            <ItemChipRounded key={Math.random()}
                                                showIcon
                                                checked={checkItemExitIn(filter[item.filter_key!], option.option_value)}
                                                label={option.option_title || ""}
                                                onChange={() => {
                                                    onChangeStateAssign(item, option);
                                                }}
                                            />
                                        )}
                                    </div>
                                </BaseSelectV2>
                            }
                            {item.type == ContactDynamicFilterKey.FILTER_TYPE_CALLBACK &&
                                <BaseSelectV2
                                    key={index}
                                    // hasColpsed={true}
                                    quanity={returnQuantity(item)}
                                    title={item.title || ""}
                                >
                                    <div className="flex flex-row flex-wrap gap-2 py-2">
                                        {item.filter_options?.map((option, index) =>
                                            <ItemChipRounded
                                                checked={checkItemExitIn(filter[item.filter_key!], option.option_value)}
                                                key={index}
                                                showIcon
                                                label={option.option_title || ""}
                                                onChange={() => {
                                                    onChangeStateAssign(item, option);
                                                }}
                                            />
                                        )}
                                    </div>
                                </BaseSelectV2>
                            }
                            {item.type == ContactDynamicFilterKey.FILTER_TYPE_LEAD_SOURCE &&
                                <div className="flex flex-col w-full">
                                    <div className="flex flex-row justify-between items-center">
                                        <div className="flex flex-row gap-2 items-center">
                                            <span className={
                                                classNames("text-lmd font-medium", {
                                                    "text-blue-600": returnQuantity(item) > 0
                                                })
                                            }>{item.title} {returnQuantity(item) > 0 ? `(${returnQuantity(item)})` : ""}</span>
                                            <Tooltip title={t("add_new_source")}>
                                                <button
                                                    onClick={() => {
                                                        addSoureRef.current?.open()
                                                    }}
                                                >
                                                    <IconBase icon="add-outline" size={16} color={Colors.blue[400]} />
                                                </button>
                                            </Tooltip>
                                        </div>
                                        <Tooltip title={t("setting_view_source")}>
                                            <span>
                                                <ButtonIcon
                                                    icon={"settings-outline"}
                                                    size="xs"
                                                    onClick={() =>
                                                        openPreviewSourceRef.current?.open()
                                                    }
                                                />
                                            </span>
                                        </Tooltip>
                                    </div>
                                    <div className="flex flex-row flex-wrap gap-2 py-2">
                                        {item?.filter_options?.map((option, index) =>
                                            <ItemChipRounded
                                                checked={checkItemExitIn(filter[item.filter_key!], option[item.filter_option_source?.source_filter_key as any])}
                                                key={index}
                                                showImage
                                                imageId={option?.logo_image_id}
                                                label={option.name || ""}
                                                onChange={() => {
                                                    checkSelectLeadSource(item, option);
                                                }}
                                            />
                                        )}
                                        {
                                            item?.filter_options?.length == 0 &&
                                            <div className="h-[52px] flex flex-row  border border-gray-100 w-full items-center justify-center">
                                                <span>{t("emty_data")}</span>
                                            </div>
                                        }
                                    </div>
                                </div >
                            }
                            {item.type == ContactDynamicFilterKey.FILTER_TYPE_AGE_GROUP &&
                                <BaseSelectV2
                                    key={index}
                                    hasColpsed={true}
                                    quanity={returnQuantity(item)}
                                    title={item.title || ""}
                                >
                                    <div className="flex flex-row flex-wrap gap-2 py-2">
                                        {item.filter_options?.map((option, index) =>
                                            <ItemChipRounded
                                                checked={checkItemExitIn(filter[item.filter_key!], option.option_value)}
                                                key={index}
                                                showIcon
                                                label={option.option_title || ""}
                                                onChange={() => {
                                                    onChangeStateAssign(item, option);
                                                }}
                                            />
                                        )}
                                    </div>
                                </BaseSelectV2>
                            }
                            {item.type == ContactDynamicFilterKey.FILTER_TYPE_GENDER &&
                                <BaseSelectV2
                                    key={index}
                                    hasColpsed={true}
                                    quanity={returnQuantity(item)}
                                    title={item.title || ""}
                                >
                                    <div className="flex flex-row flex-wrap gap-2 py-2">
                                        {item.filter_options?.map((option, index) =>
                                            <ItemChipRounded
                                                checked={checkItemExitIn(filter[item.filter_key!], option.option_value)}
                                                key={index}
                                                showIcon
                                                label={option.option_title || ""}
                                                onChange={() => {
                                                    onChangeStateAssign(item, option);
                                                }}
                                            />
                                        )}
                                    </div>
                                </BaseSelectV2>
                            }
                            {item.type == ContactDynamicFilterKey.FILTER_TYPE_LANGUAGE &&
                                <BaseSelectV2
                                    key={index}
                                    hasColpsed={true}
                                    quanity={returnQuantity(item)}
                                    title={item.title || ""}
                                >
                                    <div className="flex flex-row flex-wrap gap-2 py-2">
                                        {item.filter_options?.map((option, index) =>
                                            <ItemChipRounded
                                                checked={checkItemExitIn(filter[item.filter_key!], option.option_value)}
                                                key={index}
                                                showIcon
                                                label={option.option_title || ""}
                                                onChange={() => {
                                                    onChangeStateAssign(item, option);
                                                }}
                                            />
                                        )}
                                    </div>
                                </BaseSelectV2>
                            }
                            {item.type == ContactDynamicFilterKey.FILTER_TYPE_USER &&
                                <BaseSelectV2
                                    key={index}
                                    hasColpsed={true}
                                    quanity={returnQuantity(item)}
                                    title={item.title || ""}
                                >
                                    <div className="flex flex-row flex-wrap gap-2 py-2">
                                        <FilterSelectEmployee
                                            filterOption={item}
                                            localStore={localStore}
                                        />
                                    </div>
                                </BaseSelectV2>
                            }
                            {item.type == ContactDynamicFilterKey.FILTER_TYPE_MARKETER &&
                                <BaseSelectV2
                                    key={index}
                                    hasColpsed={true}
                                    quanity={returnQuantity(item)}
                                    // showSelectAll={filter.employee_ids?.length !== dataStatusAssign.length}
                                    onChangeAll={() => {
                                    }}
                                    title={item.title || ""}
                                >
                                    <div className="flex flex-row flex-wrap gap-2 py-2">
                                        <FilterSelectMarketter
                                            filterOption={item}
                                            localStore={localStore}
                                        />
                                    </div>
                                </BaseSelectV2>
                            }
                        </div>
                    )
                    )}
                    <FilterSelectProduct />
                    {dataDynamicFilter.slice(3).map((item, index) => (
                        <div key={index}>
                            {item.type == ContactDynamicFilterKey.FILTER_TYPE_STATE &&
                                <BaseSelectV2
                                    key={index}
                                    // hasColpsed={true}
                                    quanity={returnQuantity(item)}
                                    title={item.title || ""}
                                >
                                    <div className="flex flex-row flex-wrap gap-2 py-2">
                                        {item.filter_options?.map((option, index) =>
                                            <ItemChipRounded key={Math.random()}
                                                showIcon
                                                checked={checkItemExitIn(filter[item.filter_key!], option.option_value)}
                                                label={option.option_title || ""}
                                                onChange={() => {
                                                    onChangeStateAssign(item, option);
                                                }}
                                            />
                                        )}
                                    </div>
                                </BaseSelectV2>
                            }
                            {item.type == ContactDynamicFilterKey.FILTER_TYPE_CALLBACK &&
                                <BaseSelectV2
                                    key={index}
                                    // hasColpsed={true}
                                    quanity={returnQuantity(item)}
                                    title={item.title || ""}
                                >
                                    <div className="flex flex-row flex-wrap gap-2 py-2">
                                        {item.filter_options?.map((option, index) =>
                                            <ItemChipRounded
                                                checked={checkItemExitIn(filter[item.filter_key!], option.option_value)}
                                                key={index}
                                                showIcon
                                                label={option.option_title || ""}
                                                onChange={() => {
                                                    onChangeStateAssign(item, option);
                                                }}
                                            />
                                        )}
                                    </div>
                                </BaseSelectV2>
                            }
                            {item.type == ContactDynamicFilterKey.FILTER_TYPE_LEAD_SOURCE &&
                                <div className="flex flex-col w-full">
                                    <div className="flex flex-row justify-between items-center">
                                        <div className="flex flex-row gap-2 items-center">
                                            <span className={
                                                classNames("text-lmd font-medium", {
                                                    "text-blue-600": returnQuantity(item) > 0
                                                })
                                            }>{item.title} {returnQuantity(item) > 0 ? `(${returnQuantity(item)})` : ""}</span>
                                            <Tooltip title={t("add_new_source")}>
                                                <button
                                                    onClick={() => {
                                                        addSoureRef.current?.open()
                                                    }}
                                                >
                                                    <IconBase icon="add-outline" size={16} color={Colors.blue[400]} />
                                                </button>
                                            </Tooltip>
                                        </div>
                                        <Tooltip title={t("setting_view_source")}>
                                            <span>
                                                <ButtonIcon
                                                    icon={"settings-outline"}
                                                    size="xs"
                                                    onClick={() =>
                                                        openPreviewSourceRef.current?.open()
                                                    }
                                                />
                                            </span>
                                        </Tooltip>
                                    </div>
                                    <div className="flex flex-row flex-wrap gap-2 py-2">
                                        {item?.filter_options?.map((option, index) =>
                                            <ItemChipRounded
                                                checked={checkItemExitIn(filter[item.filter_key!], option[item.filter_option_source?.source_filter_key as any])}
                                                key={index}
                                                showImage
                                                imageId={option?.logo_image_id}
                                                label={option.name || ""}
                                                onChange={() => {
                                                    checkSelectLeadSource(item, option);
                                                }}
                                            />
                                        )}
                                        {
                                            item?.filter_options?.length == 0 &&
                                            <div className="h-[52px] flex flex-row  border border-gray-100 w-full items-center justify-center">
                                                <span>{t("emty_data")}</span>
                                            </div>
                                        }
                                    </div>
                                </div >
                            }
                            {item.type == ContactDynamicFilterKey.FILTER_TYPE_AGE_GROUP &&
                                <BaseSelectV2
                                    key={index}
                                    hasColpsed={true}
                                    quanity={returnQuantity(item)}
                                    title={item.title || ""}
                                >
                                    <div className="flex flex-row flex-wrap gap-2 py-2">
                                        {item.filter_options?.map((option, index) =>
                                            <ItemChipRounded
                                                checked={checkItemExitIn(filter[item.filter_key!], option.option_value)}
                                                key={index}
                                                showIcon
                                                label={option.option_title || ""}
                                                onChange={() => {
                                                    onChangeStateAssign(item, option);
                                                }}
                                            />
                                        )}
                                    </div>
                                </BaseSelectV2>
                            }
                            {item.type == ContactDynamicFilterKey.FILTER_TYPE_GENDER &&
                                <BaseSelectV2
                                    key={index}
                                    hasColpsed={true}
                                    quanity={returnQuantity(item)}
                                    title={item.title || ""}
                                >
                                    <div className="flex flex-row flex-wrap gap-2 py-2">
                                        {item.filter_options?.map((option, index) =>
                                            <ItemChipRounded
                                                checked={checkItemExitIn(filter[item.filter_key!], option.option_value)}
                                                key={index}
                                                showIcon
                                                label={option.option_title || ""}
                                                onChange={() => {
                                                    onChangeStateAssign(item, option);
                                                }}
                                            />
                                        )}
                                    </div>
                                </BaseSelectV2>
                            }
                            {item.type == ContactDynamicFilterKey.FILTER_TYPE_LANGUAGE &&
                                <BaseSelectV2
                                    key={index}
                                    hasColpsed={true}
                                    quanity={returnQuantity(item)}
                                    title={item.title || ""}
                                >
                                    <div className="flex flex-row flex-wrap gap-2 py-2">
                                        {item.filter_options?.map((option, index) =>
                                            <ItemChipRounded
                                                checked={checkItemExitIn(filter[item.filter_key!], option.option_value)}
                                                key={index}
                                                showIcon
                                                label={option.option_title || ""}
                                                onChange={() => {
                                                    onChangeStateAssign(item, option);
                                                }}
                                            />
                                        )}
                                    </div>
                                </BaseSelectV2>
                            }
                            {item.type == ContactDynamicFilterKey.FILTER_TYPE_USER &&
                                <BaseSelectV2
                                    key={index}
                                    hasColpsed={true}
                                    quanity={returnQuantity(item)}
                                    title={item.title || ""}
                                >
                                    <div className="flex flex-row flex-wrap gap-2 py-2">
                                        <FilterSelectEmployee
                                            filterOption={item}
                                            localStore={localStore}
                                        />
                                    </div>
                                </BaseSelectV2>
                            }
                            {item.type == ContactDynamicFilterKey.FILTER_TYPE_MARKETER &&
                                <BaseSelectV2
                                    key={index}
                                    hasColpsed={true}
                                    quanity={returnQuantity(item)}
                                    // showSelectAll={filter.employee_ids?.length !== dataStatusAssign.length}
                                    onChangeAll={() => {
                                    }}
                                    title={item.title || ""}
                                >
                                    <div className="flex flex-row flex-wrap gap-2 py-2">
                                        <FilterSelectMarketter
                                            filterOption={item}
                                            localStore={localStore}
                                        />
                                    </div>
                                </BaseSelectV2>
                            }
                        </div>
                    )
                    )}
                    <div className="h-[100px] flex-none" />
                </div >
                }
                {!fetchingData && dataDynamicFilter.length == 0 && <div className="flex flex-col sm:max-w-xs max-h-full p-3 ">
                    <span>{t("emty_data")}</span>
                </div>}
                {fetchingData && <div className="flex flex-col sm:max-w-xs h-full p-3 items-center justify-center">
                    <Spin />
                </div>}
                <ModalPreviewSource
                    exitSource={cloneDeep(leadSourceFilter?.filter_options || [])}
                    onSelect={(item: SocialPlatform[]) => {
                        handleChangeFilter(item)
                    }}
                    ref={openPreviewSourceRef}
                />
                <ModalCreateSource
                    object_type={SouceType.OBJECT_TYPE_LEAD}
                    onReFreshSource={(item) => {
                        cacheStore.getSource()
                        setDataDynamicFilter(dataDynamicFilter.map(el => el.type === ContactDynamicFilterKey.FILTER_TYPE_LEAD_SOURCE ? {
                            ...el,
                            filter_options: [...el.filter_options, item]
                        } : el))
                    }}
                    ref={addSoureRef}
                />
            </div >
        </div >
    );
})
