import { TransferProductContextType, useCreateTrasferContext } from "core-modules";
import { observer } from "mobx-react";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonBase, IconBase } from "web-components";

interface IProps {
    context?: any;
    checkValidateCallBack?: (calback: () => Promise<boolean>) => void;
    clearErrorCallBack?: boolean;
}

export const AddProductContainer = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('transfer', { keyPrefix: 'create_transfer' });
    const { data } = useContext(props.context) as TransferProductContextType;
    const CreateContext = useCreateTrasferContext()

    return (
        <div className="w-full flex flex-col justify-center items-center min-h-[250px]">
            {data?.length === 0 &&
                <div className="w-full h-full space-y-2 flex flex-col justify-center items-center">
                    <IconBase icon="product" size={80} color={Colors.gray[300]} />
                    <span className="text-lmd text-gray-300 mb-[6px]">{t('not_product_yet')}</span>
                    <ButtonBase label={t("add_product")!} template="ActionBlueOutline" size="xs"
                        onClick={() => { window.eventEmiter.emit("add_product_transfer") }}
                    />
                    {CreateContext.data.isCheckValidate && data.length === 0 && <span className=' font-normal text-lsm text-red-300'>{t("error_choose_products")}</span>}
                </div>
            }
        </div>
    );
})