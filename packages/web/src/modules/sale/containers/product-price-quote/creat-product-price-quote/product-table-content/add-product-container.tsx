import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { useCreateProductPriceQuotesContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonBase, IconBase } from "web-components";

interface IProps {
    context?: any;
    checkValidateCallBack?: (calback: () => Promise<boolean>) => void;
    hideButton?: boolean;
}

export const AddProductContainer = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('product_price_quote', { keyPrefix: 'create' });
    const { data } = useCreateProductPriceQuotesContext()

    return (
        <>
            {
                data.product_list?.length == 0 && <div className="w-full flex flex-col justify-center items-center min-h-[250px]">
                    <div className="w-full h-full space-y-2 flex flex-col justify-center items-center">
                        <IconBase icon="product" size={80} color={Colors.gray[300]} />
                        <span className="text-lmd text-gray-300 mb-[6px]">{t('not_product_yet')}</span>
                        {!props.hideButton &&
                            <ButtonBase label={t("add_product")!} template="ActionBlueOutline" size="xs"
                                onClick={() => {
                                    try {
                                        window.eventEmiter.emit("add_product_price_quote");
                                    } catch (error) {
                                        console.log(error);
                                    }
                                }}
                            />
                        }
                        {data.error_product && data.isCheckValidate && <span className='text-red-300 text-lxs'>{t(data.error_product)}</span>}
                    </div>
                </div>
            }
            {data?.product_list!.length > 0 &&
                <>
                    {/* <div className="w-full flex flex-row justify-end pr-10 border-b border-gray-100">
                        <div className="flex flex-row items-center py-2 space-x-1">
                            <IconBase icon="add-outline" size={16} color={Colors.blue[400]} className="" />
                            <span className="text-blue-400">{t('create_discount')}</span>
                        </div>
                    </div> */}
                    <div className="w-full flex flex-row justify-end space-x-20 pr-9 pt-3 pb-[14px] border-b border-gray-100">
                        <div className="flex flex-col items-end">
                            {/* <span className="text-black">{t('subtotal')} ({CURRENCY_MONEY.VND})</span>
                            <span className="text-black">{t("gst")} ({CURRENCY_MONEY.VND})</span> */}
                            <span className="font-medium text-black">{t('sum')} ({CURRENCY_MONEY.VND})</span>
                        </div>
                        <div className="flex flex-col items-end">
                            <span className="font-medium text-black">{currencyFormat(Math.round(data.totalProductPayment))}</span>
                        </div>
                    </div>
                </>
            }
        </>
    );
})