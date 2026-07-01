import classNames from "classnames";
import { TagModel } from "core-model";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { CheckBox, IconBase } from "web-components";
interface IProps {
    onUpdate: (item) => void;
    tags?: TagModel[]
}
export const TagMessageDropdown = observer(({ onUpdate, tags }: IProps) => {
    const { cacheStore } = useCoreStores();
    const [t] = useTranslation("chat");

    return (
        <div className="bg-white min-w-[200px] shadow-lg">
            <div className="flex flex-col overflow-y-auto max-h-[200px]">
                {cacheStore.listTag.map((item, index) =>
                    <button key={index}
                        className={classNames("flex flex-row group justify-between hover:bg-gray-50 py-2 px-2 items-center space-x-1",
                        )}
                        onClick={() => onUpdate(item)}
                    >
                        <div className="flex flex-row items-center space-x-1">
                            <CheckBox size="xs" checked={!!tags?.find(x => x.id === item.id)} />
                            <IconBase icon="tag-outline" size={16} color={item.color} />
                            <span className="text-lmd group-hover:font-medium" style={{ color: item.color }}>{item.name}</span>
                        </div>
                        <span className="text-lxs group-hover:font-medium opacity-50" style={{ color: item.color }} >({item.short_name})</span>
                    </button>
                )}

            </div>
        </div>
    );
})