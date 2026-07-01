import { TemplateEmailContext, TemplateEmailContextType } from "core-modules";
import { observer } from "mobx-react";
import { useContext, useState } from "react";
import { useTranslation } from "react-i18next";
import { SelectEmployeeContainer } from "src/based/containers/select-employee";
import { Colors } from "web-assets";
import { IconBase } from "web-components";

interface Iprops {
    context?: any
}

export const FilterSelectPersonCreate = observer(({ context }: Iprops) => {
    const [t, i18n, ready] = useTranslation("contract-template");
    const { filter, onRefresh, isShowFilter } = useContext(
        TemplateEmailContext
    ) as TemplateEmailContextType;
    const [showAll, setAll] = useState(true);

    const onRemoveItem = (item) => {
        filter.create_by = filter?.create_by?.filter(x => x !== item);
        onRefresh();
    }

    const onSelectUser = (item) => {
        let check = filter?.create_by?.find(x => x.id === item.id);
        if (!check)
            filter.create_by = [...filter!.create_by!, item];
    }


    return (
        <div className="flex flex-row space-x-[10px] w-full items-center">
            {showAll && filter?.create_by?.length === 0 &&
                <div className="flex flex-col items-start w-full">
                    <button className="py-1 px-3 justify-center items-center flex flex-row rounded-full bg-blue-50"
                        onClick={() => { setAll(false) }}
                    >
                        <span className="text-lmd text-blue-600 font-medium">{t('all')}</span>
                        <IconBase icon="close-outline" size={16} color={Colors.gray[500]} />
                    </button>
                </div>
            }

            <div className="gap-2 flex flex-row items-center w-full flex-wrap">
                {filter?.create_by?.length! > 0 &&
                    filter?.create_by?.map((item, index) =>
                        <div key={index} className="py-1 px-2 flex flex-row space-x-1 justify-center items-center rounded-full bg-blue-50">
                            <div className="min-w-[90px] line-clamp-1 flex flex-row items-center justify-center">
                                <span className="text-lmd flex-none text-blue-600 font-medium">{item?.fullname}</span>
                                <div className="flex flex-col flex-none cursor-pointer" onClick={() => { onRemoveItem(item) }}> <IconBase icon="close-outline" size={"16px"} color={Colors.gray[500]} /></div>
                            </div>
                        </div>
                    )}
                {!showAll &&
                    <div className="w-1/6">
                        <SelectEmployeeContainer
                            isFirstSearch={filter?.create_by?.length === 0}
                            onSelect={(item) => {
                                onSelectUser(item);
                                onRefresh();
                            }}
                            onBlur={() => {
                                if (filter?.create_by?.length === 0) {
                                    setAll(true)
                                }
                            }}
                        />
                    </div>
                }
            </div>
        </div >
    )

})