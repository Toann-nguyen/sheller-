import { Dropdown } from "antd";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ButtonIcon, IconBase, Radio, Row } from "web-components";
import { TagFilter } from "./tag-filter";

export const FilterConversationPrivate = observer(() => {
    const [t] = useTranslation("chat");
    // const { data } = useConversationContext();
    // const onSelectTag = (tag) => {
    //     if (data?.filter?.tags.find(x => x.id === tag.id))
    //         data!.filter!.tags = data!.filter!.tags.filter(x => x.id != tag.id);
    //     else
    //         data!.filter!.tags = [...data?.filter?.tags || [], tag]
    // }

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
            label: t("all")
        },
        {
            key: 1,
            label: t("done")
        },
        {
            key: 2,
            label: t("follow")
        },
        {
            key: 3,
            label: t("level")
        },
        {
            key: 4,
            label: t("spam")
        }
    ]

    return (
        <div className="px-3 pt-3 flex flex-col">
            <Row className="w-full justify-between  space-x-3">
                <div className={"border border-gray-100 px-3 h-9 w-full flex items-center rounded "}>
                    <IconBase icon="search-outline" size={"16px"} />
                    {/* <input className="w-full text-md ml-2 bg-transparent outline-none border-0"
                        placeholder={t("search")!}
                        value={data?.filter?.keyword}
                        onChange={(e) => data!.filter!.keyword = e.target.value}
                    /> */}
                </div>
                <div className="flex flex-row h-9 px-2 space-x-2 flex-none bg-gray-50 border-gray-100 border rounded">
                    <Dropdown trigger={["click"]} dropdownRender={()=>renderSort()}>
                        <button>
                            <IconBase icon="arowupanddown-outline" size={16} />
                            <IconBase icon="arrowdown" size={16} />
                        </button>
                    </Dropdown>
                </div>
            </Row>
            <Row className="h-10 justify-between items-center">
                <TagFilter
                    // dataTagFilter={data?.filter?.tags}
                    onSelectTag={() => { }}
                // isFullTag={data?.isFullTag}
                // onActionTag={() => data!.isFullTag = !data!.isFullTag}
                />
                <div className="flex flex-row items-center">
                    <Dropdown
                        overlayStyle={{ zIndex: 100 }}
                        trigger={["click"]}
                        menu={{
                            items: dataFilter
                        }}>
                        <ButtonIcon icon="adjustment" size="small" />
                    </Dropdown>
                    {/* <ButtonIcon icon="star-outline" size="small"
                        color={data?.filter?.is_track ? Colors.orange[400] : Colors.gray[700]}
                        onClick={() => { data!.filter!.is_track = !data!.filter!.is_track }}
                    /> */}
                </div>
            </Row>
        </div>
    );
})