import { Dropdown, MenuProps } from "antd";
import { METHOD_PROMOTION_TYPE } from "core-model";
import { useCreatePromotionsContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { IconBase } from "web-components";
import { DiscountForProduct } from "./discount-for-product";
import { DiscountForQuantity } from "./discount-for-quantity";
import { DiscountForTotal } from "./discount-for-total";

export const MethodDiscountPromotionContainer = observer(() => {
    const [t, i18n, ready] = useTranslation('promotion');
    const { data } = useCreatePromotionsContext();

    const items: MenuProps['items'] = [
        {
            key: METHOD_PROMOTION_TYPE.DISCOUNT_FOR_TOTAL,
            label: t('%_total')
        },
        {
            key: METHOD_PROMOTION_TYPE.DISCOUNT_FOR_PRODUCT,
            label: t('%_product')
        },
        {
            key: METHOD_PROMOTION_TYPE.DISCOUNT_FOR_QTY_PRODUCT,
            label: t('%_qty')
        },
    ];

    const onSelectMethod = (item) => {
        data.method_discount = Number(item.key);
    };


    return <div className="w-full">
        <div className="pt-3 w-full flex flex-col space-y-3 ">
            <span className="font-medium text-llg text-blue-600">{t("method")}</span>
            <div className="w-1/2">
                <Dropdown
                    className=""
                    placement="bottom"
                    trigger={["click"]}
                    menu={{
                        items: items,
                        onClick: onSelectMethod
                    }}  >
                    <div onClick={(e) => {
                        e.stopPropagation();
                    }} className="cursor-pointer w-full flex items-center">

                        <button className="text-gray-500 w-full text-start  focus:outline-none bg-transparent  text-md  border-b-[1px] border-gray-100  hover:none">
                            {data.method_discount === METHOD_PROMOTION_TYPE.DISCOUNT_FOR_TOTAL ? <div className="font-medium text-black">{t('%_total')}</div> :
                                (data.method_discount === METHOD_PROMOTION_TYPE.DISCOUNT_FOR_PRODUCT ? <div className="font-medium text-black">{t('%_product')}</div> :
                                    (data.method_discount === METHOD_PROMOTION_TYPE.DISCOUNT_FOR_QTY_PRODUCT ? <div className="font-medium text-black">{t('%_qty')}</div> : <>{t('choose_method')}</>))}
                        </button>
                        <IconBase icon="arrowdown" size={"14px"} />
                    </div>
                </Dropdown>
            </div>

        </div>
        {data.method_discount === METHOD_PROMOTION_TYPE.DISCOUNT_FOR_TOTAL && <DiscountForTotal />}
        {data.method_discount === METHOD_PROMOTION_TYPE.DISCOUNT_FOR_PRODUCT && <DiscountForProduct />}
        {data.method_discount === METHOD_PROMOTION_TYPE.DISCOUNT_FOR_QTY_PRODUCT && <DiscountForQuantity />}

    </div>

})