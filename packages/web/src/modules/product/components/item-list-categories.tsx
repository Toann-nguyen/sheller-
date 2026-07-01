
import classNames from 'classnames'
import { GroupCodeKey, PermissionShortKey, checkPermission } from 'core-common'
import { ListCategoryProvider } from 'core-modules'
import { CategoryInfo, ItemMenuCategory } from 'core-server'
import { observer } from 'mobx-react'
import { useEffect, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import 'react-toastify/dist/ReactToastify.css'
import { Colors } from 'web-assets'
import { IconBase } from 'web-components'

interface IProps {
    className?: string;
    classNameHeight?: string;
    dataMenu: any;
    itemMenu: ItemMenuCategory;
    idRefresh?: number;
    onChangeItem?: (id: number) => void;
    onCallbackParentId?: (parentId: number) => void;
    listSelected?: (value: any[]) => void;
    filter?: any;
    setItemUpdate?: (value: CategoryInfo) => void
}
export const ItemListCategories = observer(
    ({ idRefresh, itemMenu, className, dataMenu, onChangeItem, onCallbackParentId, classNameHeight, listSelected, filter, setItemUpdate }: IProps) => {
        const internal_provider = useMemo(() => {
            if (itemMenu.parentId == undefined) return
            const p = new ListCategoryProvider()
            p.setFilter({ take: 100, parent_id: itemMenu.parentId })
            return p;
        }, [itemMenu.parentId])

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

        const onUpdateStatusItem = async (item) => {
            let param = {
                is_active: item.is_active == 1 ? 0 : 1
            }
            if (internal_provider) {
                await internal_provider.updateStatusCategory(item.id, param);
                await internal_provider.refreshData();
            }
        }

        return (
            <div className={classNames('w-full overflow-y-auto mt-2 border-r-[1px] border-gray-50 flex flex-col ' + classNameHeight)}>
                {internal_provider?.data.map((item, index) => (
                    <ItemCategory key={index} item={item}
                        itemMenu={itemMenu} dataMenu={dataMenu}
                        onChangeItem={onChangeItem}
                        onCallbackParentId={onCallbackParentId}
                        listSelected={listSelected}
                        className={className}
                        setItemUpdate={setItemUpdate}
                        onUpdateStatusItem={() => onUpdateStatusItem(item)}
                    />
                ))}
            </div>
        )
    }
)

interface IPropItems {
    item: CategoryInfo;
    itemMenu: ItemMenuCategory;
    onChangeItem?: (id: number) => void;
    onCallbackParentId?: (parentId: number) => void;
    listSelected?: (value: any[]) => void;
    dataMenu: any;
    className?: string;
    setItemUpdate?: (value: CategoryInfo) => void;
    onUpdateStatusItem
}

export const ItemCategory = observer(({ item, itemMenu, dataMenu, onChangeItem, onCallbackParentId, listSelected, className, setItemUpdate, onUpdateStatusItem }: IPropItems) => {
    const [t, i18n, ready] = useTranslation('category');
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

    return (
        <div className={classNames(`relative group2 w-full flex flex-row space-x-1 pl-4 items-center h-[40px] flex-none hover:bg-blue-50 ` + className,
            { 'bg-blue-50': item.id == itemMenu.activeId },
            // { 'bg-gray-50': item.is_active == 0 }
        )}>
            <button className='group2-hover:visible group2-focus-within:visible invisible'
                disabled={item.is_active == 0 ? true : false}
            >
                <IconBase icon='drag' size={16} color={Colors.gray[300]} />
            </button>
            <button
                onClick={() => {
                    onSelect(item)
                    onCallbackParentId && onCallbackParentId(item.id!)
                    onChangeItem && onChangeItem(item.id!)
                }}
                onContextMenu={(e) => {
                    e.preventDefault()
                    window.eventEmiter.emit('hide_menu')
                    setShowAction(true)
                }}
                className={classNames(
                    `w-full flex flex-row items-center justify-between `
                )}
                type='button'
            >
                <span
                    className={classNames('text-md',
                        { 'text-blue-600': item.id == itemMenu.activeId },
                        { 'text-gray-500': item.is_active == 0 }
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
                        <button onClick={() => onUpdateStatusItem()}>
                            {item?.is_active === 1 ?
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
                        <span className='text-lmd text-black'>{t('update')}</span>
                    </button>
                </div>
            }
        </div>
    );
})
