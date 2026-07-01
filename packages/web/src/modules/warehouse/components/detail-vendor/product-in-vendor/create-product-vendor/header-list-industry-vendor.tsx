import { IBaseContextType } from "core-context";
import { debounce } from "debounce";
import { useContext, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { IItemSort } from "web-container";

interface IProps<T, F> {
    context: any;
    dataSort?: IItemSort[];
}

export const HeaderListIndustryVendor = <T, F>({ dataSort, context }: IProps<T, F>) => {
    const {
        isShowFilter,
        setShowFilter,
        setShowSetting,
        dataView,
        onRefresh,
        filter,
        data,
        dataSelect,
        setDataSelect
    } = useContext(context) as IBaseContextType<T, F>;

    let isHidden = dataView.length > 0;
    const [t] = useTranslation("vendor", { keyPrefix: "detail" });
    const [open, setOpen] = useState<boolean>(false);
    const [stateAction, setStateAction] = useState<string>("create");


    const onToggleAction = () => {
        if (stateAction === "create") {
            setOpen(true)
        }
    }

    return (
        <>
            <div className='px-3 h-auto min-w-[440px] w-full flex-none flex flex-row space-x-1 justify-between'>
                <div
                    className={
                        'border border-gray-100 px-3 w-1/2 my-[6px]  h-9 flex group-focus-within:border-blue-600 items-center rounded '
                    }
                >
                    <IconBase icon='search-outline' size={'16px'} />
                    <input
                        className='w-full text-md ml-2 bg-transparent outline-none border-0'
                        placeholder={t("search_by_name")!}
                        onChange={debounce((value) => {
                            filter.query = value.target.value;
                            onRefresh()
                        }, 500)}
                    />
                </div>

                <div className='flex flex-row items-center'>

                    <button className="flex items-center gap-2 border border-gray-200 rounded-[2px] py-[7px] px-3 hover:border-blue-300">
                        <IconBase icon='filter-outline' size={12} color={Colors.gray[700]} />
                        <span className="text-lxs">{t('industry')}</span>
                        <IconBase icon='arrowdown' size={12} color={Colors.gray[700]} />
                    </button>

                </div>
            </div>
        </>
    );
}
