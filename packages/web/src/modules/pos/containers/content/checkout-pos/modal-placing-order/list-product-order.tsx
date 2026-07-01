import { currencyFormat } from "core-common";
import { useCretateOrderProductInPosContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { IconBase, ImageView } from "web-components";

export const ListProductOrder = observer(() => {
    const [t, i18n, ready] = useTranslation("pos", { keyPrefix: 'modal_order' });
    const { products, setProductsOrder } = useCretateOrderProductInPosContext()

    return (
        <div className="w-1/3 flex flex-col border-r border-gray-100 h-full overflow-y-auto">
            <div className="flex flex-col text-lmd py-2 px-4 border-b border-gray-100">
                <span>{t("order_items")}</span>
            </div>
            <div className="flex flex-col">
                {products?.map((el, index) => (
                    <div key={index} className="flex flex-row items-center justify-between p-2 border-b border-gray-100">
                        <div className="flex flex-row items-center space-x-2 w-full">
                            <div className="w-16 h-16 bg-gray-100">
                                {el.image_ids && el.image_ids.length > 0 ?
                                    <ImageView id={el.image_ids[0]} className='object-contain aspect-[16/9] h-[60px] border' />
                                    :
                                    <img src={'/images/app/product-image-default.png'} className='aspect-[16/9] h-[60px] object-cover border' />
                                }
                            </div>
                            <div className="flex flex-col text-lmd gap-1 w-full">
                                <span className="text-lmd font-medium">{el.name}</span>
                                <div className="flex flex-row w-full items-start">
                                    <span className=" text-gray-700 flex-1">SKU: {el.sku}</span>
                                    <div className="flex flex-row gap-2 items-start">
                                        {
                                            el.posQuantity.map((el, index) => (
                                                <div className="flex flex-col flex-1 gap-1">
                                                    <span className=" text-gray-700">x{el.qty} {el.counting_unit_name}</span>
                                                    <span className=" text-gray-700">{currencyFormat(el.price)}</span>
                                                </div>
                                            ))
                                        }

                                        <button
                                            onClick={() => {
                                                setProductsOrder(
                                                    products.filter((item, i) => i !== index)
                                                )
                                            }}
                                        >
                                            {products.length == 0 && <IconBase
                                                icon="delete-outline"
                                                size={16}
                                            />}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
})
