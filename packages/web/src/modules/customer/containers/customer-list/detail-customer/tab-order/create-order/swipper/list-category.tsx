
import { CategoryInfo, ItemMenuCategory } from 'core-server'
import { observer, useLocalObservable } from 'mobx-react'
import { useEffect, useMemo, useState } from 'react'
import { SwiperStyleWapper } from 'web-components'
import { ItemListCategory } from './item-list-category'

interface IProps {
    onCallbackParentId?: (parentId: number) => void
    onChangeItem?: (id: number) => void
    className?: string
    classNameHeight?: string
    numberCol?: number
    idRefresh?: number;
    categorySelected?: CategoryInfo
    setLisCategory?: React.Dispatch<React.SetStateAction<ItemMenuCategory[]>>
    parent_id?: number
    listSelected?: (value: any[]) => void
    keySearch?: string | undefined
    dataMenuUpdate?: any[]
}
export const ListCategory = observer((props: IProps) => {
    const [category, setCategory] = useState<CategoryInfo>()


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
    }));

    useMemo(async () => {
        if (props.dataMenuUpdate && props.dataMenuUpdate.length > 0) {
            menu.setData(props.dataMenuUpdate)
        };
    }, [props.dataMenuUpdate])

    return (
        <div className='w-full flex flex-row space-x-0'>
            <SwiperStyleWapper
                className='w-full'
                slidesPerView={props.numberCol}
                navigation={true}
                allowSlideNext
                data={menu.data}
                renderItem={(item: ItemMenuCategory, index) => (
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
