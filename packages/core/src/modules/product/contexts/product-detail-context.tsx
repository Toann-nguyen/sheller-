import { observer } from "mobx-react";
import React, { useContext, useEffect, useState } from "react";
import { CreateProductModel, IProductClassify, ItemProductClassify, ProductAPI, ProductDetailModel, UnitsCreateProduct, VendorImportProportionModel, VideoProductModel } from "../../../based/servers";

type StateEditProductDetailType = {
    key: 'unit' | 'packing' | 'classify' | 'characteristic' | 'description' | '';
    value: 'default' | 'edit';
}

export type ProductDetailContextType = {
    dataDetail: ProductDetailModel;
    dataImportProportion: VendorImportProportionModel[];
    setData: (value: ProductDetailModel) => void;
    clearData: () => void;
    getDataDetail: () => void;
    onUpdateProduct: () => Promise<any>;
    onValidateProductItem: () => boolean;
    isOpenButtonUpdate: { id: number, isOpen: boolean };
    setOpenButtonUpdate: ({ id, isOpen }: { id: number, isOpen: boolean }) => void;
    stateEditProductDetail: StateEditProductDetailType;
    setStateEditProductDetail: (value: StateEditProductDetailType) => void;
    onCloseStateEdit: () => void;
}
export const ProductDetailContext = React.createContext<ProductDetailContextType>({
    dataDetail: new ProductDetailModel(),
    dataImportProportion: [],
    setData: (value: ProductDetailModel) => { throw "" },
    clearData: () => { throw "" },
    getDataDetail: () => { throw "" },
    onUpdateProduct: () => new Promise(() => { }),
    onValidateProductItem: () => { throw "" },
    isOpenButtonUpdate: { id: 0, isOpen: false },
    setOpenButtonUpdate: ({ id, isOpen }) => { throw "" },
    stateEditProductDetail: { key: '', value: 'default' },
    setStateEditProductDetail: (value) => { throw "" },
    onCloseStateEdit: () => { throw "" }
});
export function useProductDetailContext(): ProductDetailContextType {
    return useContext(ProductDetailContext)
}

interface IProps {
    children: React.ReactNode;
    idProduct: any
}

export const ProductDetailProvider = observer(({ children, idProduct }: IProps) => {

    const zoomUsValue = useProviderProductDetailContext(idProduct)
    return <ProductDetailContext.Provider value={zoomUsValue}>{children}</ProductDetailContext.Provider>
})

function useProviderProductDetailContext(idProduct): ProductDetailContextType {
    const [data, setData] = useState<ProductDetailModel>(new ProductDetailModel())
    const [dataImportProportion, setDataImportProportion] = useState<VendorImportProportionModel[]>([])
    const [isOpenButtonUpdate, setOpenButtonUpdate] = useState<{ id: number, isOpen: boolean }>({
        id: 0,
        isOpen: false
    })
    const [stateEditProductDetail, setStateEditProductDetail] = useState<StateEditProductDetailType>({
        key: '',
        value: 'default'
    })

    const onCloseStateEdit = () => {
        setStateEditProductDetail({ key: '', value: 'default' })
    }
    const initData = () => {
        data.is_service = 0;
    }

    useEffect(() => {
        getDataDetail()
    }, [idProduct])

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
            data.units?.map((itUnit, idx) => {
                const itUnitPrev = data?.units![idx - 1]?.qty;
                if (!itUnit.qty || itUnit.qty < 1) {
                    isValidate = false;
                    itUnit.error_qty = "enter_unit_qty";
                } else {
                    if (itUnit.qty < itUnitPrev!) {
                        isValidate = false;
                        itUnit.error_qty = "unit_qty_error";
                    } else {
                        itUnit.error_qty = undefined;
                    }
                }
            })
            console.log('isValidate 222', isValidate)
            return isValidate;
        } catch (e) {
            console.log('e', e)
            return false;
        }

    }
    const getDataDetail = async () => {
        let resDetail: ProductDetailModel = await getDetailProduct(idProduct)
        if (resDetail) {
            const newData = new ProductDetailModel();
            // Object.assign(data, { ...newData, ...resDetail,  });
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
                data.created_at = resDetail.created_at;
                data.configurable_attributes = resDetail.configurable_attributes;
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

    }

    const clearData = () => {
        setData(new CreateProductModel())
    }

    const getDetailProduct = async (id) => {
        console.log('ID2', id)
        let res = await ProductAPI.detailProduct(id);
        if (res.Status) {
            return res.Data.data;
        }
        return undefined;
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
        dataDetail: data,
        dataImportProportion: dataImportProportion,
        setData: setData,
        clearData: clearData,
        getDataDetail: getDataDetail,
        onUpdateProduct: onUpdateProduct,
        onValidateProductItem: onValidateProductItem,
        isOpenButtonUpdate: isOpenButtonUpdate,
        setOpenButtonUpdate: setOpenButtonUpdate,
        stateEditProductDetail: stateEditProductDetail,
        setStateEditProductDetail: setStateEditProductDetail,
        onCloseStateEdit: onCloseStateEdit
    }
}