
import classNames from 'classnames'
import { ListCategoryBillProvider } from 'core-modules'
import { AccountingCategoryInfo, ItemMenuAccountingCategory } from 'core-server'
import { observer } from 'mobx-react'
import { useEffect, useMemo, useReducer, useState } from 'react'
import 'react-toastify/dist/ReactToastify.css'
import { Colors } from 'web-assets'
import { IconBase, Loading } from 'web-components'

interface IProps {
    className?: string
    classNameHeight?: string
    dataMenu: any
    itemMenu: ItemMenuAccountingCategory
    idRefresh?: number;
    onChangeItem?: (item: AccountingCategoryInfo) => void
    onCallbackParentId?: (parentId: number) => void
    listSelected?: (value: any[]) => void
    setItemUpdate?: (value: AccountingCategoryInfo) => void
    keySearch?: string | undefined
}
export const ItemListCategory = observer(
    ({ idRefresh, itemMenu, className, dataMenu, onChangeItem, onCallbackParentId, classNameHeight, listSelected, keySearch, setItemUpdate }: IProps) => {
        const [isFetchData, onFetchData] = useState(false)
        const [, forceUpdate] = useReducer(x => x + 1, 0);

        const internal_provider = useMemo(() => {
            if (itemMenu.parentId == undefined) return
            const p = new ListCategoryBillProvider()
            p.setFilter({ take: 100, parent_id: itemMenu.parentId })
            return p;
        }, [itemMenu.parentId])

        const onSelect = (item) => {
            itemMenu.activeId = item.id
            let index = dataMenu.data.findIndex((x) => x.parentId == item.parent_id)
            let dataSelect = dataMenu.data.slice(0, index + 1)
            dataSelect = [...dataSelect, { parentId: item.id, activeId: undefined, name: item.name }]
            dataMenu.setData(dataSelect)
            let nameList = dataSelect?.filter(x => x?.name);
            listSelected && listSelected(nameList)
        }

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
            if (keySearch && internal_provider) {
                internal_provider.setFilter({ ...internal_provider.filter, query: keySearch })
                internal_provider.refreshData()
            }
        }, [keySearch])

        return (
            <div className={classNames(' w-full overflow-y-auto mt-2 border-r-[1px] border-gray-50 flex flex-col ' + classNameHeight)}>
                {!isFetchData && internal_provider?.data.map((item, index) => (
                    <button
                        onClick={() => {
                            onSelect(item)
                            onCallbackParentId && onCallbackParentId(item.id)
                            onChangeItem && onChangeItem(item)
                        }}
                        key={index}
                        className={classNames(
                            `flex flex-row w-full h-[30px] flex-none hover:bg-gray-50 items-center justify-between ` + className,
                            { 'bg-blue-50': item.id == itemMenu.activeId }
                        )}
                        type='button'
                    >
                        <span
                            className={classNames('text-md', {
                                'text-blue-600': item.id == itemMenu.activeId
                            })}
                        >
                            {item.name}
                        </span>
                        <div className={classNames('', { hidden: item.number_children == 0 })}>
                            <IconBase icon='arrowright' color={Colors.gray[400]} size={'24px'} />
                        </div>
                    </button>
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
