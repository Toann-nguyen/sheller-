import { Dropdown } from "antd";
import { TagModel } from "core-model";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { CheckBox, IconBase } from "web-components";
interface IProps {
    dataTagFilter?: TagModel[];
    onSelectTag: (tag: TagModel) => void;
    isFullTag?: boolean;
    onActionTag?: () => void;
}
export const TagFilter = observer(({ onSelectTag, dataTagFilter, onActionTag, isFullTag }: IProps) => {
    const [t] = useTranslation("chat");
    const { cacheStore } = useCoreStores();

    const renderTags = () => {
        return <div className="rounded bg-white shadow-lg border ">
            <div className="flex flex-row px-2 py-1 border-b justify-between">
                <div />
                <button onClick={onActionTag}>
                    <span className="text-blue-400">{isFullTag ? t("hidden") : t("full")}</span>
                </button>
            </div>
            <div className="flex flex-col min-w-[200px] max-h-[200px] overflow-y-auto">
                {cacheStore.listTag.map((item, index) =>
                    <button key={index} className="flex flex-row hover:bg-gray-100 h-8 pr-3 space-x-1 items-center justify-start">
                        <CheckBox size="xs" onChange={() => onSelectTag(item)}
                            checked={!!dataTagFilter?.find(x => x.id === item.id)}
                        />
                        <IconBase icon="tag-outline" color={item.color} size={16} />
                        <span style={{ color: item.color }}>{isFullTag ? item.name : item.short_name}</span>
                    </button>
                )}
            </div>
        </div>
    }
    return (
        <Dropdown trigger={["click"]} dropdownRender={()=>renderTags()}>
            <div>
                {dataTagFilter && dataTagFilter.length === 1 &&
                    <div className="cursor-pointer flex flex-row space-x-1 px-1 items-center bg-blue-50 rounded-full">
                        <span className="text-blue-400">{dataTagFilter[0].name}</span>
                        <button
                            onClick={(e) => {
                                onSelectTag(dataTagFilter[0]);
                                e.stopPropagation()
                            }}
                        >
                            <IconBase icon="close" size={12} color={Colors.blue[400]} />
                        </button>
                    </div>
                }
                {dataTagFilter && dataTagFilter.length > 1 &&
                    <button className="flex flex-row space-x-1 px-1 items-center bg-blue-50 rounded-full">
                        <span className="text-blue-400">{dataTagFilter.length} {t("tag_more")}</span>
                    </button>
                }
                {(!dataTagFilter || dataTagFilter.length === 0) &&
                    <button className="flex flex-row space-x-1 items-center">
                        <span className="text-black font-medium">{t("tag")}</span>
                        <IconBase icon="arrowright" size={16} />
                    </button>
                }
            </div>
        </Dropdown>
    );
})