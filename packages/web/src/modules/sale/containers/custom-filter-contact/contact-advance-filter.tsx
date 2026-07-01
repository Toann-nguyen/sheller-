import { Dropdown, Tooltip } from "antd";
import { IBaseContextType } from "core-context";
import { LeadLevelSetModel } from "core-model";
import { useDinamicFilterContact, useHookContacts } from "core-modules";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import { useContext, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonBase, ButtonIcon, CheckBox, IconBase, InputBox, Toast } from "web-components";
import { IItemSort } from "web-container";
import { useStores } from "web-store";
import { ModalSelectTracker } from "../../../../based/containers/modal-select-tracker/modal-select-tracker";
import { ListLevelContact } from "./list-level-contact2";
interface IProps<T, F> {
    context: any;
    dataSort?: IItemSort[];
}
export const ContactAdvanceHeader = <T, F>({ dataSort, context }: IProps<T, F>) => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'filter' });
    const { dataDynamicFilter } = useDinamicFilterContact()
    const { isShowFilter, setShowFilter, setShowSetting, dataView, onRefresh, filter, data, dataSelect, setDataSelect, openEmail, setIsOpenEmail } = useContext(context) as IBaseContextType<T, F>;
    const [openTracker, setOpenTracker] = useState(false);
    const onSelect = () => {
        if (dataSelect.length === data.length) {
            setDataSelect([])
        } else {
            setDataSelect(data)
        }
    }
    let isHidden = dataView.length > 0;
    const [isSearch, setSearch] = useState<boolean>(false)

    const onSendEmail = () => {
        if (dataSelect.length === 0) return Toast(t("not_receiver"), "error");
        setIsOpenEmail(!openEmail)
    }

    const hiddenButton = useMemo(() => {
        let hidden = false
        if (dataView.length > 0) {
            hidden = true
        } else {
            if (isShowFilter) {
                hidden = true
            }
        }
        return hidden

    }, [isHidden, isShowFilter])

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

    return (
        <>
            <div className="h-10 min-w-[440px] w-full flex-none flex flex-row space-x-1 justify-between">
                <div className="flex flex-row space-x-1">
                    <div className="w-10 h-10 justify-center items-center flex">
                        <CheckBox
                            checked={dataSelect.length === data.length && data.length > 0}
                            onChange={onSelect}
                        />
                    </div>

                    <Tooltip title={t("reload")}>
                        <span>
                            <ButtonIcon
                                icon="refresh-outline"
                                size="small"
                                onClick={onRefresh}
                            />
                        </span>
                    </Tooltip>
                    {/* {(!hiddenButton) &&
                        <> */}
                    {/* <Tooltip title={t("send_sms")}>
                        <span>
                            <ButtonIcon
                                icon="sms-outline"
                                size="small"
                            />
                        </span>
                    </Tooltip> */}
                    <Tooltip title={t("send_mail")}>
                        <span>
                            <ButtonIcon
                                icon="mail-outline"
                                size="small"
                                color={
                                    Boolean(openEmail) ? Colors.blue[600] : undefined
                                }
                                onClick={onSendEmail}
                            />
                        </span>
                    </Tooltip>
                    {/* <ButtonIcon
                                icon="zalo-outline"
                                size="small"
                                onClick={() => { }}
                            /> */}
                    {/* <ButtonIcon
                                icon="zalo-outline"
                                size="small"
                                onClick={() => { }}
                            />
                            <ButtonIcon
                                icon="facebook-outline"
                                size="small"
                                onClick={() => { }}
                            />
                            <ButtonIcon
                                icon="messenger-outline"
                                size="small"
                                onClick={() => { }}
                            />
                            <ButtonIcon
                                icon="tiktok-outline"
                                size="small"
                                onClick={() => { }}
                            />
                            <ButtonIcon
                                icon="tag-outline"
                                size="small"
                                onClick={() => { }}
                            />
                            <ButtonIcon
                                icon="callautomation-outline"
                                size="small"
                                onClick={() => { }}
                            /> */}
                    {/* </>
                    } */}
                    <Tooltip title={t("search")}>
                        <span>
                            <ButtonIcon
                                icon="search-outline"
                                size="small"
                                color={
                                    //@ts-ignore
                                    Boolean(isSearch) ? Colors.blue[600] : undefined
                                }
                                onClick={() => { setSearch(!isSearch) }}
                            />
                        </span>
                    </Tooltip>
                    {(isHidden) &&
                        <Dropdown
                            overlayStyle={{ zIndex: 99999 }}
                            placement='bottomLeft'
                            trigger={['click']}
                            arrow
                            dropdownRender={() => <TrackerOverLay
                                setOpenTracker={setOpenTracker}
                            />}
                            open={openTracker}
                            onOpenChange={(value) => setOpenTracker(value)}
                        >
                            <Tooltip title={t("tracker")}>
                                <div>
                                    <ButtonIcon
                                        icon="tracker-outline"
                                        size="small"
                                        onClick={(e) => {
                                            setOpenTracker(!openTracker)
                                        }}
                                        color={
                                            //@ts-ignore
                                            Boolean(filter.level_ids) ? Colors.blue[600] : undefined
                                        }
                                    />
                                </div>
                            </Tooltip>
                        </Dropdown>

                    }
                    {/* 
                    <Dropdown
                        overlayStyle={{ zIndex: 99999 }}
                        placement='bottomLeft'
                        trigger={['click']}
                        dropdownRender={()=><div>
                            123123
                        </div>}
                        open={openTracker}
                        onOpenChange={(value) => setOpenTracker(value)}
                    >
                        <div className="border-b-[1px] w-[500px] border-gray-500 flex flex-row items-center space-x-2">
                            <IconBase icon="search-outline" size={16} />
                            <input
                                // autoFocus
                                placeholder={t('search_product_scan')!}
                                // onBlur={onBlurChange}
                                onChange={(e) => {
                                    e.stopPropagation();
                                }}
                                className={`focus:outline-none bg-transparent focus:ring-2 
                    focus:ring-transparent text-black text-md
                    h-6 w-full hover:none`}
                            // onFocus={() => {
                            //     setActiveDropdonw(true);
                            // }}
                            />
                        </div>
                    </Dropdown> */}
                    {/* {(hiddenButton) && <ButtonIcon
                        icon="more"
                        size="small"
                        onClick={() => { }}
                    />} */}
                </div>

                <div className="flex flex-row items-center min-w-[100px]">
                    {dataSort &&
                        <Dropdown
                            trigger={['click']}
                            menu={{
                                items: dataSort as any,
                                selectable: true,
                                defaultSelectedKeys: [dataSort[0]?.key],
                                onClick: (item) => {
                                    filter.sort = item.key;
                                    onRefresh();
                                }
                            }}
                        >
                            <div className="cursor-pointer space-x-1 flex flex-row items-center">
                                <Tooltip title={t("filter_default")}>
                                    <span>
                                        <ButtonIcon
                                            icon="sort-outline"
                                            size="small"
                                        />
                                    </span>
                                </Tooltip>
                                {!isHidden &&
                                    <>
                                        <span className="text-lmd font-medium">{dataSort?.find(x => x.key === filter.sort)?.label}</span>
                                        <IconBase icon="arrowdown" size={"16px"} />
                                    </>
                                }

                            </div>
                        </Dropdown>
                    }
                    <Tooltip title={t("filter_advanced")}>
                        <span>
                            <ButtonIcon
                                icon={isShowFilter ? "filter" : "filter-outline"}
                                size="small"
                                onClick={() => { setShowFilter(!isShowFilter) }}
                                color={
                                    //@ts-ignore
                                    onCheckFilterHasActiveKey ? Colors.orange[400] : undefined
                                }
                            />
                        </span>
                    </Tooltip>

                    <Tooltip title={t("setting_list_view")}>
                        <span>
                            <ButtonIcon
                                onClick={() => { setShowSetting(true) }}
                                icon="settings-outline"
                                size="small"
                            />
                        </span>
                    </Tooltip>
                </div>
            </div>
            {isSearch &&
                <div className="h-10 min-w-[440px] w-full flex-none flex flex-row space-x-1 items-center px-3">
                    <InputBox
                        autoFocus
                        className="w-full"
                        leftIcon="search-outline"
                        placeholder={t('search')!}
                        onChange={debounce((value) => {
                            if (value.length > 2) {
                                filter.query = value;
                                onRefresh()
                            }
                            if (!value) {
                                filter.query = undefined
                                onRefresh()
                            }
                        }, 1000)}
                    />
                </div>
            }
        </>
    );
}


interface IpropsTrackerModal {
    setOpenTracker: (value: boolean) => void;
}

const TrackerOverLay = observer(({ setOpenTracker }: IpropsTrackerModal) => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'filter' });
    const [statusLevel, setStatusLevel] = useState<"1" | "2" | "3" | "4">('1');
    const { trackerSelected, setTrackerSelected, filter, onRefresh } = useHookContacts();
    const [openTrackerModal, setOpenTrackerModal] = useState(false);
    const [checkAll, setCheckAll] = useState(false);
    const { uiStore } = useStores();

    const onUnselectAllLevelStatus = () => {
        filter.level_ids = "";
        onRefresh();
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


    return (
        <div className="bg-white shadow-lg w-[600px] min-h-[88px] max-h-[300px] overflow-y-auto border border-gray-50 p-3 text-gray-700">
            {uiStore?.trackerContact &&
                <div className='flex flex-col items-center gap-3'>
                    <div className="flex flex-col gap-2 w-full">
                        <div className="flex flex-row w-full justify-between font-medium">
                            <div className="flex flex-col items-start">
                                <span>{uiStore?.trackerContact.name}</span>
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
                            <div className="">
                                {/* <ButtonBase
                                    size="small"
                                    label={t("change_tracker") || ""}
                                    template="ActionBlue"
                                    className="w-full"
                                    onClick={() => {

                                    }}
                                /> */}
                                <div className="flex flex-row">
                                    <Tooltip title={t("swith_view")}>
                                        <span>
                                            <ButtonIcon
                                                size="xs"
                                                icon="refresh-outline"
                                                onClick={() => {
                                                    setStatusLevel((el) => {
                                                        if (el === "1") return "2";
                                                        if (el === "2") return "1";
                                                        return "1";
                                                    })
                                                }}
                                            />
                                        </span>
                                    </Tooltip>
                                    <Tooltip title={t("change_tracker")}>
                                        <span>
                                            <ButtonIcon
                                                size="xs"
                                                icon="settings-outline"
                                                onClick={() => {
                                                    setOpenTracker(false)
                                                    setOpenTrackerModal(true)
                                                }}
                                            />
                                        </span>
                                    </Tooltip>
                                </div>
                            </div>
                        </div>

                    </div>
                    <ListLevelContact
                        statusLevel={statusLevel}
                        tracker={uiStore?.trackerContact}
                    />
                </div>
            }
            {!uiStore?.trackerContact &&
                <div className="flex flex-row gap-2 w-full h-[88px] items-center justify-center">
                    <span className="text-lmd text-orange-400">{t("emty_tracker")}</span>
                    <ButtonBase
                        size="small"
                        label={t("choice") || ""}
                        template="ActionBlue"
                        onClick={() => {
                            setOpenTracker(false)
                            setOpenTrackerModal(true)
                        }}
                    />

                </div>
            }
            {openTrackerModal && <ModalSelectTracker
                setOpen={setOpenTrackerModal}
                openModal={openTrackerModal}
                trackerCurrent={uiStore?.trackerContact}
                setTrackerCurrent={(tracker) => {
                    // setTrackerSelected(tracker)
                    uiStore!.trackerContact = tracker
                    setOpenTracker(true)
                }}
            />}


        </div>
    )
})

