import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { WarehouseImportProductsContextType, useCreateImportWarehousesContext } from "core-modules";
import { IMPORT_TYPE } from "core-server";
import { observer } from "mobx-react";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonBase, IconBase } from "web-components";

interface IProps {
    context?: any;
    checkValidateCallBack?: (calback: () => Promise<boolean>) => void;
    hideButton?: boolean;
}

export const AddProductContainer = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { data } = useContext(props.context) as WarehouseImportProductsContextType;
    const context = useCreateImportWarehousesContext()

    return (
        <div className="w-full flex flex-col justify-center items-center min-h-[250px]">
            {data?.length === 0 &&
                <>
                    <div className="w-full h-full space-y-2 flex flex-col justify-center items-center">
                        <IconBase icon="product" size={80} color={Colors.gray[300]} />
                        <span className="text-lmd text-gray-300 mb-[6px]">{t('not_product_yet')}</span>
                        {!props.hideButton &&
                            <ButtonBase label={t("add_product")!} template="ActionBlueOutline" size="xs"
                                onClick={() => {
                                    window.eventEmiter.emit("add_product_import_periodic");
                                }}
                            />
                        }
                    </div>
                    {data.length === 0 && context.data.isCheckValidate && <span className=' font-normal text-lsm text-red-300'>{t("error_choose_products")}</span>}
                </>
            }
            {context.data.type == IMPORT_TYPE.IMPORT_PERIODICAL && context?.data?.purchase_order_lists!.length > 0 &&
                <>
                    
                    <div className="w-full flex flex-row justify-end space-x-6 pr-9 pt-3 pb-[14px] border-b border-gray-100">
                        <div className="flex flex-col items-end">
                            <span className="text-black">{t('subtotal')} ({CURRENCY_MONEY.VND})</span>
                            <span className="text-black">{t("gst")} ({CURRENCY_MONEY.VND})</span>
                            <span className="font-medium text-black">{t('total')} ({CURRENCY_MONEY.VND})</span>
                        </div>
                        <div className="flex flex-col items-end">
                            <span className="text-gray-900">{currencyFormat(context.data.totalProductAmount)}</span>
                            <span className="text-black">{currencyFormat(Math.round(context?.data.totalProductTax))}</span>
                            <span className="font-medium text-black">{currencyFormat(Math.round(context?.data.totalProductPayment))}</span>
                        </div>
                    </div>
                </>
            }
        </div>

    );
})