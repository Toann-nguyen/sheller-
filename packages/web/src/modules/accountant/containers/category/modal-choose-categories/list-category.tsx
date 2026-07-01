
import { AccountingCategoryInfo, ItemMenuAccountingCategory } from 'core-server'
import { observer, useLocalObservable } from 'mobx-react'
import { useEffect, useMemo, useState } from 'react'
import { SwiperStyleWapper } from 'web-components'
import { ItemListCategory } from './item-list-category'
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
    keySearch?: string | undefined
    dataMenuUpdate?: any[]
}
export const ListCategory = observer((props: IProps) => {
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
        data: props.dataMenuUpdate ? props.dataMenuUpdate : [{ parentId: props.parent_id ? undefined : 0, activeId: undefined, name: undefined }] as ItemMenuAccountingCategory[],
        setData(data: ItemMenuAccountingCategory[]) {
            this.data = data
        }
    }));

    return (
        <div className='w-full flex flex-row space-x-0'>
            <SwiperStyleWapper
                className='w-full'
                slidesPerView={props.numberCol}
                navigation={true}
                allowSlideNext
                data={menu.data}
                renderItem={(item: ItemMenuAccountingCategory, index) => (
                    <ItemListCategory
                        key={index}
                        className={props.className}
                        onCallbackParentId={props.onCallbackParentId}
                        classNameHeight={props.classNameHeight}
                        onChangeItem={props.onChangeItem}
                        dataMenu={menu}
                        itemMenu={item}
                        idRefresh={props.idRefresh}
                        listSelected={props.listSelected}
                        keySearch={props.keySearch}
                    />
                )}
            />
        </div>
    )
})
