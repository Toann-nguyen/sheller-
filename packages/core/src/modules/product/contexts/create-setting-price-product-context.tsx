import { runInAction } from "mobx";
import { observer } from "mobx-react";
import React, { useContext, useEffect, useState } from "react";
import { CreateProductSettingPriceModel, ICountingUnit, IProduct, IProductClassify, ItemObjectClassify, ItemObjectSettingPrice, ItemProductClassify, ObjectGroupSettingPrice, ObjectOnlyUnitSettingPrice, ProductAPI, UnitsCreateProduct } from "../../../based/servers";
import { useCoreStores } from "../../../stores";

export type CreateProductSettingPriceContextType = {
    data: CreateProductSettingPriceModel;
    setData: (value: CreateProductSettingPriceModel) => void;
    clearData: () => void;
    onCreateNewUnit: () => Promise<any>;
    onCreateSettingPrice: () => Promise<any>;
    onValidateItem: () => boolean;
    initDataUpdate: (item: any) => void;
    changeObjectGroup: () => void;
    addNewObjectGroup: () => void;
    addNewObjectGroup2: (value: Object) => void;
}
export const CreateProductSettingPriceContext = React.createContext<CreateProductSettingPriceContextType>({
    data: new CreateProductSettingPriceModel(),
    setData: (value: CreateProductSettingPriceModel) => { throw "" },
    clearData: () => { throw "" },
    onCreateNewUnit: () => new Promise(() => { }),
    onCreateSettingPrice: () => new Promise(() => { }),
    onValidateItem: () => { return true },
    initDataUpdate: (item: any) => { throw "" },
    changeObjectGroup: () => { throw "" },
    addNewObjectGroup: () => { throw "" },
    addNewObjectGroup2: (value: Object) => { throw "" },
});
export function useCreateProductSettingPriceContext(): CreateProductSettingPriceContextType {
    return useContext(CreateProductSettingPriceContext)
}

interface IProps {
    children: React.ReactNode;
}

export const CreateProductSettingPriceProvider = observer(({ children }: IProps) => {
    const zoomUsValue = useProviderCreateProductSettingPriceContext()
    return <CreateProductSettingPriceContext.Provider value={zoomUsValue}>{children}</CreateProductSettingPriceContext.Provider>
})

function useProviderCreateProductSettingPriceContext(): CreateProductSettingPriceContextType {
    const [data, setData] = useState<CreateProductSettingPriceModel>(new CreateProductSettingPriceModel())
    const { cacheStore } = useCoreStores();
    const initDataUpdate = async (itemUpdate) => {

        let resDetail: IProduct = await getDetailProduct(itemUpdate.id)
        runInAction(() => {
            if (resDetail) {
                data.classify = [];
                resDetail?.configurable_attributes?.map(classify => {
                    let newItem = new IProductClassify();
                    newItem.name = classify?.name;
                    newItem.classifies = classify?.values?.map((itVal, index) => {
                        let newItVal = new ItemProductClassify();
                        newItVal.id = index;
                        newItVal.value = itVal;
                        return newItVal;
                    })

                    data.classify = [...data?.classify!, newItem];
                })

                data.units = [];
                // console.log('resDetail?.counting_units', resDetail?.counting_units)
                // data.units = resDetail.counting_units?.map((item, index) => {
                //     let newItem: UnitsCreateProduct = {
                //         id: item.id,
                //         is_default: item.is_default,
                //         long: item.long,
                //         weight: item.weight,
                //         width: item.weight,
                //         height: item.height,
                //         isValidated: true,
                //         counting_unit: item,
                //         qty: item?.ratio
                //     }
                //     return newItem;
                // });
                let unitTemp: any = JSON.parse(JSON.stringify(resDetail.counting_units))?.reverse();
                data.units = resDetail?.counting_units?.map((x, index) => {
                    x.ratio = unitTemp[index]?.ratio;
                    let newUnit = new UnitsCreateProduct();
                    newUnit.id = x.id;
                    newUnit.is_default = x?.is_default;
                    newUnit.height = x?.height;
                    newUnit.long = x?.long;
                    newUnit.weight = x?.weight;
                    newUnit.width = x?.width;
                    // newUnit.qty = x?.ratio;
                    newUnit.qty = x.ratio;

                    let itCountUnit = new ICountingUnit();
                    itCountUnit.id = x?.id;
                    itCountUnit.name = x?.name;
                    itCountUnit.long = x.long;
                    itCountUnit.width = x.width;
                    itCountUnit.height = x.height;
                    newUnit.counting_unit = itCountUnit;
                    return newUnit;
                })
                if (data.units && data.units.length > 0)
                    data.units[0].qty = 1;
                console.log('data.units', data.units)

                if (data.classify?.length === 0) {
                    initObjectOnlyUnitGroup()
                } else {
                    initObjectGroup()
                }
                data.detailProduct = resDetail;
            }
        })
    }

    const buildPrice = (prices) => {
        data.objects_with_classify = [];
        data.objects = [];
        let group_ids: number[] = [];
        prices.forEach(item => {
            if (!group_ids.includes(item.customer_group_id)) {
                group_ids.push(item.customer_group_id);
            }
        });
        let dataTemp = group_ids.map((item) => {
            let obj = {
                customer_group_id: item,
                data: []
            }
            let dataWithCustomerGroupId = prices.filter(x => x.customer_group_id === item).map((item) => {
                return {
                    counting_unit_id: item.counting_unit_id,
                    price: item.price,
                    product_id: item.product_id,
                }
            });
            obj.data = dataWithCustomerGroupId;
            return obj;
        })

        let arrays: any[] = checkDataGroup(dataTemp);
        if (data.detailProduct?.configurable_attributes && data.detailProduct?.configurable_attributes.length > 0) {
            arrays.forEach((array, index) => {
                let newOpject = newItemObjectGroup();
                let lstCustomerType: any[] = [];
                array.forEach(item => {
                    let customerType = {
                        id: item.customer_group_id,
                        name: cacheStore.listCustomerTypes.find(x => x.id === item.customer_group_id)?.name
                    }
                    lstCustomerType.push(customerType);
                });
                newOpject.object = lstCustomerType;
                data.objects_with_classify = [...data?.objects_with_classify!, newOpject];
            })
            mappingDataVariant();
        } else {
            arrays.forEach((array, index) => {
                let newOpject = new ObjectOnlyUnitSettingPrice();

                let lstCustomerType: any[] = [];
                array.forEach(item => {
                    let customerType = {
                        id: item.customer_group_id,
                        name: cacheStore.listCustomerTypes.find(x => x.id === item.customer_group_id)?.name
                    }
                    lstCustomerType.push(customerType);
                });

                newOpject.object = lstCustomerType;
                newOpject.units = data.units;
                data.objects = [...data?.objects!, newOpject];
                data.objects.forEach((item) => {
                    item.units?.forEach(unit => {
                        let price_detail = data.detailProduct?.price_settings?.find(x =>
                            x.counting_unit_id === unit?.id
                            && item.object?.map(y => y.id).includes(x.customer_group_id)
                        )
                        unit.price = price_detail?.price;
                    })
                })
            })
        }
    }

    const mappingDataVariant = () => {
        data.objects_with_classify.forEach((priceCustomer, index) => {
            priceCustomer.items?.forEach((variant1, indexVariant1) => {
                if (data.detailProduct!.configurable_attributes!.length > 1) {
                    variant1.items?.forEach((variant2, indexVariant2) => {
                        variant2.units?.map((unit, indexUnit) => {
                            let price_detail = data.detailProduct?.price_settings?.find(x =>
                                x.counting_unit_id === unit.unit?.id
                                && priceCustomer.object?.map(x => x.id).includes(x.customer_group_id)
                                && JSON.stringify(x.product_options) === JSON.stringify([variant1.classify1?.id, variant2.classify2?.id])
                            )
                            if (price_detail) {
                                unit.price = price_detail?.price;
                                variant2.sku = price_detail?.product_sku;
                                variant2.barcode = price_detail?.barcode;
                                let imageTemp = data.detailProduct?.children?.find(x => x.sku === price_detail?.product_sku)?.image_ids;
                                if (imageTemp)
                                    variant1!.image = {
                                        id: imageTemp[0],
                                    }
                            }
                        })
                    })
                } else {
                    variant1.items?.map((itemVariant1) => {
                        itemVariant1.units?.map((unit) => {
                            let price_detail = data.detailProduct?.price_settings?.find(x =>
                                x.counting_unit_id === unit.unit?.id
                                && priceCustomer.object?.map(x => x.id).includes(x.customer_group_id)
                                && JSON.stringify(x.product_options) === JSON.stringify([variant1.classify1?.id])
                            )
                            unit.price = price_detail?.price;
                            itemVariant1.sku = price_detail?.product_sku;
                            itemVariant1.barcode = price_detail?.barcode;
                        })
                    })
                }
            })
        })
    }

    const checkDataGroup = (data) => {
        const sameData: any = [];
        for (let i = 0; i < data.length; i++) {
            const current = data[i];
            let same = sameData.find(obj => JSON.stringify(obj.data) === JSON.stringify(current.data));
            if (same) {
                same.objects.push(current);
            } else {
                sameData.push({ data: current.data, objects: [current] });
            }
        }
        return sameData.map(item => item.objects);
    }

    const initObjectGroup = () => {
        data.objects_with_classify = [];
        let newOpject = newItemObjectGroup();
        let customerType = {
            id: 0,
            name: "Mặc định"
        }
        newOpject.object = [customerType];
        data.objects_with_classify = [...data?.objects_with_classify!, newOpject];
    }

    const newItemObjectGroup = () => {
        let newOpject = new ObjectGroupSettingPrice();
        newOpject.unit_quick_price = data?.units;
        newOpject.items = [];
        if (data?.classify && data?.classify?.length > 0) {
            data.classify[0]?.classifies && data.classify[0]?.classifies.filter(x => x.value !== undefined).map(itemclass1 => {
                let newItem = new ItemObjectSettingPrice();
                newItem.classify1 = itemclass1;
                if (data?.classify && data?.classify?.length > 1 && data?.classify[1].classifies) {
                    data.classify[1]?.classifies.filter(x => x.value !== undefined).map(itemClass2 => {
                        let item2 = new ItemObjectClassify();
                        item2.classify2 = itemClass2;
                        item2.units = data.units?.map(itUnit => {
                            return {
                                unit: itUnit.counting_unit,
                                price: 0
                            }
                        });
                        newItem.items = [...newItem.items!, item2];
                    })
                } else {
                    let item1 = new ItemObjectClassify();
                    item1.units = data.units?.map(itUnit => {
                        return {
                            unit: itUnit.counting_unit,
                            price: 0
                        }
                    });
                    newItem.items = [item1];
                }

                newOpject.items = [...newOpject?.items!, newItem]
            })
        }
        return newOpject;
    }

    const initObjectOnlyUnitGroup = () => {
        data.objects = [];
        let newOpject = new ObjectOnlyUnitSettingPrice();
        let customerType = {
            id: 0,
            name: "Mặc định"
        }
        newOpject.object = [customerType];
        newOpject.units = data.units;
        data.objects = [...data?.objects!, newOpject];
    }

    const changeObjectOnlyUnitGroup = () => {
        if (data?.objects?.length === 0) {
            initObjectOnlyUnitGroup()
        } else {
            data.objects = data?.objects?.map(itObj => {
                let newItem = new ObjectOnlyUnitSettingPrice();
                newItem.units = data.units;
                return newItem;
            })
        }

        let customerType = {
            id: 0,
            name: "Mặc định"
        }
        data.objects[0].object = [customerType];
    }

    const changeObjectGroup = () => {
        if (data?.objects_with_classify.length === 0) {
            initObjectGroup()
        } else {
            data.objects_with_classify = data?.objects_with_classify?.map(itObj => {
                let newItem = newItemObjectGroup();
                return newItem;
            })
        }

        let customerType = {
            id: 0,
            name: "Mặc định"
        }
        data.objects_with_classify[0].object = [customerType];
    }

    const addNewObjectGroup = () => {
        if (data.classify?.length === 0) {
            let newOpject = new ObjectOnlyUnitSettingPrice();
            newOpject.units = data.units;
            data.objects = [...data?.objects!, newOpject];
        } else {
            let newOpject = newItemObjectGroup();
            data.objects_with_classify = [...data?.objects_with_classify!, newOpject];
        }
    }

    const addNewObjectGroup2 = (value: Object) => {
        if (data.classify?.length === 0) {
            let newOpject = new ObjectOnlyUnitSettingPrice();
            newOpject.units = data.units;
            data.objects = [...data?.objects!, newOpject];
        } else {
            let newOpject = newItemObjectGroup();
            // Object.assign(newObject2, ...data.objects_with_classify, ... newOpject)
            data.objects_with_classify = [...data?.objects_with_classify!, { ...newOpject, object: [value] }];
        }
    }

    const test = (data) => {
        data
    }

    useEffect(() => {
        changeObjectOnlyUnitGroup()
    }, [data?.units])

    useEffect(() => {
        changeObjectGroup()
    }, [data?.units, data?.classify])

    useEffect(() => {
        if (data.detailProduct?.price_settings && data.detailProduct?.price_settings.length > 0) {
            buildPrice(data.detailProduct?.price_settings)
        }

    }, [data.detailProduct])

    const clearData = () => {
        setData(new CreateProductSettingPriceModel())
    }

    const getDetailProduct = async (id) => {
        console.log("ID1: ", id)
        let res = await ProductAPI.detailProduct(id);
        if (res.Status) {
            return res.Data.data;
        }
        return undefined;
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
            is_service: data?.detailProduct?.is_service,
        }

        let resApi = await ProductAPI.createUnit(param)
        if (resApi.Status) {
            res.message = resApi.Message;
            res.status = true;
        }
        return res;
    }

    const onValidateItem = () => {
        let isValidate = true;

        data?.units?.map(itUnit => {
            if (!itUnit.qty || itUnit.qty < 1) {
                isValidate = false;
                itUnit.error_qty = "enter_unit_qty";
            } else {
                itUnit.error_qty = undefined;
            }
        })

        if (data?.classify && data.classify.length > 0) {
            let arrSku = data?.objects_with_classify?.map(obj =>
                obj.items?.map(itPa =>
                    itPa.items?.map(itCh => itCh?.sku)
                ).flat()
            ).flat().filter(x => x !== undefined && x !== '');

            let duplicateSku = duplicateArray(arrSku);

            let arrBarcode = data?.objects_with_classify?.map(obj =>
                obj.items?.map(itPa =>
                    itPa.items?.map(itCh => itCh?.barcode)
                ).flat()
            ).flat().filter(x => x !== undefined && x !== '');

            let duplicateBarcode = duplicateArray(arrBarcode);

            data?.objects_with_classify?.map(obj => {
                if (obj.object?.length === 0) {
                    isValidate = false;
                    obj.error_object = "err_customer_type";
                } else {
                    obj.error_object = undefined;
                }

                obj.items?.map(itParent => {
                    itParent.items?.map(itChild => {
                        if (!itChild?.sku) {
                            isValidate = false;
                            itChild.error_sku = "err_enter_sku";
                        } else if (duplicateSku.includes(itChild?.sku)) {
                            isValidate = false;
                            itChild.error_sku = "err_sku";
                        } else {
                            itChild.error_sku = undefined;
                        }
                        if (!itChild?.barcode) {
                            isValidate = false;
                            itChild.error_barcode = "err_enter_barcode";
                        } else if (duplicateBarcode.includes(itChild?.barcode)) {
                            isValidate = false;
                            itChild.error_barcode = "err_barcode";
                        } else {
                            itChild.error_barcode = undefined;
                        }

                        itChild.units?.map(x => {
                            if (!x?.price || x?.price < 1) {
                                isValidate = false;
                                x.error_price = "err_enter_price";
                            } else {
                                x.error_price = undefined;
                            }
                        })
                    })
                })

                obj?.range_price?.map(x => {
                    if (x.unit && x.unit?.id) {
                        if (!x.from || x.from < 1) {
                            isValidate = false;
                            x.error_from = "err_enter_unit_qty";
                        } else {
                            x.error_from = undefined;
                        }
                        if (!x.to || x.to < 1) {
                            isValidate = false;
                            x.error_to = "err_enter_unit_qty";
                        } else {
                            x.error_to = undefined;
                        }
                        if (!x.price || x.price < 1) {
                            isValidate = false;
                            x.error_price = "err_enter_price";
                        } else {
                            x.error_price = undefined;
                        }
                    }
                })
            })
        } else {
            data?.objects?.map(obj => {
                if (obj.object?.length === 0) {
                    isValidate = false;
                    obj.error_object = "err_customer_type";
                } else {
                    obj.error_object = undefined;
                }

                obj.units?.map(unit => {
                    if (!unit.price || unit.price < 1) {
                        isValidate = false;
                        unit.error_price = "err_enter_price";
                    } else {
                        unit.error_price = undefined;
                    }
                })

                obj?.range_price?.map(x => {
                    if (x.unit && x.unit?.id) {
                        if (!x.from || x.from < 1) {
                            isValidate = false;
                            x.error_from = "err_enter_unit_qty";
                        } else {
                            x.error_from = undefined;
                        }
                        if (!x.to || x.to < 1) {
                            isValidate = false;
                            x.error_to = "err_enter_unit_qty";
                        } else {
                            x.error_to = undefined;
                        }
                        if (!x.price || x.price < 1) {
                            isValidate = false;
                            x.error_price = "err_enter_price";
                        } else {
                            x.error_price = undefined;
                        }
                    }
                })
            })
        }
        return isValidate;
    }

    const duplicateArray = (array) => {
        return array?.filter((item, index) => array?.indexOf(item) !== index)?.filter(x => x !== undefined);
    }

    const onCreateSettingPrice = async (): Promise<any> => {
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

        let listObjectOnlyUnit = data.objects?.map(obj => {
            return {
                customer_group_id: obj.object?.map(x => x?.id),
                prices: obj.units?.map(itUnit => {
                    return {
                        counting_unit_id: itUnit.counting_unit?.id,
                        value: itUnit?.price
                    }
                })
            }
        });

        let listObjectWithClassify = data.objects_with_classify?.map(obj => {
            return {
                customer_group_id: obj.object?.map(x => x?.id),
                prices: obj.items?.map(itParent => {
                    let item = itParent.items?.map(itChild => {
                        return {
                            options: (itChild?.classify2 && itChild?.classify2?.value) ? [itParent.classify1?.id, itChild?.classify2?.id] : [itParent.classify1?.id],
                            sku: itChild.sku,
                            barcode: itChild.barcode,
                            price_detail: itChild.units?.map(itUnit => {
                                return {
                                    counting_unit_id: itUnit.unit?.id,
                                    value: itUnit.price,
                                }
                            }),
                            image_ids: itParent?.image ? [itParent?.image?.id] : []
                        }
                    })
                    return item;
                })?.flat()
            }
        })

        let param = {
            product_id: data?.detailProduct?.id,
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
            price_configs: data.classify?.length === 0 ? listObjectOnlyUnit : listObjectWithClassify,
        };

        console.log('pram product', param)
        if (data.detailProduct?.has_price === 0) {
            let resApi = await ProductAPI.createSettingPrice(param)
            if (resApi.Status) {
                res.message = resApi.Message;
                res.status = true;
            }

            res.message = resApi.Message;
        } else {
            let resApi = await ProductAPI.updateSettingPrice(param)
            if (resApi.Status) {
                res.message = resApi.Message;
                res.status = true;
            }

            res.message = resApi.Message;
        }
        return res;
    }

    return {
        data: data,
        setData: setData,
        clearData: clearData,
        onCreateNewUnit: onCreateNewUnit,
        onCreateSettingPrice: onCreateSettingPrice,
        onValidateItem: onValidateItem,
        initDataUpdate: initDataUpdate,
        changeObjectGroup: changeObjectGroup,
        addNewObjectGroup: addNewObjectGroup,
        addNewObjectGroup2: addNewObjectGroup2
    }
}
