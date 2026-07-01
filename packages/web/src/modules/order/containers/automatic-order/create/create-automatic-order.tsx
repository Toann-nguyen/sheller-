import { AutomaticOrderContextType, useCreateAutomaticOrderContext } from "core-modules";
import { observer } from "mobx-react";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { ButtonBase } from "web-components";
import { InfoBasic } from "./info-basic";
import { ProcessTrigger } from "./process-trigger";

interface IProps {
    context: any
}

export const CreateAutomaticOrder = observer(({ context }: IProps) => {
    const [t, i18n, ready] = useTranslation('automatic-process-order')
    const { setCreate, onRefresh, itemUpdate, setItemUpdate } = useContext(context) as AutomaticOrderContextType;
    const { data, onSubmit, onUpdate, onClear, initDataUpdate } = useCreateAutomaticOrderContext()
    return (
        <div className="w-full h-full p-0">
            <div className="flex flex-row w-full">
                < InfoBasic />
                <ProcessTrigger />
            </div>
            <div className='w-full flex flex-row items-center justify-end px-3 py-[10px] space-x-2 border-t border-b border-gray-100'>
                <ButtonBase label={t('cancel')!}
                    size='xs'
                    type='button'
                    onClick={() => {
                        setCreate(false)
                        onClear()
                    }
                    }
                />
                <ButtonBase
                    label={data.id ? t("update") || "" : t('add') || ""}
                    iconLeft='complete'
                    size='xs'
                    // onClick={onSubmitUnit}
                    type='button'
                    template='ActionBlue'
                />
            </div>
        </div>
    )
})