import { observer } from "mobx-react";
import React, { useContext, useEffect, useState } from "react";
import { ATTRIBUTE_TYPE, AttributeAPI, CreateProductModel, IProduct, IProductClassify, ItemAttribute, ItemAttributeCreateProduct, ItemProductClassify, ProductAPI, UnitsCreateProduct, VideoProductModel, WarehouseAPI } from "../../../based/servers";
import { cacheService } from "../../../based/services";
import { ResponseUseCase } from "../../../models";
import { ProductListingsContextType } from "./ProductListingsProvider";

export type CreateProductContextType = {
    data: CreateProductModel;
    setData: (value: CreateProductModel) => void;
    clearData: () => void;
    onCreateAttribute: () => Promise<any>;
    onCreateAttributeSet: () => Promise<any>;
    onCreateNewUnit: () => Promise<any>;
    onCreateProduct: () => Promise<any>;
    onCreateNewBoxTemplate: () => Promise<any>;
    initDataAttribute: () => Promise<any>;
    onValidateProductItem: () => boolean;
    initDataUpdate: (item: any) => void;
    onUpdateProduct: () => Promise<any>;
}
export const CreateProductContext = React.createContext<CreateProductContextType>({
    data: new CreateProductModel(),
    setData: (value: CreateProductModel) => { throw "" },
    clearData: () => { throw "" },
    onCreateAttribute: () => new Promise(() => { }),
    onCreateAttributeSet: () => new Promise(() => { }),
    onCreateNewUnit: () => new Promise(() => { }),
    onCreateProduct: () => new Promise(() => { }),
    onCreateNewBoxTemplate: () => new Promise(() => { }),
    initDataAttribute: () => new Promise(() => { }),
    onValidateProductItem: () => { return true },
    initDataUpdate: (item: any) => { throw "" },
    onUpdateProduct: () => new Promise(() => { }),
});
export function useCreateProductContext(): CreateProductContextType {
    return useContext(CreateProductContext)
}

interface IProps {
    children: React.ReactNode;
    context: any
}

export const CreateProductProvider = observer(({ children, context }: IProps) => {

    const zoomUsValue = useProviderCreateProductContext(context)
    return <CreateProductContext.Provider value={zoomUsValue}>{children}</CreateProductContext.Provider>
})

function useProviderCreateProductContext(context): CreateProductContextType {
    const [data, setData] = useState<CreateProductModel>(new CreateProductModel())
    const { isCreate } = useContext(context) as ProductListingsContextType;
    const initData = () => {
        data.is_service = 0;
    }

    const initDataUpdate = async (itemUpdate) => {
        let resDetail: IProduct = await getDetailProduct(itemUpdate.id)
        if (resDetail) {
            data.detailProductUpdate = resDetail;
            data.id = resDetail.id;
            data.name = resDetail.name;
            data.sku = resDetail.sku;
            data.barcode = resDetail.barcode;
            data.imei = resDetail.imei;
            data.is_service = resDetail.is_service;
            data.category = resDetail.categories?.map(x => x.id);
            data.category_data = resDetail.categories?.map(x => {
                return {
                    parentId: x.id,
                    name: x.name
                }
            });
            data.attribute_set = resDetail.attribute_set;
            data.image_ids = resDetail.image_ids || [];
            data.images = resDetail.image_ids?.map(x => {
                return {
                    id: x,
                };
            });
            data.video_ids = resDetail.video_ids || [];
            if (resDetail.video_ids && resDetail.video_ids.length > 0) {
                data.video = new VideoProductModel();
                data.video.id = resDetail.video_ids[0];
            }
            data.taxes = resDetail.taxes || [];
            data.attributes = resDetail?.attributes || [];
            let unitTemp: any = JSON.parse(JSON.stringify(resDetail.counting_units))?.reverse();
            data.units = resDetail.counting_units?.map((item, index) => {
                item.ratio = unitTemp[index]?.ratio;
                let newItem: UnitsCreateProduct = {
                    id: item.id,
                    is_default: item.is_default,
                    long: item.long,
                    weight: item.weight,
                    width: item.width,
                    height: item.height,
                    isValidated: true,
                    counting_unit: item,
                    qty: item.ratio,
                }
                return newItem;
            });
            data.characteristics = resDetail.characteristics;
            data.description = resDetail?.description ? resDetail?.description : '';
            data.classify = resDetail.configurable_attributes?.map((item) => {
                let newItem: IProductClassify = new IProductClassify();
                newItem.name = item.name;
                let classifies: ItemProductClassify[] = [];
                if (item.values)
                    classifies = item.values?.map(x => {
                        let temp = new ItemProductClassify();
                        temp.value = x;
                        temp.isValidated = true;
                        return temp;
                    })
                newItem.classifies = classifies;
                let temp = new ItemProductClassify();
                newItem.classifies = newItem.classifies && newItem.classifies.length > 0 ? [...newItem.classifies, temp] : [];
                return newItem;
            })
            if (!data.classify) {
                data.classify = [];
            }
        }

    }

    const initDataAttribute = async () => {
        let resDefault = await getAttributeDefault()
        data.attributes = [];
        if (resDefault && resDefault.length > 0 && !data.detailProductUpdate) {
            data.attribute_set = {
                id: resDefault[0]?.id,
                name: resDefault[0]?.name
            }
        }
    }

    const initAttributeTemplate = async () => {
        if (data?.attribute_set?.id) {
            let resDetail = await getDetailTemplateAttributeSet(data?.attribute_set.id)
            data.attributes = [];
            data.attributes_template = [];
            if (resDetail) {
                resDetail?.attributes?.map(att => {
                    let newAtt = new ItemAttribute();
                    newAtt.name = att?.name;
                    newAtt.type = att?.type;
                    newAtt.id = att?.id;
                    newAtt.is_visible_on_default = att?.is_visible_on_default;
                    newAtt.options = att.options;
                    if (data.detailProductUpdate) {
                        let temp = data.detailProductUpdate?.attributes?.find(x => x.id === att?.id);
                        newAtt.value = temp?.value;
                    }
                    data.attributes = [...data.attributes!, newAtt];
                })
            }
        }
    }

    const clearData = () => {
        setData(new CreateProductModel())
    }

    useEffect(() => {
        if (isCreate) {
            initData()
            initDataAttribute()
        }
    }, [isCreate])

    useEffect(() => {
        initAttributeTemplate()
    }, [data?.attribute_set, data.detailProductUpdate])

    const getDetailTemplateAttributeSet = async (id) => {
        let res = await AttributeAPI.detailAttributeSet(id);
        if (res.Status) {
            return res.Data.data;
        }
        return undefined;
    }

    const getAttributeDefault = async () => {
        let param = {
            page: 1,
            page_size: 1,
            include: "attributes",
            sort: '+created_at',
        }
        let res = await AttributeAPI.listAttributeSet(param);
        if (res.Status) {
            return res.Data.data;
        }
        return undefined;
    }

    const getDetailProduct = async (id) => {
        let res = await ProductAPI.detailProduct(id);
        if (res.Status) {
            return res.Data.data;
        }
        return undefined;
    }

    const onCreateAttribute = async (): Promise<any> => {
        let param;
        let res = {
            status: false,
            data: undefined,
            message: ''
        }

        if (data.create_attribute?.type == ATTRIBUTE_TYPE.TYPE_SELECT || data.create_attribute?.type == ATTRIBUTE_TYPE.TYPE_MULTI_SELECT) {
            param = {
                name: data.create_attribute?.label,
                type: data.create_attribute?.type,
                options: data.create_attribute.select_template?.map(x => {
                    return {
                        name: x.value,
                        sort_order: x.id
                    }
                })
            }
        } else {
            param = {
                name: data.create_attribute?.label,
                type: data.create_attribute?.type,
            }
        }

        let resApi = await AttributeAPI.createAttribute(param)

        if (resApi.Status) {
            res.message = resApi.Message;
            res.status = true;

            let newitem = new ItemAttributeCreateProduct();
            newitem.label = resApi.Data.data.name;
            newitem.type = resApi.Data.data.type;
            newitem.flag_id = resApi.Data.data.id;
            data.attributes_create = [...data.attributes_create!, newitem];
        }
        return res;
    }

    const onCreateAttributeSet = async (): Promise<any> => {
        let param;
        let res = {
            status: false,
            data: undefined,
            message: ''
        }

        if (!data?.name_template) {
            res.message = "Vui lòng nhập tên mẫu";
            return res;
        }
        if (data?.attributes?.length === 0) {
            res.message = "Vui lòng chọn thông tin chi tiết";
            return res;
        }

        param = {
            name: data?.name_template,
            attribute_ids: data.attributes?.map(x => x?.id)
        }

        let resApi = await AttributeAPI.createAttributeSet(param)
        if (resApi.Status) {
            res.message = resApi.Message;
            res.status = true;
        }
        return res;
    }

    const onCreateNewUnit = async (): Promise<any> => {
        let param;
        let res = {
            status: false,
            data: undefined,
            message: ''
        }

        param = {
            name: data?.create_unit?.name,
            is_active: data?.create_unit?.is_active,
            description: data?.create_unit?.description,
            is_default: data?.create_unit?.is_default ? 1 : 0,
            is_service: data?.is_service
        }

        let resApi = await ProductAPI.createUnit(param)
        if (resApi.Status) {
            res.message = resApi.Message;
            res.status = true;
        }
        return res;
    }

    const onCreateNewBoxTemplate = async (): Promise<any> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: undefined
        }

        let param = {
            name: data?.create_box_template.name,
            specification_id: data?.create_box_template.specifications?.id,
            material_id: data?.create_box_template.material,
            width: data?.create_box_template.width,
            height: data?.create_box_template.height,
            long: data?.create_box_template.long,
            notes: "",
            active: 1
        }

        let resApi = await WarehouseAPI.addTemplatePackage(param);
        if (resApi.Status) {
            res.status = true;
            cacheService.getTemplatePackage();
            return res;
        }
        res.message = resApi.Message;
        return res;
    }

    const onValidateProductItem = () => {
        try {
            let isValidate = true;
            data.attributes?.map(itAtt => {
                if (itAtt.is_visible_on_default == 1 && !itAtt.value) {
                    isValidate = false;
                    itAtt.error_value = "enter_attribute";
                } else {
                    itAtt.error_value = undefined;
                }
            })
            console.log('isValidate', isValidate)
            if (data?.classify && data.classify?.length > 0) {
                data.classify.map(itOpt => {
                    if (!itOpt.name) {
                        isValidate = false;
                        itOpt.error_name = "enter_name_classify";
                    } else {
                        itOpt.error_name = undefined;
                    }

                    itOpt?.classifies?.map((itVal, ind) => {
                        if (ind === itOpt!.classifies!.length - 1) {
                            return;
                        }
                        if (!itVal.value) {
                            isValidate = false;
                            itVal.error_value = "enter_name_classify_value";
                        } else {
                            itVal.error_value = undefined;
                        }
                    })
                })
            }
            console.log('isValidate 11', isValidate)
            data.units?.map(itUnit => {
                console.log('itUnit 11', itUnit)
                if (!itUnit.qty || itUnit.qty < 1) {
                    isValidate = false;
                    itUnit.error_qty = "enter_unit_qty";
                } else {
                    itUnit.error_qty = undefined;
                }
            })
            console.log('isValidate 222', isValidate)
            return isValidate;
        } catch (e) {
            console.log('e', e)
            return false;
        }

    }

    const onCreateProduct = async (): Promise<any> => {
        let res = {
            status: false,
            data: undefined,
            message: ''
        }

        let counting_unit_exchanges: number[] = []
        data.units?.map((unit1, ind1: number) => {
            data.units?.map((unit2, ind2: number) => {
                let qty = (unit2?.qty && unit1?.qty && unit1?.qty > 0) ? unit2?.qty / unit1?.qty : null;
                if (qty)
                    counting_unit_exchanges.push(qty);
            })
        });

        let param = {
            name: data?.name,
            sku: data?.sku,
            barcode: data?.barcode,
            imei: data?.imei,
            categories: data?.category,
            description: data?.description,
            is_service: data?.is_service,
            characteristics: data?.characteristics,
            image_ids: data.images?.map((x => x.id)),
            video_ids: data.video ? [data.video?.id] : [],
            variant_options: data?.classify?.map(x => {
                return {
                    name: x?.name,
                    values: x?.classifies?.map(opt => opt?.value).filter(x => x !== undefined)
                }
            }),
            taxes: data.taxes,
            attribute_set: data.attribute_set,
            attributes: data.attributes,
            counting_units: data.units?.map((unit, index) => {
                return {
                    id: unit.counting_unit?.id,
                    name: unit.counting_unit?.name,
                    long: unit?.long,
                    width: unit?.width,
                    height: unit?.height,
                    weight: unit?.weight,
                    box_type_id: unit?.box_type_id,
                    is_default: unit?.is_default,
                    ratio: data.units![data.units!.length - 1 - index]?.qty,
                }
            }),

            counting_unit_exchanges: counting_unit_exchanges?.flat(),
        };

        let resApi = await ProductAPI.createProduct(param)
        if (resApi.Status) {
            res.message = resApi.Message;
            res.status = true;
        }
        res.message = resApi.Message;
        return res;
    }

    const onUpdateProduct = async (): Promise<any> => {
        let res = {
            status: false,
            data: undefined,
            message: ''
        }

        let counting_unit_exchanges: number[] = []
        data.units?.map((unit1, ind1: number) => {
            data.units?.map((unit2, ind2: number) => {
                let qty = (unit2?.qty && unit1?.qty && unit1?.qty > 0) ? unit2?.qty / unit1?.qty : null;
                if (qty)
                    counting_unit_exchanges.push(qty);
            })
        });

        console.log('data.units', data.units)

        let param = {
            name: data?.name,
            sku: data?.sku,
            barcode: data?.barcode,
            imei: data?.imei,
            categories: data?.category,
            description: data?.description,
            is_service: data?.is_service,
            characteristics: data?.characteristics,
            image_ids: data.images?.map((x => x.id)),
            video_ids: data.video ? [data.video?.id] : [],
            variant_options: data?.classify?.map(x => {
                return {
                    name: x?.name,
                    values: x?.classifies?.map(opt => opt?.value).filter(x => x !== undefined)
                }
            }),
            taxes: data.taxes,
            attribute_set: data.attribute_set,
            attributes: data.attributes,
            counting_units: data.units?.map((unit, index) => {
                return {
                    id: unit.counting_unit?.id,
                    name: unit.counting_unit?.name,
                    long: unit?.long,
                    width: unit?.width,
                    height: unit?.height,
                    weight: unit?.weight,
                    box_type_id: unit?.box_type_id,
                    is_default: unit?.is_default,
                    ratio: data.units![data.units!.length - 1 - index]?.qty,
                }
            }),
            counting_unit_exchanges: counting_unit_exchanges?.flat(),
        };

        let resApi = await ProductAPI.updateProduct(data.detailProductUpdate?.id!, param)
        if (resApi.Status) {
            res.message = resApi.Message;
            res.status = true;
        }
        res.message = resApi.Message;
        return res;
    }

    return {
        data: data,
        setData: setData,
        clearData: clearData,
        onCreateAttribute: onCreateAttribute,
        onCreateAttributeSet: onCreateAttributeSet,
        onCreateNewUnit: onCreateNewUnit,
        onCreateProduct: onCreateProduct,
        onCreateNewBoxTemplate: onCreateNewBoxTemplate,
        initDataAttribute: initDataAttribute,
        onValidateProductItem: onValidateProductItem,
        initDataUpdate: initDataUpdate,
        onUpdateProduct: onUpdateProduct
    }
}