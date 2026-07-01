import { runInAction } from "mobx";
import { observer } from "mobx-react";
import React, { useContext, useEffect, useState } from "react";
import { isArrayOrEmty } from "../../../based/common";
import { AddvanceSettingAPI, DataContactStatusLevelModel, LeadLevelStatusHandleModel, LevelStatusMetaData, ROOT_PARENT_ID, SelectCategoriesModel } from '../../../based/servers';
import { ResponseUseCase } from '../../../models';
import { ContactLevelStatusContextType } from "./contact-status-level-context";

export const CreateContactStatusLevelSetContext = React.createContext<CreateContactStatusLevelSetContextType>({
    data: new DataContactStatusLevelModel(),
    onCreateNewLevelSet: () => new Promise<any>(() => { }),
    onUpdateLevelSet: () => new Promise<any>(() => { }),
    onCreateLevel: (value) => new Promise<any>(() => { }),
    onUpdateLevel: (value) => new Promise<any>(() => { }),
    getListLevel: () => new Promise<any>(() => { }),
    onRefreshLevelList: () => new Promise<any>(() => { }),
    onClear: () => { },
    initData: (ContactStatusLevelSetUpdate: any) => { " " },
})

export type CreateContactStatusLevelSetContextType = {
    data: DataContactStatusLevelModel
    onCreateLevel: (value) => Promise<ResponseUseCase<any>>;
    onUpdateLevel: (value) => Promise<ResponseUseCase<any>>;
    onCreateNewLevelSet: () => Promise<ResponseUseCase<any>>;
    onUpdateLevelSet: () => Promise<ResponseUseCase<any>>;
    getListLevel: () => Promise<ResponseUseCase<any>>;
    onRefreshLevelList: () => Promise<any>;
    onClear: () => void
    initData: (ContactStatusLevelSetUpdate: any) => void
}

export function useCreateContactStatusLevelSetContext(): CreateContactStatusLevelSetContextType {
    return useContext(CreateContactStatusLevelSetContext)
}

interface IProps {
    children: React.ReactNode
    context: any
}

export const CreateContactStatusLevelSetProvider = observer(({ children, context }: IProps) => {
    const zoomUsValue = useProviderCreateStaffContext(context)
    return <CreateContactStatusLevelSetContext.Provider value={zoomUsValue}>{children}</CreateContactStatusLevelSetContext.Provider>
})

function useProviderCreateStaffContext(context): CreateContactStatusLevelSetContextType {
    const { isCreate, setCreate, itemUpdate, setItemUpdate } = useContext(context) as ContactLevelStatusContextType
    const [data, setData] = useState<DataContactStatusLevelModel>(new DataContactStatusLevelModel())

    const initData = async (dataInit) => {
        try {
            let resDetail = dataInit;
            if (!dataInit)
                resDetail = await getDetailLevelSet(data.id)
            if (resDetail) {
                data.id = resDetail.id
                data.level_set_name = resDetail.name
                data.isActive = resDetail.is_active
                data.product_select = resDetail.product_ids ? resDetail.product_ids : []
                data.levels = []
                data.listCategoryCheck = []

                if (resDetail.product_ids && resDetail.product_ids.length > 0) {
                    data.isOnlyApplyWithCategory = false
                }
                if (resDetail.category_ids && resDetail.category_ids.length > 0) {
                    data.isOnlyApplyWithCategory = true
                }

                data.categoriesActive = [{ parent_id: 0, activeId: undefined, name: "", isCheck: false }]

                if (resDetail.product_ids && resDetail.product_ids.length > 0) {
                    let thefirstProductSelect = resDetail.product_ids[0]
                    for (let x = 0; x < thefirstProductSelect.categories.length; x++) {
                        if (x == 0) {
                            data.categoriesActive[0].activeId = thefirstProductSelect.categories[x]?.id
                        }
                        let newObject = thefirstProductSelect.categories[x]
                        newObject.parent_id = newObject.id
                        newObject.activeId = thefirstProductSelect.categories[x + 1]?.id
                        data.categoriesActive.push(newObject)
                    }
                }

                if (resDetail.category_ids && resDetail.category_ids.length > 0) {
                    let theFirtCategorySelect = resDetail.category_ids[0]
                    for (let x = 0; x < theFirtCategorySelect.categories.length; x++) {
                        if (x == 0) {
                            data.categoriesActive[0].activeId = theFirtCategorySelect.categories[x]?.id
                        }
                        let newObject = theFirtCategorySelect.categories[x]
                        newObject.parent_id = newObject.id
                        newObject.activeId = resDetail.category_ids[x + 1]?.id
                        data.categoriesActive.push(newObject)
                    }
                }

                if (resDetail.category_ids && resDetail.category_ids.length > 0) {
                    let hashmap = new Map<number, SelectCategoriesModel>()
                    resDetail.category_ids.forEach((child: SelectCategoriesModel) => {
                        if (!hashmap.has(child.id!)) {
                            hashmap.set(child.id!, { ...child, isCheck: true })
                        }
                        child.categories?.forEach((parent: SelectCategoriesModel) => {
                            if (!hashmap.has(parent.id!)) {
                                hashmap.set(parent.id!, { ...parent, isCheck: true })
                            }
                        })
                    });
                    data.listCategoryCheck = Array.from(hashmap.values());
                }

                if (resDetail.levels && resDetail.levels.length > 0) {
                    let dataMaping = resDetail.levels?.map(level => {
                        let newLevel = Object.assign(new LeadLevelStatusHandleModel(), level)
                        newLevel.lead_level_group_id = data.id
                        if (isArrayOrEmty(level.meta_data)) {
                            newLevel.meta_data = new LevelStatusMetaData()

                        } else {
                            let metaData = new LevelStatusMetaData()
                            metaData.test_success_level = isArrayOrEmty(level.meta_data.test_success_level) ? undefined : level.meta_data.test_success_level
                            metaData.test_not_engaged_level = isArrayOrEmty(level.meta_data.test_not_engaged_level) ? undefined : level.meta_data.test_not_engaged_level
                            metaData.test_cancel_level = isArrayOrEmty(level.meta_data.test_cancel_level) ? undefined : level.meta_data.test_cancel_level
                            metaData.paid_percent = isArrayOrEmty(level.meta_data.paid_percent) ? undefined : level.meta_data.paid_percent
                            newLevel.meta_data = metaData
                        }
                        return newLevel
                    })

                    data.levels = dataMaping.filter(el => el.lead_level_parent_id == null).sort((a, b) => a.sort_order - b.sort_order)
                    data.levels = data.levels.map(el => {
                        dataMaping.forEach(element => {
                            if (el.id == element.lead_level_parent_id) {
                                el.subLevel.push(element)
                            }
                        });
                        if (el.subLevel && el.subLevel.length > 0) {
                            el.subLevel.sort((a, b) => a.sort_order! - b?.sort_order!)
                        }
                        return el
                    })
                }
            }
        } catch (error) {
            console.log(error, "error")
        }
    }

    const onRefreshLevelList = async () => {
        await getListLevel()
    }

    const onClear = () => {
        setCreate(false)
        setData(new DataContactStatusLevelModel())
    }

    function groupLeadLevels(levels: LeadLevelStatusHandleModel[]): LeadLevelStatusHandleModel[] {
        const leadParent = levels.filter(el => Boolean(el.lead_level_parent_id) == false)

        levels.forEach((level) => {
            let newLevel = Object.assign(new LeadLevelStatusHandleModel(), level)
            let findParent = leadParent.find(el => el.id == level.lead_level_parent_id)
            if (findParent) {
                findParent.subLevel?.push(newLevel)
            }
        });

        return leadParent
    }

    const getListLevel = async () => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: undefined
        }

        let resApi = await AddvanceSettingAPI.getLeadLevelStatus()
        if (resApi.Status) {
            res.status = true
            data.levels = groupLeadLevels(resApi.Data.data)
        }
        return res
    }

    const addLevelToLevelSet = (newLevel: LeadLevelStatusHandleModel) => {
        let levelMaping = Object.assign(new LeadLevelStatusHandleModel(), newLevel)
        levelMaping.meta_data = new LevelStatusMetaData()

        if (newLevel.lead_level_parent_id) {
            data.levels = data.levels.map(el => {
                if (el.id == newLevel.lead_level_parent_id) {
                    el.subLevel?.push(levelMaping)
                }
                return el
            })
        }
        if (!newLevel.lead_level_parent_id) {
            data.levels.push(levelMaping)
        }
    }

    const onUpdateLevel = async (level: LeadLevelStatusHandleModel): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: undefined
        }
        if (level?.id) {
            let params = {
                "name": level.name,
                "description": level.description,
                "short_name": level.short_name,
                "is_default": level.is_default,
                "lead_level_parent_id": level.lead_level_parent_id == ROOT_PARENT_ID ? undefined : level.lead_level_parent_id,
                "lead_level_group_id": data.id,
                "is_crossing_close_able": level.is_crossing_close_able,
                "is_able_to_close_deal": level.is_able_to_close_deal,
                "is_order_deposit_able": level.is_order_deposit_able,
                "is_customer_convert_able": level.is_customer_convert_able,
                "is_dead_lead": level.is_dead_lead,
                "is_jumped_level": level.is_jumped_level,
                "is_test": level.is_test,
                "alias": level.alias,
                "sort_order": level.sort_order,
                "meta_data": level.meta_data ? level.meta_data : null
            }
            let resApi = await AddvanceSettingAPI.updateLeadLevelStatus(level?.id, params)
            if (resApi.Status) {
                res.status = true
                res.message = resApi.Message
            } else {
                res.status = false
                res.message = resApi.Message
            }
        }
        return res
    }

    const onCreateLevel = async (level: LeadLevelStatusHandleModel): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: undefined
        }
        let params: any = {
            name: level.name,
            description: level.description,
            short_name: level.short_name,
            is_default: 0,
            lead_level_parent_id: level.lead_level_parent_id == ROOT_PARENT_ID ? undefined : level.lead_level_parent_id,
            lead_level_group_id: data.id,
            is_crossing_close_able: level.is_crossing_close_able,
            is_able_to_close_deal: level.is_able_to_close_deal,
            is_order_deposit_able: level.is_order_deposit_able,
            is_customer_convert_able: level.is_customer_convert_able,
            is_dead_lead: level.is_dead_lead,
            is_jumped_level: level.is_jumped_level,
            is_test: level.is_test,
            alias: level.alias,
            meta_data: level.meta_data ? level.meta_data : null,
            sort_order: 0
        }
        if (data.levels && data.levels.length == 0) {
            params.is_default = 1
        }
        if (data.levels && data.levels.length > 0) {
            params.is_default = 0
        }
        if (data.levels.flatMap(el => el.subLevel).length > 0) {
            params.is_default = 0
        }

        if (Boolean(level.lead_level_parent_id)) {
            let levelParent = data.levels.find(el => el.id == level.lead_level_parent_id)
            if (levelParent && levelParent.subLevel.length == 0) {
                params.sort_order = 0
            }
            if (levelParent && levelParent.subLevel.length > 0) {
                params.sort_order = levelParent.subLevel.length
            }
        } else {
            if (data.levels.length == 0) {
                params.sort_order = 0
            }
            if (data.levels.length > 0) {
                params.sort_order = data.levels.length
            }
        }

        let resApi = await AddvanceSettingAPI.createLeadLevelStatus(params)
        if (resApi.Status) {
            res.status = true
            res.message = resApi.Message
            addLevelToLevelSet(resApi.Data.data)
        } else {
            res.status = false
            res.message = resApi.Message
        }
        return res
    }

    const onCreateNewLevelSet = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: undefined
        }

        let params: any = {
            name: data.level_set_name,
            is_active: data.isActive,
            discription: data.discription,
            levels: data.flatLevel.map((el, index) => {
                return {
                    id: el.id,
                    name: el.name,
                    description: el.description,
                    short_name: el.short_name,
                    alias: el.alias,
                    is_default: el.is_default,
                    is_crossing_close_able: el.is_crossing_close_able,
                    is_able_to_close_deal: el.is_able_to_close_deal,
                    is_order_deposit_able: el.is_order_deposit_able,
                    is_customer_convert_able: el.is_customer_convert_able,
                    is_dead_lead: el.is_dead_lead,
                    is_jumped_level: el.is_jumped_level,
                    is_test: el.is_test,
                    sort_order: index,
                    meta_data: {
                        test_success_level: el.meta_data.test_success_level,
                        test_not_engaged_level: el.meta_data.test_not_engaged_level,
                        test_cancel_level: el.meta_data.test_cancel_level,
                        paid_percent: el.meta_data.paid_percent
                    }
                }
            })
        }
        if (data.isOnlyApplyWithCategory) {
            params.category_ids = data.categories_select.map(el => {
                return {
                    id: el.id,
                    name: el.name,
                    parent_id: el.parent_id,
                    code: el.code,
                    is_active: el.is_active,
                    categories: el.categories?.map(item => {
                        return {
                            id: item.id,
                            name: item.name,
                            parent_id: item.parent_id,
                            code: item.code,
                        }
                    })
                }
            })
            params.product_ids = []
        }
        if (!data.isOnlyApplyWithCategory) {
            params.product_ids = data.product_select.map(el => {
                return {
                    id: el.id,
                    name: el.name,
                    categories: el.categories,
                }
            })
            params.category_ids = []
        }

        let resApi = await AddvanceSettingAPI.createLevelSet(params)
        if (resApi.Status) {
            res.status = true
            res.message = resApi.Message
            onClear()
        } else {
            res.status = false
            res.message = resApi.Message
        }
        return res
    }

    const onUpdateLevelSet = async () => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: undefined
        }
        if (data?.id) {
            let params: any = {
                name: data.level_set_name,
                is_active: data.isActive,
                discription: data.discription,
                levels: data.flatLevel.map((el, index) => {
                    return {
                        id: el.id,
                        name: el.name,
                        description: el.description,
                        short_name: el.short_name,
                        alias: el.alias,
                        is_default: el.is_default,
                        lead_level_parent_id: el.lead_level_parent_id,
                        lead_level_group_id: data.id,
                        is_crossing_close_able: el.is_crossing_close_able,
                        is_able_to_close_deal: el.is_able_to_close_deal,
                        is_order_deposit_able: el.is_order_deposit_able,
                        is_customer_convert_able: el.is_customer_convert_able,
                        is_dead_lead: el.is_dead_lead,
                        is_jumped_level: el.is_jumped_level,
                        is_test: el.is_test,
                        sort_order: index,
                        meta_data: {
                            test_success_level: el.meta_data.test_success_level,
                            test_not_engaged_level: el.meta_data.test_not_engaged_level,
                            test_cancel_level: el.meta_data.test_cancel_level,
                            paid_percent: el.meta_data.paid_percent
                        }
                    }
                })
            }
            if (data.isOnlyApplyWithCategory) {
                params.category_ids = data.categories_select.map(el => {
                    return {
                        id: el.id,
                        name: el.name,
                        parent_id: el.parent_id,
                        code: el.code,
                        is_active: el.is_active,
                        categories: el.categories
                    }
                })
                params.product_ids = []
            }
            if (!data.isOnlyApplyWithCategory) {
                params.product_ids = data.product_select.map(el => {
                    return {
                        id: el.id,
                        name: el.name,
                        categories: el.categories,
                    }
                })
                params.category_ids = []
            }

            let resApi = await AddvanceSettingAPI.updateLevelSet(data!.id, params)
            if (resApi.Status) {
                res.status = true
                res.message = resApi.Message
                onClear()
            } else {
                res.status = false
                res.message = resApi.Message
            }
        }
        return res
    }

    const getDetailLevelSet = async (id) => {
        let resApi = await AddvanceSettingAPI.getDetailLevelSet(id)
        if (resApi.Status) {
            return resApi.Data.data
        }
    }

    const openDetailLevelSet = (item) => {
        runInAction(() => {
            data.id = item.id;
            initData(undefined);
        })
    }


    useEffect(() => {
        if (isCreate) {
            if (itemUpdate) {
                openDetailLevelSet(itemUpdate);
            }
        } else {
            setItemUpdate(undefined);
        }
    }, [isCreate, itemUpdate])


    return {

        onCreateNewLevelSet: onCreateNewLevelSet,
        onUpdateLevelSet: onUpdateLevelSet,
        data: data,
        onClear: onClear,
        initData: initData,
        onCreateLevel: onCreateLevel,
        onUpdateLevel: onUpdateLevel,
        getListLevel: getListLevel,
        onRefreshLevelList: onRefreshLevelList
    }
}

