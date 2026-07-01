import { currencyFormat, priceFormatter } from "core-common";
import { AgencyDistributionListModel, ProductForAgencyModel } from "core-model";
import { useCreateAgencyDistributionContext } from "core-modules";
import { IProduct, IQuantityProduct } from "core-server";
import { observer, useLocalObservable } from "mobx-react";
import React, { memo, useMemo } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase, ImageView } from "web-components";

interface IProps {
    item: IProduct;
}

export const ItemProductGrid = ({ item }: IProps) => {
    const [t] = useTranslation("order", { keyPrefix: 'create_order' });
    const [, forceUpdate] = React.useReducer(x => x + 1, 0);

    const { data } = useCreateAgencyDistributionContext();
    const localData = useLocalObservable(() => data);

    let listPrice = item?.price_settings?.filter(x => x.customer_group_id === 0);
    let listPriceSort = listPrice?.sort((a, b) => a.price! - b.price!);
    let maxPrice = listPriceSort?.[listPriceSort.length - 1];
    let minPrice = listPriceSort?.[0];

    const isSelected = data.products?.findIndex(product => product.id === item.id) !== -1;


    // Hàm xử lý chọn sản phẩm
    const onSelectProduct = () => {
        if (isSelected) {
            data.removeProduct(Number(item.id));
        } else {
            const newData = new ProductForAgencyModel();
            newData.id = item.id;
            newData.name = item.name;
            newData.logo = item.logo;
            newData.supply_price = 100000;
            newData.retail_price = 100000;
            newData.image_ids = item.image_ids;

            data.addProduct(newData);
        }
        forceUpdate();
    };

    const returnQuantyAvalable = (item: IProduct) => {
        let availableSale: IQuantityProduct[] = []
        if (item.qty) {
            for (let i = 0; i < item.qty?.length; i++) {
                let availableProduct = item.qty[i].qty_detail.available
                for (let i = 0; i < availableProduct?.length; i++) {
                    if (availableSale.find(el => el.counting_unit_id == availableProduct[i].counting_unit_id)) {
                        let index = availableSale.findIndex(el => el.counting_unit_id == availableProduct[i].counting_unit_id)
                        if (availableProduct[i].qty) {
                            availableSale[index].qty! += availableProduct[i].qty!
                        }
                    } else {
                        availableSale.push(availableProduct[i])
                    }
                }
            }
        }
        let itemConvertToSmallUnit: IQuantityProduct = {
            qty: 0,
            counting_unit_name: ""
        }
        let theSamllestUnit = item.counting_units?.[item.counting_units!.length - 1]
        item.counting_units?.forEach(el => {
            let itemUnit = availableSale.find(x => x.counting_unit_id == el.id)
            if (itemUnit && el.ratio) {
                if (availableSale.length == 0) {
                    itemConvertToSmallUnit.qty! += itemUnit.qty! * el.ratio
                    itemConvertToSmallUnit.counting_unit_name = theSamllestUnit?.name
                } if (availableSale.length > 0) {
                    itemConvertToSmallUnit.qty! += itemUnit.qty! * el.ratio
                    itemConvertToSmallUnit.counting_unit_name = theSamllestUnit?.name
                }
            }
        })
        return (
            <span className="text-md">{priceFormatter(itemConvertToSmallUnit.qty)} {itemConvertToSmallUnit.counting_unit_name}</span>
        )
    }

    return (
        <div>
            <button
                className="flex flex-row relative border hover:shadow-lg w-[160px] h-[260px] group2"
                onClick={onSelectProduct}>
                <div className="flex flex-col space-y-2 w-full">
                    {item.image_ids && item.image_ids.length > 0 ?
                        <ImageView id={item.image_ids[0]} className='object-cover w-full h-[160px]' />
                        :
                        <img src={item.logo} className='object-cover w-full h-[160px]' />
                    }
                    <div className="flex flex-col  items-start px-2 gap-1.5 pb-2">
                        <span title={item.name} className="font-medium text-lmd text-left line-clamp-1">{item.name}</span>
                        <div className=" w-full text-left truncate ">
                            {listPrice && listPrice.length > 1 &&
                                <span className="text-lmd text-red-300">{currencyFormat(minPrice?.price)} - {currencyFormat(maxPrice?.price)}</span>
                            }
                            {listPrice && listPrice.length === 1 &&
                                <span title={`${currencyFormat(listPrice[0].price)}`} className="text-lmd text-red-300">{currencyFormat(listPrice[0].price)}</span>
                            }
                            {listPrice && listPrice?.length === 0 &&
                                <span className="text-lmd text-red-300">{t("un_has_price")}</span>
                            }
                        </div>
                        <span className="text-gray-500 text-lxs w-full text-left line-clamp-1">{t("quantity")}: {returnQuantyAvalable(item)}</span>
                    </div>
                </div>

                {isSelected &&
                    <div className="absolute top-2 right-2 w-7 h-7 flex items-center justify-center bg-white shadow-md border rounded-full visible">
                        <div className="cursor-pointer">
                            <IconBase icon='verified-outline' size={"16px"} color={Colors.blue[600]} />
                        </div>
                    </div>
                }
            </button>
        </div>
    )
}