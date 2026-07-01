import { observable } from "mobx"
import { IProduct } from "../based/servers"
import { Category } from "./category-model"
import { LeadLevelStatus } from "./lead-level-staus-model"

export class LeadLevelSetModel {
    @observable id?: number
    @observable name?: string
    @observable category_ids: Category[] = []
    @observable product_ids: IProduct[] = []
    @observable levels: LeadLevelStatus[] = []
    @observable is_active?: number // 0 inactive <>>> 1 active
    @observable discription?: string
    @observable created_by_id?: number
    @observable created_by_name?: string
    @observable created_at?: string
}
