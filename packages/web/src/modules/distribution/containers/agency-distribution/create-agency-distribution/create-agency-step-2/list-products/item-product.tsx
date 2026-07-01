import { currencyFormat } from "core-common";
import { IProduct, IQuantityProduct } from "core-server";
import { useTranslation } from "react-i18next";
import { ImageView } from "web-components";

interface IProps {
    item: IProduct;
}

export const ItemProduct = ({ item }: IProps) => {
    const [t] = useTranslation("product")

    let listPrice = item?.price_settings?.filter(x => x.customer_group_id === 0);
    let listPriceSort = listPrice?.sort((a, b) => a.price! - b.price!);
    let maxPrice = listPriceSort?.[listPriceSort.length - 1];
    let minPrice = listPriceSort?.[0];

   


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
        return availableSale
    }

    return (
        <div>
            <button
            
                className="flex flex-row p-3 
                hover:shadow-md
                relative border-b space-x-2 w-full group2 justify-between items-center">
                <div className="flex flex-row space-x-3 items-center w-full">
                    <div className="flex flex-row gap-2 items-center flex-none">
                        {item.image_ids && item.image_ids.length > 0 ?
                            <ImageView id={item.image_ids[0]} className='object-cover w-20 h-20' />
                            :
                            <img src={item.logo} className='object-cover w-20 h-20' />
                        }
                    </div>
                    <div className="flex flex-col w-full">
                        <span className="text-gray-800 font-medium text-md text-left">{item.name}</span>
                        <div className="flex flex-row items-center">
                            <div className="flex flex-col w-1/3">
                                <span className="text-xs text-gray-700 text-left">SKU: {item.sku}</span>
                            </div>
                            <div className="flex flex-col gap-1 text-lmd text-gray-700 w-1/3">
                                {returnQuantyAvalable(item).map((el, index) => (
                                    <span className="text-lmd text-gray-800" key={index}>{el.qty} {el.counting_unit_name}</span>
                                ))}
                            </div>
                            <div className="w-1/3 ">
                                {listPrice && listPrice.length > 1 &&
                                    <span className="text-lmd text-red-300">{currencyFormat(minPrice?.price)} - {currencyFormat(maxPrice?.price)}</span>
                                }
                                {listPrice && listPrice.length === 1 &&
                                    <span className="text-lmd text-red-300">{currencyFormat(listPrice[0].price)}</span>
                                }
                            </div>
                        </div>
                    </div>
                </div>
    
            </button>
        </div>
    )
}