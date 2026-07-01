import { WarehouseImportProductsContextType, useCreateImportWarehousesContext } from "core-modules";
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

export const AddProductContainerProductMode = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { data } = useContext(props.context) as WarehouseImportProductsContextType;
    const context = useCreateImportWarehousesContext()

    return (
        <div className="w-full flex flex-col justify-center items-center min-h-[250px]">
            {data?.length === 0 &&
                <div className="w-full h-full space-y-2 flex flex-col justify-center items-center">
                    <IconBase icon="product" size={80} color={Colors.gray[300]} />
                    <span className="text-lmd text-gray-300 mb-[6px]">{t('not_product_yet')}</span>
                    {!props.hideButton &&
                        <ButtonBase label={t("add_product")!} template="ActionBlueOutline" size="xs"
                            onClick={() => { window.eventEmiter.emit("add_product") }}
                        />
                    }
                </div>
            }
        </div>

    );
})