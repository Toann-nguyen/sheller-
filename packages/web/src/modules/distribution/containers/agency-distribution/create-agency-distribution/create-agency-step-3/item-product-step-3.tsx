import { Tooltip } from "antd"
import { ProductForAgencyModel } from "core-model"
import { IProduct } from "core/src/based/servers/params"
import { observer } from "mobx-react"
import { useTranslation } from "react-i18next"
import { ImageView } from "web-components"



interface IProps {
    item?: ProductForAgencyModel
}

export const ItemProductStep3 = ({
    item
}: IProps) => {
    const [t] = useTranslation('distribution-agency')

    // let listPrice = item?.price_settings?.filter(x => x.customer_group_id === 0);
    // let listPriceSort = listPrice?.sort((a, b) => a.price! - b.price!);
    // let maxPrice = listPriceSort?.[listPriceSort.length - 1];
    // let minPrice = listPriceSort?.[0];

    return (
        <div className="w-full h-full">
            <button
                className="flex flex-row
            hover:shadow-md
            relative border-b w-full group2 items-start">
                <div className="flex flex-row space-x-3 items-center flex-1 py-3 pl-3">
                    <div className="flex flex-row gap-2 items-center flex-none">
                        {item?.image_ids && item.image_ids.length > 0 ?
                            <ImageView id={item?.image_ids[0]} className='object-cover w-20 h-20' />
                            :
                            <img src={item?.logo} className='object-cover w-20 h-20' />
                        }

                    </div>
                    <span className="text-gray-900 w-80 text-left">{item?.name}</span>
                </div>

                <div className="flex flex-col px-5 w-64 h-full mt-5">
                    <Tooltip title={t("hover_supply_price")}
                        color="white" // Màu nền trắng, chữ đen
                        placement="bottom"
                        overlayInnerStyle={{
                            color: "#333",
                            whiteSpace: "nowrap",
                            minWidth: "fit-content",
                            position: "absolute",
                            fontSize: "14px",
                            transform: "translateX(-30%)",
                        }}
                    >

                        <span className="text-gray-500 text-start">{t('supply_price')}</span>
                    </Tooltip>
                    {/* {listPrice && listPrice.length > 1 &&
                                    <span className="text-lmd text-red-300">{currencyFormat(minPrice?.price)} - {currencyFormat(maxPrice?.price)}</span>
                                } */}
                    <span className="text-end text-llg font-medium text-red-300">35.000 - 50.000</span>

                </div>

                <div className="flex flex-col px-5 w-64 mt-5">
                    <Tooltip title={t("hover_retail_price")}
                        placement="bottomLeft"
                        color="white"
                        overlayInnerStyle={{
                            color: "#333", whiteSpace: "wrap",
                            minWidth: "360px",
                            fontSize: "14px",
                            left: "100px",
                            position: "absolute",
                            transform: "translateX(-50%)",
                            marginLeft: "-100px"
                        }}
                    >
                        <span className="text-gray-500 text-start inline-block">{t('retail_price')}</span>
                    </Tooltip>
                    {/* {listPrice && listPrice.length > 1 &&
                                    <span className="text-lmd text-red-300">{currencyFormat(minPrice?.price)} - {currencyFormat(maxPrice?.price)}</span>
                                } */}
                    <span className="text-llg font-medium text-red-300 text-end">35.000 - 50.000</span>

                </div>

            </button>
        </div>
    )

}