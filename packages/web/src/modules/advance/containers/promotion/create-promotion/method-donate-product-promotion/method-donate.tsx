import { Dropdown, MenuProps } from "antd";
import { METHOD_DONTAE_TYPE } from "core-model";
import { useCreatePromotionsContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { IconBase } from "web-components";
import { DonateForProductBuy } from "./donate-for-product-buy";
import { DonateForTotal } from "./donate-for-total";

export const MethodDonatePromotionContainer = observer(() => {
    const [t, i18n, ready] = useTranslation('promotion');
    const { data } = useCreatePromotionsContext();

    const items: MenuProps['items'] = [
        {
            key: METHOD_DONTAE_TYPE.DONATE_FOR_TOTAL,
            label: t('donate_product_total')
        },
        {
            key: METHOD_DONTAE_TYPE.DONATE_FOR_PRODUCT_BUY,
            label: t('donate_product_buy')
        },
    ];

    const onSelectMethod = (item) => {
        data.method_donate = Number(item.key);
    };


    return <div className="w-full ">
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
                    <button onClick={(e) => {
                        e.stopPropagation();
                    }} className=" w-full flex items-center">

                        <div className="text-gray-500 w-full text-start  focus:outline-none bg-transparent  text-md  border-b-[1px] border-gray-100  hover:none">
                            {data.method_donate === METHOD_DONTAE_TYPE.DONATE_FOR_TOTAL ? <div className="font-medium text-black">{t('donate_product_total')}</div> :
                                (data.method_donate === METHOD_DONTAE_TYPE.DONATE_FOR_PRODUCT_BUY ? <div className="font-medium text-black">{t('donate_product_buy')}</div> : <>{t('choose_method')}</>)}
                        </div>
                        <IconBase icon="arrowdown" size={"14px"} />
                    </button>
                </Dropdown>
            </div>
            {data.method_donate === METHOD_DONTAE_TYPE.DONATE_FOR_TOTAL && <DonateForTotal/>}
            {data.method_donate === METHOD_DONTAE_TYPE.DONATE_FOR_PRODUCT_BUY && <DonateForProductBuy/>}
        </div>
    </div>

})