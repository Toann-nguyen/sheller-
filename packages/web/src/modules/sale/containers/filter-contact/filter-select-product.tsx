import { Tooltip } from "antd";
import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { ContactsContext, ContactsContextType } from "core-modules";
import { observer } from "mobx-react";
import { useContext, useState } from "react";
import { useTranslation } from "react-i18next";
import { SelectProductParentContainer } from "src/based/containers/select-products-parent";
import { Colors } from "web-assets";
import { IconBase } from "web-components";

export const FilterSelectProduct = observer(() => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'filter' })
    const { filter, onRefresh, setFilter } = useContext(ContactsContext) as ContactsContextType;
    const [showAll, setAll] = useState(true);
    const [products, setProducts] = useState<any[]>([]);

    const onRemoveItemProduct = (item) => {
        let newProductArrays = products.filter(x => x !== item);
        setProducts(newProductArrays);
        filter.wishlist_product_ids = newProductArrays.map(x => x.id).join(',');
        if (products.length === 0) {
            setAll(true)
        }
        onRefresh();
    }

    return <div className="flex flex-col space-y-[10px] w-full">
        <div className="flex flex-row items-center space-x-2 justify-between">
            <span className="text-lmd font-medium">{t('product_favourite')}</span>
            {/* <button className="flex flex-row items-center space-x-1">
                <IconBase icon="pricing-outline" size={"16px"} color={Colors.blue[600]} />
                <span>Giá bán lẻ</span>
            </button> */}
        </div>
        {showAll && products.length === 0 &&
            <div className="flex flex-col items-start">
                <button className="flex flex-row h-[28px] rounded-[20px] border items-center px-2.5 space-x-1"
                    onClick={() => { setAll(false) }}
                >
                    <span className="text-lmd text-gray-700">Bất kỳ</span>
                    <div className="border border-gray-700 w-4 flex items-center justify-center h-4 rounded-full ">
                        <IconBase icon="close-outline" size={"12px"} color={Colors.gray[600]} />
                    </div>
                </button>
            </div>
        }
        {products.length > 0 &&
            <div className="gap-2 flex flex-col">
                {products.map((item, index) =>
                    <div
                        key={index} className="relative text-ellipsis overflow-hidden
             w-full flex flex-row py-1 px-1.5 rounded bg-blue-50 space-x-1.5">
                        <img src={item.logo} className="w-9 h-9" />
                        <div className="flex flex-col w-full ">
                            <Tooltip title={item.name} overlayClassName="text-xs">
                                <span className="line-clamp-1">{item.name}</span>
                            </Tooltip>
                            <span className="text-xs">{currencyFormat(item.price)} {CURRENCY_MONEY.VND}</span>
                        </div>
                        <button
                            onClick={() => {
                                onRemoveItemProduct(item)
                            }}
                            className="border border-blue-600 w-4 flex items-center justify-center h-4 rounded-full absolute z-2 top-0 right-0">
                            <IconBase icon="close-outline" size={"12px"} color={Colors.blue[600]} />
                        </button>
                    </div>
                )}
            </div>
        }
        {!showAll &&
            <SelectProductParentContainer
                isFirstSearch={products.length === 0}
                onSelect={(item) => {
                    let check = products.find(x => x.id === item.id);
                    if (!check) {
                        let newProductArrays = [...products, item];
                        filter.wishlist_product_ids = newProductArrays.map(x => x.id).join(',');
                        setProducts(newProductArrays)
                        onRefresh();
                    }
                }}
                onBlur={() => {
                    if (products.length === 0) {
                        setAll(true)
                    }
                }}
                label="Thêm"
            />
        }
    </div>
})