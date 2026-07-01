import { Dropdown } from "antd";
import { CutSignOfVietNamese } from "core-common";
import { IUser } from "core-model";
import { cacheService } from "core-service";
import { useCoreStores } from "core-store";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useCustomerContext } from "src/context/chat/chat-customer-context";
import { ButtonIcon, CheckBox, IconBase, Radio, Row } from "web-components";
import { TagFilter } from "./tag-filter/tag-filter";

export const FilterCustomer = observer(() => {
    const [t] = useTranslation("chat");
    const { cacheStore } = useCoreStores();
    const { data } = useCustomerContext();

    const onSelectTag = (tag) => {
        if (data?.filter?.tags.find(x => x.id === tag.id))
            data!.filter!.tags = data!.filter!.tags.filter(x => x.id != tag.id);
        else
            data!.filter!.tags = [...data?.filter?.tags || [], tag]
    }

    const onSearch = debounce((e) => {
        data!.filter!.keyword = e.target.value
    }, 300)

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

    const renderAssign = () => {
        return <div className="rounded bg-white shadow-lg flex flex-col border z-50">
            <div>
                <button className="flex flex-row h-8 px-3 items-center justify-start">
                    <span>{t("all")}</span>
                </button>
                <button className="flex flex-row h-8 px-3 items-center justify-start">
                    <span>{t("assigned")}</span>
                </button>
                <button className="flex flex-row h-8 px-3 items-center justify-start">
                    <span>{t("not_assigned")}</span>
                </button>
            </div>
            <div className="flex flex-row items-center px-3">
                <IconBase icon="search" />
                <input className="focus:outline-none border-b w-full"
                    placeholder={t("search")!}
                    value={data?.filter?.keyword}
                    onChange={(e) => data!.filter!.keyword = e.target.value}
                />
            </div>
            <div className="h-[130px] overflow-y-auto">
                {cacheService.users.map((item, index) =>
                    <div key={index}>
                        <CheckBox label={item.fullname} size="xs" />
                    </div>
                )}
            </div>
        </div>
    }


    return (
        <div className="px-3 pt-3 flex flex-col">
            <Row className="w-full justify-between  space-x-3">
                <div className={"border border-gray-100 px-3 h-9 w-full flex items-center rounded "}>
                    <IconBase icon="search-outline" size={"16px"} />
                    <input className="w-full text-md ml-2 bg-transparent outline-none border-0"
                        placeholder={t("search")!}
                        onChange={onSearch}
                    />
                </div>
                {/* <div className="flex flex-row h-9 px-2 space-x-2 flex-none bg-gray-50 border-gray-100 border rounded">
                    <Dropdown trigger={["click"]} dropdownRender={() => renderSort()}>
                        <button>
                            <IconBase icon="arowupanddown-outline" size={16} />
                            <IconBase icon="arrowdown" size={16} />
                        </button>
                    </Dropdown>
                </div> */}
            </Row>
            <Row className="h-10 items-center justify-between">
                <TagFilter dataTagFilter={data?.filter?.tags}
                    onSelectTag={onSelectTag}
                    isFullTag={data?.isFullTag}
                    onActionTag={() => data!.isFullTag = !data!.isFullTag}
                />
                <div className="flex flex-row items-center">
                    <Dropdown
                        overlayStyle={{ zIndex: 100 }}
                        trigger={["click"]}
                        dropdownRender={() => <DropdownUser />}
                    >
                        <ButtonIcon icon="takecare-outline" size="small" />
                    </Dropdown>
                    {/* <Dropdown
                        overlayStyle={{ zIndex: 100 }}
                        trigger={["click"]}
                        menu={{
                            items: dataFilter
                        }}>
                        <ButtonIcon icon="adjustment" size="small" />
                    </Dropdown> */}
                    {/* <ButtonIcon icon="star-outline" size="small"
                        color={data?.filter?.is_track ? Colors.orange[400] : Colors.gray[700]}
                        onClick={() => { data!.filter!.is_track = !data!.filter!.is_track }}
                    /> */}
                </div>
            </Row>
        </div>
    );
})


const DropdownUser = observer(() => {
    const [t] = useTranslation("chat");
    const { data } = useCustomerContext();
    const [users, setUsers] = useState<IUser[]>(JSON.parse(JSON.stringify(cacheService.users)));

    const onSearch = debounce((e) => {
        if (e.target.value) {
            setUsers(cacheService.users.filter(x => CutSignOfVietNamese(x.fullname).includes(CutSignOfVietNamese(e.target.value))))
        } else {
            setUsers(JSON.parse(JSON.stringify(cacheService.users)))
        }
    }, 300)

    return <div className="rounded bg-white shadow-lg flex flex-col border z-50">
        <div>
            <button className="flex flex-row h-8 px-3 items-center justify-start">
                <span>{t("all")}</span>
            </button>
            <button className="flex flex-row h-8 px-3 items-center justify-start">
                <span>{t("assigned")}</span>
            </button>
            <button className="flex flex-row h-8 px-3 items-center justify-start">
                <span>{t("not_assigned")}</span>
            </button>
        </div>
        <div className="flex flex-row items-center px-3">
            <IconBase icon="search" />
            <input className="focus:outline-none border-b w-full"
                placeholder={t("search")!}
                // value={data?.filter?.keyword}
                onChange={onSearch}
            />
        </div>
        <div className="h-[130px] overflow-y-auto">
            {users.map((item, index) =>
                <div key={index}>
                    <CheckBox label={item.fullname} size="xs"
                        checked={!!data?.filter?.care_by_users.find(x => x.id === item.id)}
                        onChange={(e) => {
                            if (data?.filter?.care_by_users.find(x => x.id === item.id))
                                data!.filter!.care_by_users = data!.filter!.care_by_users.filter(x => x.id != item.id)
                            else
                                data!.filter!.care_by_users = [...data?.filter?.care_by_users || [], item]
                        }}
                    />
                </div>
            )}
        </div>
    </div>
})