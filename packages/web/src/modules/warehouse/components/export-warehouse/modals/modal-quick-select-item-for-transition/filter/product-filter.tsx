import { Dropdown } from "antd";
import { useMutipleSelectProduct } from "core-modules";
import { debounce } from "lodash";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { CategoriesContainer } from "src/based/containers/modal-choice-quick-products/modal-categories/categories-container";
import { ButtonIcon, IconBase } from "web-components";

export const ProductFilter = observer(() => {
    const { indexPage, pageSize, setPageSize, total, onNext, onPrev, data, dataSelect, setDataSelect, filter, onRefresh } = useMutipleSelectProduct()
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: "create_warehouse" });
    const [tComon] = useTranslation('common');
    const [isOpenIndustrys, onOpenIndustrys] = useState<boolean>(false);
    const [category, setCategory] = useState<any[]>([])
    const [sortName, setSortName] = useState<string>();


    const selectAll = () => {
        setDataSelect(data);
    };
    const unselectAll = () => {
        setDataSelect([]);
    };

    let pageSizeTemp = pageSize * indexPage;
    if (pageSize * indexPage >= total) {
        pageSizeTemp = total;
    }
    let showIndexTemp = 1;
    if (indexPage > 1) {
        showIndexTemp = indexPage * pageSize - pageSize;
    }

    const items = [
        {
            key: '1',
            label: tComon('stocking')
        },
        {
            key: '0',
            label: tComon('out_of_stock')
        }
    ];

    const onSelectSort = (item) => {
        setSortName(items.find((el) => el.key == item.key)?.label);
        filter.is_saleable = Number(item.key);
        onRefresh();
    };

    const handleCloseDropdown = () => {
        onOpenIndustrys(false)
    }

    const handleCategoriesSelect = (value) => {
        setCategory(value)
        filter.category_ids = category && category.length > 0 ? category[category.length - 1]?.id : undefined
        onRefresh();
    }

    return (
        <div className='flex flex-col items-center'>
            <div className='w-full flex flex-row items-center px-4 space-x-1 my-2'>
                <input
                    placeholder={tComon('search_product_placeholder') || ''}
                    className='w-full flex outline-none px-2 h-7 rounded border-[1px]
                border-gray-100 text-lxs placeholder:text-gray-400'
                    onChange={debounce((value) => {
                        if (value.target.value.length > 2) {
                            filter.query = value.target.value;
                            onRefresh()
                        }
                        if (!value.target.value) {
                            filter.query = undefined
                            onRefresh()
                        }
                    }, 1000)}
                />
                <Dropdown
                    dropdownRender={()=><CategoriesContainer
                        listSelected={(value) => handleCategoriesSelect(value)}
                        onCloseDropdown={handleCloseDropdown} />}
                    open={isOpenIndustrys}
                    placement='bottomRight'
                    trigger={['click']}
                    arrow={{ pointAtCenter: true }}
                    onOpenChange={(value) => {
                        onOpenIndustrys(value);
                    }}
                >
                    <button className='w-[135px] focus:ring-1 h-7 border px-3 flex flex-none flex-row items-center space-x-2'>
                        <IconBase icon='filter-outline' size={12} />
                        <span className='text-lxs text-black'>{t('industry')}</span>
                        <IconBase icon='arrowdown' size={12} />
                    </button>
                </Dropdown>
                <Dropdown
                    trigger={['click']}
                    menu={{
                        items,
                        selectable: true,
                        onClick: (objectValue) => {
                            onSelectSort(objectValue)
                        },
                    }}
                >
                    <button className='w-[135px] h-7 border rounded px-3 flex flex-none flex-row items-center space-x-2'>
                        <span className='text-lxs'>{sortName ? sortName : tComon('warehouse_status')}</span>
                        <IconBase icon='arrowdown' size={12} />
                    </button>
                </Dropdown>
            </div>
            <div className='h-[32px] w-full flex-none px-3 flex justify-between items-center bg-gray-50 border-b border-gray-100'>
                <div className='flex flex-row space-x-1'>
                    <span className='text-xs text-gray-700'>{tComon('show')}:</span>
                    <Dropdown
                        trigger={["click"]}
                        menu={{
                            items: [
                                { key: 10, label: '10' },
                                { key: 25, label: '25' },
                                { key: 50, label: '50' },
                                { key: 100, label: '100' },
                            ],
                            selectable: true,
                            selectedKeys: [pageSize.toString()],
                            onClick: (item) => {
                                setPageSize(Number(item.key));
                                onRefresh();
                            }
                        }}>
                        <div className='px-1 flex flex-row items-center'>
                            <span className='text-xs text-black'>{pageSize}</span>
                            <IconBase icon='arrowdown' size={12} />
                        </div>
                    </Dropdown>
                    <span className='text-xs text-gray-700'>{t("product")} / {tComon("page")}</span>
                </div>
                {total > 0 && (
                    <div className='flex flex-row items-center'>
                        <span className='text-xs mr-2 text-gray-800'>
                            {showIndexTemp}-{pageSizeTemp} {t('of')} {total} {t('product')}
                        </span>
                        <ButtonIcon icon='arrowleft' onClick={onPrev} size='xs' className='bg-gray-50'
                            disabled={indexPage === 1}
                        />
                        <ButtonIcon icon='arrowright' onClick={onNext} size='xs' className='bg-gray-50'
                            disabled={pageSize * indexPage >= total}
                        />
                    </div>
                )}
            </div>
            <div className='w-full text-lxs font-normal border-y-[1px] py-2 px-4'>
                {category && category.length <= 1 &&
                    <div>{t("all_industry")}</div>
                }
                {category && category.length > 0 && category.map((el, index) =>
                    <>
                        {el.name && <span key={index}>{el.name} {index == category.length - 1 ? "" : ">"}</span>}
                    </>
                )}
            </div>
            <div className='flex flex-row w-full items-center justify-start py-2 px-4 border-b space-x-[31px]'>
                {dataSelect.length == 0 && (
                    <button className='text-blue-300 mr-2 text-xs italic' onClick={() => selectAll()}>
                        {tComon('select_all')}
                    </button>
                )}
                {dataSelect.length != 0 && (
                    <div className='flex flex-row items-center space-x-1 mr-2'>
                        <button className='text-blue-300 text-xs italic' onClick={() => unselectAll()}>
                            {tComon('unselect_all')}
                        </button>
                    </div>
                )}
            </div>
        </div>
    )
})