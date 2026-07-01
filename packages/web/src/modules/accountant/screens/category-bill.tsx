import { Dropdown } from "antd";
import classNames from "classnames";
import { StatusSortProductList } from "core-assets";
import { GroupCodeKey, PermissionShortKey, checkPermission } from "core-common";
import { CreateCategoryBillProvider } from "core-modules";
import { AccountingCategoryInfo } from "core-server";
import debounce from "debounce";
import { observer } from "mobx-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { ButtonBase, ButtonIcon, IconBase } from "web-components";
import { CreateCategoryContainer } from "../containers/category/create-category/create-category";
import { ListCategoriesContainer } from "../containers/category/list-categories-container";

export const CategoryBillScreen = observer(() => {
    const [t, i18n, ready] = useTranslation('accountant', { keyPrefix: 'category' });
    const [sort, setSort] = useState<string>('-created_at')
    const [isCreate, setCreate] = useState<boolean>(false)
    const [idRefresh, setIdRefresh] = useState<number>()
    const [itemUpdate, setItemUpdate] = useState<AccountingCategoryInfo>()
    const [dataMenuUpdate, setDataMenuUpdate] = useState<any[]>()

    useEffect(() => {
        if (itemUpdate) {
            setCreate(true)
        }
    }, [itemUpdate])

    const dataSort = [
        {
            key: '-' + StatusSortProductList.created_at,
            label: t('created_at_new') || ''
        },
        {
            key: '+' + StatusSortProductList.created_at,
            label: t('created_at_old') || ''
        }
    ];

    console.log(dataMenuUpdate, "dataMenuUpdate")

    return (
        <div className="relative w-full h-full flex flex-col overflow-y-auto" style={{ minHeight: 0 }}>
            <div className='w-full flex justify-between items-center px-3 py-2 border-b flex-none border-gray-100'>
                <span className='text-llg text-black font-medium'>{t('title')}</span>
                {checkPermission(GroupCodeKey.category)?.find(x => x === PermissionShortKey.add) && !isCreate &&
                    <ButtonBase
                        iconLeft='add-outline'
                        label={t('add_new') || ''}
                        size='xs'
                        onClick={() => setCreate(true)}
                        template="ActionBlueOutline"
                    />
                }
            </div>

            {isCreate &&
                <CreateCategoryBillProvider>
                    <CreateCategoryContainer
                        setCreate={(value) => setCreate(value)}
                        setIdRefresh={(value) => setIdRefresh(value)}
                        itemUpdate={itemUpdate}
                        setItemUpdate={(item) => setItemUpdate(item)}
                        dataMenuUpdate={dataMenuUpdate}
                    />
                </CreateCategoryBillProvider>
            }

            <div className='h-auto min-w-[440px] w-full flex-none flex flex-row space-x-1 justify-between border-b border-gray-100'>
                <div
                    className={
                        'border border-gray-100 px-3 w-1/2 my-[6px] ml-3 h-9 flex group-focus-within:border-blue-600 items-center rounded '
                    }
                >
                    <IconBase icon='search-outline' size={'16px'} />
                    <input
                        className='w-full text-md ml-2 bg-transparent outline-none border-0'
                        placeholder={t('search_category') || ''}
                        onChange={debounce((value) => {
                            if (value.target.value.length > 2) {
                            }
                            if (!value.target.value) {
                            }
                        }, 1000)}
                    />
                </div>

                <div className='flex flex-row items-center px-3'>
                    {dataSort && (
                        <Dropdown
                            trigger={['click']}
                            menu={{
                                items: dataSort as any,
                                selectable: true,
                                defaultSelectedKeys: [dataSort[0]?.key],
                                onClick: (item) => {
                                    setSort(item.key);
                                }
                            }}
                        >
                            <button className='space-x-1 flex flex-row items-center'>
                                <ButtonIcon icon='sort-outline' size='small' />
                                <span className='text-lmd font-medium'>
                                    {dataSort?.find((x) => x.key === sort)?.label}
                                </span>
                                <IconBase icon='arrowdown' size={'16px'} />
                            </button>
                        </Dropdown>
                    )}
                </div>
            </div>

            <div className={classNames("w-full h-full flex relative flex-col overflow-y-auto",
                { "overflow-y-visible": isCreate }
            )}>
                <ListCategoriesContainer classNameHeight=' h-full min-h-[600px]'
                    numberCol={4.5}
                    idRefresh={idRefresh}
                    setItemUpdate={(item) => setItemUpdate(item)}
                    listSelected={(value) => {
                        setDataMenuUpdate(JSON.parse(JSON.stringify(value)))
                    }}
                    className='pl-6 pr-4'
                />
            </div>
        </div >
    );
})