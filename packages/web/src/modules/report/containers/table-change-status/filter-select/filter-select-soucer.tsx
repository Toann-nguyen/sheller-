import { TableTransitionStateContext, TableTransitionStateContextType } from "core-modules";
import { observer } from "mobx-react";
import { useContext, useState } from "react";
import { useTranslation } from "react-i18next";
import { SelectSourceContactContainer } from "src/based/containers/select-source-contact";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
interface IProps {
    context?: any
}
export const FilterSelectSoucer = observer(({ }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse');
    const { filter, onRefresh, setFilter } = useContext(TableTransitionStateContext as any) as TableTransitionStateContextType;
    const [showAll, setAll] = useState(true);

    const onRemoveItem = (item) => {
        filter.sources = filter?.sources?.filter(x => x !== item);
        filter.deliver_man_id = filter?.sources?.map(x => x.id).join(',');
        if (filter?.deliver_man_id?.length === 0) {
            setAll(true)
        }
        onRefresh();
    }

    const onSelectUser = (item) => {
        let check = filter?.sources?.find(x => x.id === item.id);
        if (!check)
            filter.sources = [...filter!.sources!, item];
        filter.deliver_man_id = filter?.sources?.map(x => x.id).join(',')
        onRefresh();
    }
    return <div className="flex flex-row space-x-[10px] w-full items-center">
        {showAll && filter?.sources?.length === 0 &&
            <div className="flex flex-col items-start">
                <button className="pl-2 pr-[11px] py-1 relative rounded-full bg-blue-50"
                    onClick={() => { setAll(false) }}
                >
                    <span className="text-lmd text-blue-600 whitespace-nowrap">{t('any')}</span>
                    <div className="border border-blue-600 w-4 flex items-center justify-center h-4 rounded-full absolute z-10 -top-1 -right-1">
                        <IconBase icon="close-outline" size={"12px"} color={Colors.blue[600]} />
                    </div>
                </button>
            </div>
        }

        <div className="gap-2 flex flex-row w-full items-center">
            {filter?.sources?.length! > 0 &&
                filter?.sources?.map((item, index) =>
                    <div
                        key={Math.random()} className="relative flex-none px-2 flex items-center text-ellipsis py-1 rounded-full bg-blue-50">
                        <span className="line-clamp-1 text-blue-600">{item.name}</span>
                        <button
                            onClick={() => {
                                onRemoveItem(item)
                            }}
                            className="border border-blue-600 w-4 flex items-center justify-center h-4 rounded-full absolute z-10 -top-1 -right-1">
                            <IconBase icon="close-outline" size={"12px"} color={Colors.blue[600]} />
                        </button>
                    </div>
                )
            }
            {!showAll &&
                <SelectSourceContactContainer
                    excludeIds={filter?.sources?.map(x => x.id!) || []}
                    isFirstSearch={filter?.sources?.length === 0}
                    onSelect={(item) => {
                        onSelectUser(item)
                    }}
                    onBlur={() => {
                        if (filter?.sources?.length === 0) {
                            setAll(true)
                        }
                    }}
                />
            }
        </div>
    </div >
})