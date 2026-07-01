import { InventoryProductsContextType, useCreateInventorysContext } from "core-modules";
import { observer } from "mobx-react";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonBase, IconBase } from "web-components";

interface IProps {
    context?: any;
}

export const AddProductContainer = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('inventory', { keyPrefix: 'create_inventory' });
    const { data } = useContext(props.context) as InventoryProductsContextType
    const context = useCreateInventorysContext()
    return (
        <div className="w-full flex flex-col justify-center items-center min-h-[250px]">
            {data?.length === 0 &&
                <div className="w-full h-full space-y-2 flex flex-col justify-center items-center">
                    <IconBase icon="product" size={80} color={Colors.gray[300]} />
                    <span className="text-lmd text-gray-300 mb-[6px]">{t('not_product_yet')}</span>
                    <ButtonBase label={t("add_product")!} template="ActionBlueOutline" size="xs"
                        onClick={() => {
                            try {
                                window.eventEmiter.emit("add_product_inventory")
                            } catch (error) {
                                console.log(error)
                            }
                        }}
                    />
                    {data.length == 0 && context.data.isCheckValidate && <span className=' font-normal text-lsm text-red-300'>{t("error_prodct_select")}</span>}
                </div>
            }
        </div>
    );
})