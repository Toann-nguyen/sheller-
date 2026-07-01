
import { SelectCategoriesModel } from 'core-server'
import { observer, useLocalObservable } from 'mobx-react'
import { useEffect } from 'react'
import { SwiperStyleWapper } from 'web-components'
import { ItemListCategories } from './item-list-category'
interface IProps {
    onCallbackParentId?: (parentId: number) => void
    onChangeItem?: (id: number) => void
    className?: string
    classNameHeight?: string
    numberCol?: number
    idRefresh?: number;
    parent_id?: number
    dataMenu?: SelectCategoriesModel[]
    listSelected?: (value: SelectCategoriesModel[]) => void
}
export const SwipperSelectCatogory = observer((props: IProps) => {

    useEffect(() => {
        if (props.dataMenu && props.dataMenu?.length > 0) {
            menu.setData([...props.dataMenu])
        }
    }, [props.dataMenu])

    let menu = useLocalObservable(() => ({
        data: [{ parent_id: 0, activeId: undefined, name: "" }] as SelectCategoriesModel[],
        setData(data: SelectCategoriesModel[]) {
            this.data = data
        }
    }))

    return (
        <div className='w-full flex flex-col border border-gray-100' >
            <SwiperStyleWapper
                swiperClassName='w-full'
                className='w-full'
                slidesPerView={4}
                navigation={true}
                allowSlideNext
                data={menu.data}
                renderItem={(item, index) => (
                    <ItemListCategories
                        key={index}
                        onCallbackParentId={props.onCallbackParentId}
                        className={props.className}
                        classNameHeight={props.classNameHeight}
                        onChangeItem={props.onChangeItem}
                        dataMenu={menu}
                        itemMenu={item}
                        idRefresh={props.idRefresh}
                        listSelected={props.listSelected}
                    />
                )}
            />
        </div>
    )
})
