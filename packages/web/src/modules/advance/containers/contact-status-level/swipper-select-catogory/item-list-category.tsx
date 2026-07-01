
import classNames from 'classnames'
import { useCreateContactStatusLevelSetContext } from 'core-modules'
import { ProductAPI, SelectCategoriesModel } from 'core-server'
import { observer } from 'mobx-react'
import { useMemo, useState } from 'react'
import 'react-toastify/dist/ReactToastify.css'
import { Colors } from 'web-assets'
import { CheckBox, IconBase, Loading } from 'web-components'

interface IProps {
    className?: string;
    classNameHeight?: string;
    dataMenu: any;
    itemMenu: SelectCategoriesModel;
    idRefresh?: number;
    onChangeItem?: (id: number) => void;
    onCallbackParentId?: (parentId: number) => void;
    listSelected?: (value: SelectCategoriesModel[]) => void;
    filter?: any;
    setItemUpdate?: (value: SelectCategoriesModel) => void
}

export const ItemListCategories = observer(
    ({ idRefresh, itemMenu, className, dataMenu, onChangeItem, onCallbackParentId, classNameHeight, listSelected, filter, setItemUpdate }: IProps) => {
        const [categories, setCategories] = useState<SelectCategoriesModel[]>([])
        const { data } = useCreateContactStatusLevelSetContext()
        const [dataProvider, setDatProvider] = useState<SelectCategoriesModel[]>([])
        const [isFetchData, onFetchData] = useState(false)

        useMemo(async () => {
            onFetchData(true)
            if (itemMenu.parent_id == undefined) return
            let res = await ProductAPI.listCategories(
                { take: 100, parent_id: itemMenu.parent_id, is_active: 1 }
            )
            if (res.Status) {
                let checkItemAlreadyExit = data.dataSwiperCategories.find(el => el.id == res.Data.data[0]?.id)
                if (!checkItemAlreadyExit) {
                    if (res.Data.data.length > 0 && res.Data.data[0]?.parent_id == 0) {
                        let findParent = data.dataSwiperCategories.find(el => el.id == res.Data.data[0]?.parent_id)
                        let newDataCategories = res.Data.data.map(el => {
                            let category = Object.assign(new SelectCategoriesModel(), el)
                            if (findParent) {
                                category.categories = [...findParent?.categories || [], findParent]
                            }
                            category.isCheck = false
                            return category
                        })
                        data.dataSwiperCategories = [...data.dataSwiperCategories || [], ...newDataCategories]
                    }
                    if (res.Data.data.length > 0 && res.Data.data[0]?.parent_id != 0) {
                        let findParent = data.listCategoryCheck.find(el => el.id == res.Data.data[0]?.parent_id)
                        let hasSibling = data.listCategoryCheck.some(x => x.parent_id == res.Data.data[0]?.parent_id)
                        let newDataCategories = res.Data.data.map(el => {
                            let category = Object.assign(new SelectCategoriesModel(), el)
                            if (findParent) {
                                category.categories = [...findParent?.categories || [], findParent]
                            }
                            category.isCheck = false

                            return category
                        })
                        if (findParent && !hasSibling) {
                            data.listCategoryCheck = [...data.listCategoryCheck || [], ...newDataCategories]
                        }
                        data.dataSwiperCategories = [...data.dataSwiperCategories || [], ...newDataCategories]
                    }
                }
            }
            onFetchData(false)
        }, [itemMenu.parent_id])

        // useEffect(() => {
        //     // if (data.listCategoryCheck.length > 0) {
        //     data.dataSwiperCategories = data.dataSwiperCategories.map(el => {
        //         if (data.listCategoryCheck.some(x => x.id == el.id)) {
        //             el.isCheck = true
        //         }
        //         return el
        //     })

        // }, [data.listCategoryCheck])

        return (
            <div className={classNames('w-full h-[160px] overflow-y-auto border-r-[1px] border-gray-50 flex flex-col ' + classNameHeight)}>
                {!isFetchData && data.dataSwiperCategories.filter(el => el?.parent_id == itemMenu.parent_id).map((item, index) => (
                    <ItemCategory
                        key={index}
                        item={item}
                        itemMenu={itemMenu}
                        dataMenu={dataMenu}
                        className={className}
                        listSelected={listSelected}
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
    item: SelectCategoriesModel;
    itemMenu: SelectCategoriesModel;
    dataMenu: any;
    className?: string;
    listSelected?: (value: SelectCategoriesModel[]) => void;
}

export const ItemCategory = observer(({ item, itemMenu, dataMenu, className }: IPropItems) => {
    const { data } = useCreateContactStatusLevelSetContext();

    const onSelect = (obj) => {
        itemMenu.activeId = obj.id
        let index = dataMenu.data.findIndex((x) => x.parent_id == obj.parent_id)
        let dataSelect = dataMenu.data.slice(0, index + 1)
        let itemSelect = Object.assign(new SelectCategoriesModel(), obj)
        itemSelect.parent_id = obj.id
        itemSelect.activeId = undefined
        itemSelect.name = obj.name
        dataSelect = [...dataSelect, itemSelect]
        data.categoriesActive = [...dataSelect]
        dataMenu.setData(dataSelect)
    }

    const updateParentAndParentOfParent = (currentCategory: SelectCategoriesModel, isCheck): void => {
        const parent = data.dataSwiperCategories.find(el => el.id === currentCategory.parent_id);
        let allSiblingInclude = data.dataSwiperCategories.filter(el => el.parent_id == currentCategory.parent_id).every(el => data.listCategoryCheck.includes(el))
        let hasSomeBilingCheck = data.listCategoryCheck.some(el => el.parent_id == currentCategory.parent_id)
        // debugger
        if (parent) {
            let check: any = isCheck
            if (hasSomeBilingCheck) {
                check = true
            }
            if (check) {
                let parentExit = data.listCategoryCheck.includes(parent)
                if (parentExit && allSiblingInclude) {
                    // data.listCategoryCheck = data.listCategoryCheck.filter(el => el.id == parent.id)
                }
                if (parentExit && !allSiblingInclude) {

                }
                if (!parentExit) {
                    data.listCategoryCheck.push(parent)
                }
            }
            if (!check) {
                data.listCategoryCheck = data.listCategoryCheck.filter(el => el.id != parent.id)
            }
            updateParentAndParentOfParent(parent, isCheck);

        }
    };

    const addCategoryToList = (category: SelectCategoriesModel, isCheck: boolean): void => {
        // category.isCheck = isCheck
        // debugger
        if (isCheck) {
            data.listCategoryCheck.push(category)
        }
        if (!isCheck) {
            data.listCategoryCheck = data.listCategoryCheck.filter(el => el.id != category.id)
        }
        let hasParent = data.dataSwiperCategories.find(el => el.id == category.parent_id)
        let hasChild = data.dataSwiperCategories.find(el => el.parent_id == category.id)
        // let hasSomeBilingCheck = data.dataSwiperCategories.filter(el => el.parent_id == category.parent_id).find(el => el.isCheck == true)
        let hasSomeBilingCheck = data.listCategoryCheck.some(el => el.parent_id == category.parent_id)

        if (hasChild) {
            data.dataSwiperCategories.forEach(item => {
                if (item.parent_id == category.id) {
                    addCategoryToList(item, isCheck)
                }
            })
        }
        if (hasParent) {
            if (hasSomeBilingCheck) {
                updateParentAndParentOfParent(category, true);
            } else {
                updateParentAndParentOfParent(category, false);
            }
        }
    };


    return (
        <div className={classNames(`w-full flex flex-row space-x-1 pl-4 items-center h-[32px] flex-none hover:bg-blue-50 ` + className,
            { 'bg-blue-50': item.id == itemMenu.activeId },
        )}>
            <button
                onClick={() => {
                    onSelect(item)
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

                <div className="flex flex-row items-center justify-center">
                    {data.isOnlyApplyWithCategory && <button
                        onClick={(e) => e.stopPropagation()}
                    >
                        <CheckBox
                            primary
                            size='xs'
                            checked={data.listCategoryCheck.some(el => el.id == item.id)}
                            onChange={(v, e) => {
                                e.stopPropagation()
                                addCategoryToList(item, !data.listCategoryCheck.some(el => el.id == item.id))
                            }}
                        />
                    </button>}
                    <IconBase icon='arrowright' color={Colors.gray[400]} size={'24px'} />
                </div>
            </button>
        </div>
    );
})
