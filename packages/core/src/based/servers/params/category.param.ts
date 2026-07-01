import { IsNotEmpty, IsString, ValidateNested } from "class-validator";
import { makeObservable, observable } from "mobx";
import { ImagesProductModel } from "./product.param";
export class CategoryInfo {
  id?: number;
  name?: string;
  description?: string;
  logo?: string;
  parent_id?: number;
  level?: number;
  path?: string;
  position?: number;
  is_active?: number;
  count_all_product?: number;
  product_count?: number;
}
export class ItemMenuCategory {
  id?: number
  @observable parentId?: number = 0
  @observable activeId?: number = undefined
  @observable name?: string = undefined

  constructor() {
    makeObservable(this)
  }
}


export class CreateCategoryObject {
  @IsString()
  @IsNotEmpty({ message: 'error_name' })
  name?: string;

  @IsNotEmpty({ message: "error_avatar" })
  image?: ImagesProductModel;
}

export class CreateCategoryModel {
  @observable id?: number = undefined;
  @observable logo?: string = undefined;
  @observable name?: string = undefined;
  @observable is_active?: number = 0;
  @observable parent_id?: number = 0;
  @observable code?: string = undefined;
  @observable image?: ImagesProductModel = undefined;
  @observable image_ids?: number[] = [];

  constructor(json?: CreateCategoryModel) {
    if (json)
      Object.assign(this, json);
    makeObservable(this)
  }
}