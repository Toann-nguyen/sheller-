import { Dropdown, Tooltip } from "antd";
import { ColorsBase } from "core-assets";
import { TypeConversationModel } from "core-model";
import { useCoreStores } from "core-store";
import { debounce } from "lodash";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { useConversationContext } from "src/context/chat/conversation-context";
import { DatePickerIcon } from "src/modules/chat/components/chat/list-conversation/date-picker-icon";
import { ButtonIcon, IconBase, Radio, Row } from "web-components";
import { TagFilter } from "./tag-filter/tag-filter";

export const FilterConversation = observer(() => {
    const [t] = useTranslation("chat");
    const { data, onToggleFilter } = useConversationContext();
    const { cacheStore } = useCoreStores();
    const onSelectTag = (tag) => {
        if (data?.filter?.tags.find(x => x.id === tag.id))
            data!.filter!.tags = data!.filter!.tags.filter(x => x.id != tag.id);
        else
            data!.filter!.tags = [...data?.filter?.tags || [], tag]
    }

    const renderSort = () => {
        return <div className="bg-gray-50 rounded shadow-lg flex flex-col border">
            <button className="flex flex-row h-10 px-3 items-center justify-start space-x-1.5">
                <Radio />
                <span>{t("day")}</span>
            </button>
            <button className="flex flex-row h-10 px-3 items-center justify-start space-x-1.5">
                <Radio />
                <span>{t("critical_level")}</span>
            </button>
            <button className="flex flex-row h-10 px-3 items-center justify-start space-x-1.5">
                <Radio />
                <span>{t("unread")}</span>
            </button>
        </div>
    }

    const dataFilter = [
        {
            key: 0,
            label: t("all"),
            type: "all"
        },
        {
            key: 5,
            label: t("seen"),
            type: "seen"
        },
        {
            key: 6,
            label: t("unread"),
            type: "unread"
        },
        {
            key: 1,
            label: t("done"),
            type: "done"
        },
        {
            key: 2,
            label: t("follow"),
            type: "track"
        },
        {
            key: 3,
            label: t("level"),
            type: "important"
        },
        {
            key: 4,
            label: t("spam"),
            type: "spam"
        }
    ]

    const onInputKeyword = debounce((e) => {
        data!.filter!.keyword = e.target.value;
    }, 500)

    return (
        <div className="px-3 pt-3 flex flex-col">
            <Row className="w-full justify-between  space-x-3">
                <div className={"border border-gray-100 px-3 h-9 w-full flex items-center rounded "}>
                    <IconBase icon="search-outline" size={"16px"} />
                    <input className="w-full text-md ml-2 bg-transparent outline-none border-0"
                        placeholder={t("search")!}
                        onChange={onInputKeyword}
                    />
                </div>
                <DatePickerIcon
                    startDate={data?.filter?.time_msg_start ? moment(data?.filter?.time_msg_start) : undefined}
                    endDate={data?.filter?.time_msg_end ? moment(data?.filter?.time_msg_end) : undefined}
                    onChange={(start, end) => {
                        console.log(start.startOf('date').valueOf(), end.endOf('date').valueOf())
                        data!.filter!.time_msg_start = start.startOf('date').valueOf();
                        data!.filter!.time_msg_end = end.endOf('date').valueOf();
                    }}
                    cancel={() => {
                        data!.filter!.time_msg_start = undefined;
                        data!.filter!.time_msg_end = undefined;
                    }}
                />
                {/* <div className="flex flex-row h-9 px-2 space-x-2 flex-none bg-gray-50 border-gray-100 border rounded">
                    <Dropdown trigger={["click"]} dropdownRender={() => renderSort()}>
                        <button>
                            <IconBase icon="arowupanddown-outline" size={16} />
                            <IconBase icon="arrowdown" size={16} />
                        </button>
                    </Dropdown>
                </div> */}
            </Row >
            <Row className="h-10 justify-between items-center">
                <TagFilter dataTagFilter={data?.filter?.tags}
                    onSelectTag={onSelectTag}
                    isFullTag={data?.isFullTag}
                    onActionTag={() => data!.isFullTag = !data!.isFullTag}
                />
                <div className="flex flex-row items-center">
                    <Tooltip title={data?.filter?.is_link ? t("filter_all") : t("is_link")} placement="top">
                        <div>
                            <ButtonIcon icon="plug-outline" size="small"
                                color={data?.filter?.is_link ? ColorsBase.blue[400] : ColorsBase.gray[500]}
                                onClick={() => data!.filter!.is_link = !data!.filter!.is_link}
                            />
                        </div>
                    </Tooltip>
                    <Dropdown
                        overlayStyle={{ zIndex: 100, }}
                        trigger={["click"]}
                        menu={{
                            style: { height: 300, overflowY: "auto", padding: 0, borderRadius: 0 },
                            onClick: (e) => {
                                if (e.key === "all") {
                                    data!.filter!.accounts_ids = [];
                                    data!.filter!.isFilterSourceALL = true;
                                }
                                else {
                                    data!.filter!.isFilterSourceALL = false;
                                    if (data?.filter?.accounts_ids?.find(x => x === e.key)) {
                                        data!.filter!.accounts_ids = data!.filter!.accounts_ids.filter(x => x != e.key);

                                    } else
                                        data!.filter!.accounts_ids = [...data?.filter?.accounts_ids || [], e.key]

                                    if (data?.filter?.accounts_ids.length === 0)
                                        data!.filter!.isFilterSourceALL = true;
                                }
                            },
                            items: [{
                                key: "all", label: t("all"),
                                style: { maxWidth: 350, borderRadius: 0 },
                            },
                            ...cacheStore.accountChat.map((item) => {
                                return {
                                    icon: <div className="relative z-0">
                                        <img src={item.avatar} className="w-10 h-10" />
                                        {item.is_connect ?
                                            <div className="absolute w-2.5 h-2.5 bg-green-300 flex-none rounded-full bottom-0 right-0 border border-white" />
                                            :
                                            <div className="absolute w-2.5 h-2.5 bg-red-400 flex-none rounded-full bottom-0 right-0 border border-white" />
                                        }
                                    </div>,
                                    key: item.sns_account_id,
                                    label: <div className="flex flex-row justify-between w-full space-x-1">
                                        <div className="font-medium">{item.name}</div>
                                        {item.type === TypeConversationModel.ZALO &&
                                            <div className="border-blue-300 border text-blue-300 h-5 flex justify-center items-center px-1 rounded">
                                                <span className="text-lsm ">{"Zalo"}</span>
                                            </div>
                                        }
                                        {item.type === TypeConversationModel.FACEBOOK &&
                                            <div className="border-blue-300 text-blue-300 border h-5 flex justify-center items-center px-1 rounded">
                                                <span className="text-lsm ">{"FB"}</span>
                                            </div>
                                        }
                                        {item.type === TypeConversationModel.FACEBOOK_PAGE &&
                                            <div className="border-blue-300 border text-blue-300 h-5 space-x-1 flex justify-center items-center px-1 rounded">

                                                <span className="text-lsm ">{"FB Page"}</span>
                                            </div>
                                        }
                                        {item.type === TypeConversationModel.ZALO_OA &&
                                            <div className="border-blue-300 border text-blue-300 space-x-1 h-5 flex justify-center items-center px-1 rounded ">
                                                <span className="text-lsm ">{"Zalo OA"}</span>
                                            </div>
                                        }

                                    </div>,
                                    style: { maxWidth: 350, borderRadius: 0 },
                                }
                            })],
                            selectedKeys: data!.filter!.isFilterSourceALL ? ["all"] : data!.filter!.accounts_ids
                        }}>
                        <Tooltip title={t("filter_source")} placement="top">
                            <div className="relative">
                                <ButtonIcon icon="source-outline" size="small" />
                                {data?.filter?.accounts_ids && data?.filter?.accounts_ids?.length > 0 &&
                                    <div className="absolute top-1 right-1 w-4 h-4 rounded-full text-white bg-red-300 justify-center items-center flex">
                                        <span>{data?.filter?.accounts_ids.length}</span>
                                    </div>
                                }
                            </div>
                        </Tooltip>
                    </Dropdown>
                    <Dropdown
                        overlayStyle={{ zIndex: 100 }}
                        trigger={["click"]}
                        menu={{
                            onClick: (e) => {
                                onToggleFilter(dataFilter.find(x => x.type === e.key)?.type as any)
                            },
                            items: dataFilter.map((item) => {
                                return {
                                    key: item.type,
                                    label: item.label,
                                }
                            }),
                            selectedKeys: [data?.filter?.action as string]
                        }}>
                        <Tooltip title={t("filter_action")} placement="top">
                            <div>
                                <ButtonIcon icon="adjustment" size="small" />
                            </div>
                        </Tooltip>
                    </Dropdown>
                </div>
            </Row >
        </div >
    );
})