
import classNames from 'classnames'
import { ListCategoryProvider } from 'core-modules'
import { ItemMenuCategory } from 'core-server'
import { observer } from 'mobx-react'
import { useEffect, useMemo } from 'react'
import 'react-toastify/dist/ReactToastify.css'
import { Colors } from 'web-assets'
import { IconBase } from 'web-components'

interface IProps {
    className?: string
    classNameHeight?: string
    dataMenu: any
    itemMenu: ItemMenuCategory
    idRefresh?: number;
    onChangeItem?: (id: number) => void
    onCallbackParentId?: (parentId: number) => void
    listSelected?: (value: any[]) => void
    keySearch?: string | undefined
}
export const ItemListCategory = observer(
    ({ idRefresh, itemMenu, className, dataMenu, onChangeItem, onCallbackParentId, classNameHeight, listSelected, keySearch }: IProps) => {
        const internal_provider = useMemo(() => {
            if (itemMenu.parentId == undefined) return
            const p = new ListCategoryProvider()
            p.setFilter({ take: 100, parent_id: itemMenu.parentId })
            return p;
        }, [itemMenu.parentId])

        const onSelect = (item) => {
            // itemMenu.activeId = item.id
            // let index = dataMenu.data.findIndex((x) => x.parentId == item.parent_id)
            // let dataSelect = dataMenu.data.slice(0, index + 1)
            // dataSelect = [...dataSelect, { parentId: item.id, activeId: undefined, id: item.id, name: item.name }]
            // dataMenu.setData(dataSelect)
            // listSelected && listSelected(dataSelect)
            if (itemMenu.activeId == item.id) {
                let index = dataMenu.data.findIndex((x) => x.parentId == item.parent_id)
                let dataSelect = dataMenu.data.slice(0, index + 1)
                dataMenu.setData(dataSelect)
                let theLastItem = dataSelect[dataSelect.length - 1]
                theLastItem.activeId = undefined
                listSelected && listSelected(dataSelect)
                return
            }
            itemMenu.activeId = item.id
            let index = dataMenu.data.findIndex((x) => x.parentId == item.parent_id)
            let dataSelect = dataMenu.data.slice(0, index + 1)
            dataSelect = [...dataSelect, { parentId: item.id, activeId: undefined, id: item.id, name: item.name }]
            dataMenu.setData(dataSelect)
            listSelected && listSelected(dataSelect)
        }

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
                {internal_provider?.data.map((item, index) => (
                    <button
                        onClick={() => {
                            onSelect(item)
                            onCallbackParentId && onCallbackParentId(item.id)
                            onChangeItem && onChangeItem(item.id)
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
            </div>
        )
    }
)
