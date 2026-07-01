import { Spin } from 'antd';
import classNames from 'classnames';
import { IBaseContextType } from 'core-context';
import { ReactNode, useContext } from "react";
import { useTranslation } from 'react-i18next';
import { CheckBox, ListAdvanceSort, ListToolbar } from "web-components";
import { IItemSort } from 'web-container';
interface IProps<C, T> {
    renderItem: (item, index) => ReactNode;
    context: any;
    dataSort?: IItemSort[];
    label?: string;
    advanceHeader?: ReactNode;
    filterToobarCustom?: ReactNode;
    filterDefault?: ReactNode;

}
export const ListScroll = <T, F>({ label, dataSort, context, renderItem, advanceHeader, filterToobarCustom, filterDefault }: IProps<T, F>) => {
    const { isImport, isCreate, dataView, isShowFilter, loading, data, dataSelect, setDataSelect } = useContext(context) as IBaseContextType<T, F>;
    const [t,] = useTranslation("common");
    const onSelectItem = (item: T) => {
        if (dataSelect.find(x => x === item)) {
            setDataSelect(dataSelect.filter(x => x !== item));
        } else
            setDataSelect([...dataSelect, item])
    }

    let isHidden = dataView.length > 0;

    return (
        <div className={classNames("filter_content flex flex-col z-50 ", { "w-[440px]": isHidden },
            { 'w-full': !isHidden },
            { "open xl:ml-[-300px] lg:ml-[-280px] ml-[-200px]": !isShowFilter }
        )} >
            {advanceHeader ? advanceHeader : <ListAdvanceSort<T, F> context={context}
                dataSort={dataSort}
            />}
            {filterDefault && filterDefault}
            {filterToobarCustom && filterToobarCustom}
            {!filterToobarCustom && <ListToolbar<T, F>
                label={label}
                context={context}
            />}
            <div className={classNames("w-full h-full flex relative flex-col overflow-y-auto",
                { "overflow-y-visible": isCreate || isImport }
            )}>
                {!loading && data.map((item: any, index) =>
                    <div className='flex flex-row border-b border-gray-100' key={index}>
                        <div className='z-30 w-10 flex-none absolute'>
                            <div className='h-10 flex justify-center items-center'>
                                <CheckBox
                                    size='xs'
                                    primary
                                    checked={!!dataSelect.find(x => x === item)!}
                                    onChange={() => onSelectItem(item)}
                                />
                            </div>
                        </div>
                        {renderItem(item, index)}
                    </div>

                )}
                {loading &&
                    <div className="min-w-[440px] w-full h-full opacity-100 absolute left-0 right-0 bottom-0 top-0 z-50
                                    flex justify-center items-center flex-col"
                        style={{ backgroundColor: "rgba(255,255,255,0.5)" }}>
                        <Spin />
                        <span>Loading...</span>
                    </div>
                }
                {!loading && data.length == 0 &&
                    <div className="w-full h-full flex justify-center items-center">
                        <span className='text-gray-500'>{t("data_not_found")}</span>
                    </div>
                }
            </div>
        </div>
    );
}
