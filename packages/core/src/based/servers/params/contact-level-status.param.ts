import { makeObservable, observable } from "mobx";
import { Category } from "../../../models";
import { IProduct } from "./product.param";

export enum CONTACT_LEVEL_STATUS {
    DEFAULT = "1",
    CROSS_CHECK = "2",
    SELLING = "3",
    DEPOSIT = "4",
    CUSTOMER = "5",
    CONTACT = "6",
    PASS = "7",
    CHECK = "8",

}

export const ROOT_PARENT_ID = -1

export class LevelStatusMetaData {
    @observable test_success_level?: string
    @observable test_not_engaged_level?: string
    @observable test_cancel_level?: string
    @observable paid_percent?: string
    constructor() {
        makeObservable(this)
    }
}

export class StatusLevelAcion {
    @observable keySelectted?: string = ""
    @observable isActive: boolean = false
    @observable selling_percentage?: string
    @observable checking_action?: LevelStatusMetaData = new LevelStatusMetaData()

    constructor() {
        makeObservable(this)
    }
}

export class LeadLevelStatusHandleModel {
    @observable id?: number
    @observable name?: string = ""
    @observable description?: string = ""
    @observable short_name?: string = ""
    @observable alias?: string = ""
    @observable sort_order?: number = undefined
    @observable lead_level_group_id?: number = undefined
    @observable lead_level_parent_id?: number = undefined
    @observable is_default: number = 0
    @observable is_crossing_close_able: number = 0
    @observable is_able_to_close_deal: number = 0
    @observable is_order_deposit_able: number = 0
    @observable is_customer_convert_able: number = 0
    @observable is_dead_lead: number = 0
    @observable is_jumped_level: number = 0
    @observable is_test: number = 0
    @observable subLevel: LeadLevelStatusHandleModel[] = []
    @observable meta_data: LevelStatusMetaData = new LevelStatusMetaData()
    constructor() {
        makeObservable(this)
    }
}

export class SelectCategoriesModel extends Category {
    categories?: SelectCategoriesModel[] = []
    @observable code?: string
    @observable isCheck: boolean = false
    @observable activeId?: number = undefined

    constructor() {
        super()
        makeObservable(this)
    }
}

export class DataContactStatusLevelModel {
    id?: string
    @observable level_set_name: string = ""
    @observable product_select: IProduct[] = []
    // @observable _categories_select: SelectCategoriesModel[] = []
    @observable categoriesActive: SelectCategoriesModel[] = []
    @observable listCategoryCheck: SelectCategoriesModel[] = []
    @observable dataSwiperCategories: SelectCategoriesModel[] = []
    @observable isOnlyApplyWithCategory: boolean = true
    @observable discription: string = ""
    @observable levelCreateObject: LeadLevelStatusHandleModel = new LeadLevelStatusHandleModel()
    @observable levels: LeadLevelStatusHandleModel[] = []
    @observable isActive: number = 1
    @observable root_level: Partial<LeadLevelStatusHandleModel> = {
        id: ROOT_PARENT_ID,
        short_name: "LR",
        name: "Mặc định",
        lead_level_parent_id: ROOT_PARENT_ID
    }
    @observable errroLevelName?: string = undefined
    constructor() {
        makeObservable(this)
    }

    findItemCheck(level: SelectCategoriesModel) {
        let hasChild = this.dataSwiperCategories?.find(el => el?.parent_id == level.id)
        let isFistpage = level?.parent_id == 0
        let isAllSiblingCheck = this.dataSwiperCategories?.filter(el => el?.parent_id == level.parent_id).every(el => this.listCategoryCheck.some(x => x.id == el.id))
        let isAllChildCheck = this.dataSwiperCategories?.filter(el => el?.parent_id == level.id).every(el => this.listCategoryCheck.some(x => x.id == el.id))

        if (isFistpage) {
            if (!hasChild) {
                return level
            }
            if (hasChild && isAllChildCheck) {
                return level
            }
            if (hasChild && !isAllChildCheck) {
                return undefined
            }
        }

        if (!isFistpage) {
            if (isAllSiblingCheck) {
                return undefined
            }
            if (!isAllSiblingCheck && !hasChild) {
                return level
            }
            if (!isAllSiblingCheck && hasChild) {
                if (isAllChildCheck) {
                    return level
                } else {
                    return undefined
                }
            }
        }
        return undefined
    }

    get categories_select(): SelectCategoriesModel[] {
        let data: SelectCategoriesModel[] = []
        this.listCategoryCheck.forEach(level => {
            let dataReturn = this.findItemCheck(level)
            if (dataReturn) {
                data.push(dataReturn)
            }
        })
        return data
    }

    get flatLevel() {
        let levels: LeadLevelStatusHandleModel[] = []
        this.levels.forEach(el => {
            levels = [...levels, el, ...el.subLevel!]
        })
        return levels
    }

    get categoriesId(): number | undefined {
        let idCategory: number | undefined = undefined
        if (this.categoriesActive.length > 1) {
            idCategory = this.categoriesActive[this.categoriesActive.length - 1]?.id
        }
        if (this.categoriesActive.length == 1) {
            idCategory = this.categoriesActive[0]?.activeId
        }
        return idCategory
    }

    get listProductPath(): string[] {
        let pathArray: string[] = []
        this.product_select?.forEach((el, index) => {
            let pathString = this.getProductPath(el)
            if (pathString) {
                pathArray.push(pathString)
            }
        })
        return pathArray
    }

    getProductPath(product: IProduct): string {
        let path: string = ""
        product.categories?.forEach(el => {
            path += (el.name || "") + " > "
        })
        path += product.name
        return path
    }
}