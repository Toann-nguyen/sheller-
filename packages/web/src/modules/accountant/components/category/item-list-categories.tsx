
import classNames from 'classnames'
import { GroupCodeKey, PermissionShortKey, checkPermission } from 'core-common'
import { ListCategoryBillProvider } from 'core-modules'
import { AccountingCategoryInfo, ItemMenuAccountingCategory, ItemMenuCategory } from 'core-server'
import { observer } from 'mobx-react'
import { useEffect, useMemo, useReducer, useState } from 'react'
import { useTranslation } from 'react-i18next'
import 'react-toastify/dist/ReactToastify.css'
import { Colors } from 'web-assets'
import { hideLoading, showLoading } from 'web-common'
import { IconBase, Loading, Toast } from 'web-components'

interface IProps {
    className?: string;
    classNameHeight?: string;
    dataMenu: any;
    itemMenu: ItemMenuCategory;
    idRefresh?: number;
    onChangeItem?: (item: AccountingCategoryInfo) => void;
    onCallbackParentId?: (parentId: number) => void;
    listSelected?: (value: any[]) => void;
    filter?: any;
    setItemUpdate?: (value: AccountingCategoryInfo) => void
}
export const ItemListCategories = observer(
    ({ idRefresh, itemMenu, className, dataMenu, onChangeItem, onCallbackParentId, classNameHeight, listSelected, filter, setItemUpdate }: IProps) => {
        const [isFetchData, onFetchData] = useState(false)
        const [, forceUpdate] = useReducer(x => x + 1, 0);
        const internal_provider = useMemo(() => {
            if (itemMenu.parentId == undefined) return
            const p = new ListCategoryBillProvider()
            p.setFilter({ take: 100, parent_id: itemMenu.parentId })
            return p;
        }, [itemMenu.parentId])

        useEffect(() => {
            onFetchData(true)
            setTimeout(() => {
                onFetchData(false)
                forceUpdate()
            }, 1000)
        }, [])

        useEffect(() => {
            internal_provider && internal_provider.refreshData()
        }, [internal_provider])

        useEffect(() => {
            if (filter && internal_provider) {
                internal_provider.setFilter({ ...internal_provider.filter, query: filter.query, sort: filter.sort })
                internal_provider.refreshData()
            }
        }, [filter])

        useEffect(() => {
            internal_provider && internal_provider.refreshData()
        }, [idRefresh])

        return (
            <div className={classNames('w-full overflow-y-auto mt-2 border-r-[1px] border-gray-50 flex flex-col ' + classNameHeight)}>
                {!isFetchData && internal_provider?.data.map((item, index) => (
                    <ItemCategory key={index} item={item}
                        providers={internal_provider}
                        itemMenu={itemMenu} dataMenu={dataMenu}
                        onChangeItem={onChangeItem}
                        onCallbackParentId={onCallbackParentId}
                        listSelected={listSelected}
                        className={className}
                        setItemUpdate={setItemUpdate}
                    />
                ))}
                {isFetchData &&
                    <div className="h-[160px] flex flex-col justify-center items-center" >
                        <Loading />
                    </div>
                }
            </div>
        )
    }
)

interface IPropItems {
    item: AccountingCategoryInfo;
    itemMenu: ItemMenuAccountingCategory;
    onChangeItem?: (item: AccountingCategoryInfo) => void;
    onCallbackParentId?: (parentId: number) => void;
    listSelected?: (value: any[]) => void;
    dataMenu: any;
    className?: string;
    providers: ListCategoryBillProvider;
    setItemUpdate?: (value: AccountingCategoryInfo) => void;
}

export const ItemCategory = observer(({ item, itemMenu, dataMenu, onChangeItem, onCallbackParentId, listSelected, providers, className, setItemUpdate }: IPropItems) => {
    const [t, i18n, ready] = useTranslation('accountant', { keyPrefix: 'create_category' });
    const [showAction, setShowAction] = useState<boolean>(false);

    const onSelect = (item) => {
        itemMenu.activeId = item.id
        let index = dataMenu.data.findIndex((x) => x.parentId == item.parent_id)
        let dataSelect = dataMenu.data.slice(0, index + 1)
        dataSelect = [...dataSelect, { parentId: item.id, activeId: undefined, name: item.name }]
        dataMenu.setData(dataSelect)
    }

    const hideMenu = () => {
        setShowAction(false)
    }

    useEffect(() => {
        window.eventEmiter.on('hide_menu', hideMenu)
        return () => {
            window.eventEmiter.off('hide_menu', hideMenu)
        }
    }, [])

    const onUpdateItem = (item) => {
        let index = dataMenu.data.findIndex((x) => x.parentId == item.parent_id)
        let dataSelect = dataMenu.data.slice(0, index + 1)
        listSelected && listSelected(dataSelect)
        setItemUpdate && setItemUpdate(item)
        setShowAction(false)
    }

    const onDeleteItem = async () => {
        showLoading()
        let resApi = await providers?.deleteCategory(item.id);
        if (resApi.Status) {
            Toast(resApi.Message || "", 'success')
            await providers?.refreshData();
            setShowAction(false)
        } else {
            Toast(resApi.Message || "", 'error')
        }
        hideLoading()
    }

    const onUpdateStatusItem = async () => {
        let param = {
            status: item.status == 1 ? 0 : 1
        }
        if (providers) {
            showLoading()
            let resApi = await providers?.updateStatusCategory(item.id, param);
            if (resApi.Status) {
                Toast(resApi.Message || "", 'success')
                await providers?.refreshData();
            } else {
                Toast(resApi.Message || "", 'error')
            }
            hideLoading()
        }
    }

    return (
        <div className={classNames(`relative group2 w-full flex flex-row space-x-1 pl-4 items-center h-[40px] flex-none hover:bg-blue-50 ` + className,
            { 'bg-blue-50': item.id == itemMenu.activeId },
            // { 'bg-gray-50': item.is_active == 0 }
        )}>
            <button className='group2-hover:visible group2-focus-within:visible invisible'
                disabled={item.status == 0 ? true : false}
            >
                <IconBase icon='drag' size={16} color={Colors.gray[300]} />
            </button>
            <button
                onClick={() => {
                    onSelect(item)
                    onCallbackParentId && onCallbackParentId(item.id!)
                    onChangeItem && onChangeItem(item)
                }}
                onContextMenu={(e) => {
                    e.preventDefault()
                    window.eventEmiter.emit('hide_menu')
                    setShowAction(true)
                    // item.is_delete == 1 && window.eventEmiter.emit('hide_menu')
                    // item.is_delete == 1 && setShowAction(true)
                }}
                className={classNames(
                    `w-full flex flex-row items-center justify-between `
                )}
                type='button'
            >
                <span
                    className={classNames('text-md',
                        { 'text-blue-600': item.id == itemMenu.activeId },
                        { 'text-gray-500': item.status == 0 }
                    )}
                >
                    {item.name}
                </span>
                <div className={classNames('')}>
                    <IconBase icon='arrowright' color={Colors.gray[400]} size={'24px'} />
                </div>
            </button>

            {checkPermission(GroupCodeKey.category)?.find(x => x === PermissionShortKey.update) && showAction &&
                <div className='absolute w-[200px] flex flex-col bg-white shadow-lg right-0 top-[20px] z-10'>
                    <div className='w-full flex justify-between items-center p-3 hover:bg-gray-100'>
                        <div className="flex flex-row items-center space-x-2">
                            <IconBase icon='diamond-outline' color={Colors.black} size={'16'} />
                            <span className='text-lmd text-black'>{t('status')}</span>
                        </div>
                        <button
                            onClick={() => onUpdateStatusItem()}>
                            {item?.status === 1 ?
                                <IconBase icon='switchon' size={'20px'} color={Colors.blue[600]} />
                                :
                                <IconBase icon='switchoff' size={'20px'} color={Colors.gray[200]} />
                            }
                        </button>
                    </div>
                    <button className='w-full p-3 flex flex-row items-center space-x-2 hover:bg-gray-100'
                        onClick={() => onUpdateItem(item)}
                    >
                        <IconBase icon='edit-outline' color={Colors.black} size={'16'} />
                        <span className={classNames("text-lmd text-black",)}>{t('update')}</span>
                    </button>
                    <button
                        className='w-full p-3 flex flex-row items-center space-x-2 hover:bg-gray-100'
                        onClick={() => onDeleteItem()}
                    >
                        <IconBase icon='delete-outline' color={Colors.black} size={'16'} />
                        <span className='text-lmd text-black'>{t('delete')}</span>
                    </button>
                </div>
            }
        </div>
    );
})
