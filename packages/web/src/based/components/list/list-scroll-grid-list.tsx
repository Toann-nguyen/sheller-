import { Spin } from 'antd';
import classNames from 'classnames';
import { IBaseContextType } from 'core-context';
import { OverlayScrollbarsComponent } from "overlayscrollbars-react";
import { ReactNode, useContext, useEffect } from "react";
import { useTranslation } from 'react-i18next';
import { IItemSort } from 'web-container';
import { ListAdvanceSortGridList } from './list-advance-sort-grid-list';
import { ListToolbar2 } from './list-toolbar-2';

interface IProps<C, T> {
    renderItemList: (item, index) => ReactNode;
    renderItemGrid: (item, index) => ReactNode;
    context: any;
    dataSort?: IItemSort[];
    label?: string;
    filter?: React.ReactNode;
    additionLayout?: React.ReactNode;
    filterDefault?: React.ReactNode;
    filterToobarCustom?: React.ReactNode;
    deleteMulti?: boolean;
    printBarcode?: boolean;
    advanceHeader?: React.ReactNode;
    renderTitle?: React.ReactNode;
    renderEmpty?: React.ReactNode;
    filterGrid?: React.ReactNode;
}
export const ListScrollGridList = <T, F>({ renderItemGrid, filterGrid, renderTitle, advanceHeader, label, dataSort, context, renderItemList, filter, filterDefault, filterToobarCustom, deleteMulti, printBarcode, additionLayout, renderEmpty }: IProps<T, F>) => {
    const { isCreate, isImport, isShowFilter, loading, data, isGrid, setDataSelect, setShowFilter } = useContext(context) as IBaseContextType<T, F>;
    const [t, i18n, ready] = useTranslation('common');
    useEffect(() => {
        setShowFilter(false)
    }, [])
    return (
        <div className={classNames("flex flex-col w-full h-full", { "min-h-0": !isCreate && !isImport })} >
            {advanceHeader ? advanceHeader : <ListAdvanceSortGridList<T, F> context={context}
                dataSort={dataSort}
            />
            }

            {!isGrid && filterDefault}
            {!isGrid && isShowFilter && filter}
            {additionLayout && additionLayout}
            {filterToobarCustom && filterToobarCustom}
            {!filterToobarCustom && <ListToolbar2<T, F>
                label={label}
                context={context}
                deleteMulti={deleteMulti}
                printBarcode={printBarcode}
            />}
            {!isGrid && !loading && data.length > 0 &&
                renderTitle
            }
            {isGrid &&
                <div className='flex flex-row w-full h-full' style={{ minHeight: 0 }}>
                    {filterGrid && filterGrid}
                    <OverlayScrollbarsComponent defer
                        options={{
                            scrollbars: {
                                autoHide: "scroll",
                            },
                            overflow: { y: (isCreate || isImport) ? "scroll" : "scroll" }
                        }}>
                        <div className={classNames("flex flex-row flex-wrap gap-4 p-3")}>
                            {!loading && data.map((item: any, index) =>
                                <div className='flex' key={index}>
                                    {renderItemGrid(item, index)}
                                </div>

                            )}
                            {!loading && data.length === 0 &&
                                <>
                                    {renderEmpty ? renderEmpty :
                                        <div className='w-full h-full flex flex-col justify-center items-center'>
                                            <img src='/images/app/not-found.jpg' className='w-40 h-40' />
                                            <span className='text-gray-300'>{t("data_not_found")}</span>
                                        </div>
                                    }
                                </>
                            }

                        </div>
                    </OverlayScrollbarsComponent>
                </div>
            }
            {!isGrid &&
                <OverlayScrollbarsComponent defer
                    options={{
                        scrollbars: {
                            autoHide: "scroll",
                        },
                        overflow: { y: (isCreate || isImport) ? "scroll" : "scroll" }
                    }}
                >
                    <div className={classNames("w-full h-full flex relative flex-col")}>
                        {!loading && data.map((item: any, index) =>
                            <div className='flex border-b border-gray-100' key={index}>
                                {renderItemList(item, index)}
                            </div>

                        )}
                        {!loading && data.length === 0 &&
                            <>
                                {renderEmpty ? renderEmpty :
                                    <div className='w-full h-full flex flex-col justify-center items-center'>
                                        <img src='/images/app/not-found.jpg' className='w-40 h-40' />
                                        <span className='text-gray-300'>{t("data_not_found")}</span>
                                    </div>
                                }
                            </>
                        }

                    </div>
                </OverlayScrollbarsComponent >
            }
            {loading &&
                <div className="min-w-[440px] w-full h-full opacity-100 absolute left-0 right-0 bottom-0 top-0 z-[9999]
                                    flex justify-center items-center flex-col"
                    style={{ backgroundColor: "rgba(255,255,255,0.5)" }}>
                    <Spin />
                    <span>Loading...</span>
                </div>
            }
        </div >
    );
}
