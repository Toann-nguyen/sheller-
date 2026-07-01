
import { AccountingCategoryInfo, ItemMenuCategory } from 'core-server'
import { observer, useLocalObservable } from 'mobx-react'
import { useEffect, useMemo, useState } from 'react'
import { SwiperStyleWapper } from 'web-components'
import { ItemListCategories } from '../../components/category/item-list-categories'
interface IProps {
    onCallbackParentId?: (parentId: number) => void
    onChangeItem?: (item: AccountingCategoryInfo) => void
    className?: string
    classNameHeight?: string
    numberCol?: number
    idRefresh?: number;
    categorySelected?: AccountingCategoryInfo
    parent_id?: number
    listSelected?: (value: any[]) => void
    filter?: any;
    setItemUpdate?: (value: AccountingCategoryInfo) => void
}
export const ListCategoriesContainer = observer((props: IProps) => {
    const [category, setCategory] = useState<AccountingCategoryInfo>()
    useMemo(async () => {
        if (!props.categorySelected) return
        setCategory(props.categorySelected)
    }, [props.categorySelected])

    useEffect(() => {
        if (!category) return;
        menu.data = menu.data.slice(0, 1)
        menu.data[menu.data.length - 1].activeId = category?.id
        menu.data = [...menu.data, { parentId: category?.id, activeId: undefined, name: category.name }]
        menu.setData(menu.data)
    }, [category])

    let menu = useLocalObservable(() => ({
        data: [{ parentId: props.parent_id ? undefined : 0, activeId: undefined, name: undefined }] as ItemMenuCategory[],
        setData(data: ItemMenuCategory[]) {
            this.data = data
        }
    }))

    return (
        <div className='w-full flex flex-row space-x-0' onClick={() => {
            window.eventEmiter.emit('hide_menu')
        }}>
            <SwiperStyleWapper
                className='w-full'
                slidesPerView={props.numberCol}
                navigation={true}
                allowSlideNext
                data={menu.data}
                renderItem={(item, index) => (
                    <ItemListCategories
                        key={index}
                        className={props.className}
                        onCallbackParentId={props.onCallbackParentId}
                        classNameHeight={props.classNameHeight}
                        onChangeItem={props.onChangeItem}
                        dataMenu={menu}
                        itemMenu={item}
                        idRefresh={props.idRefresh}
                        listSelected={props.listSelected}
                        filter={props.filter}
                        setItemUpdate={props.setItemUpdate}
                    />
                )}
            />
        </div>
    )
})
