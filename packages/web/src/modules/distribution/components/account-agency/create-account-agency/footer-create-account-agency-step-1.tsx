import { ListAccountAgencyContextType, useCreateAccountAgencyContext } from "core-modules";
import { observer } from "mobx-react";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { ButtonBase } from "web-components";

interface IProps {
    context: any;
}

export const FooterCreateAccountAgencyStep1 = observer(({
    context
}: IProps) => {
    const [t] = useTranslation('distribution-account-agency');
    const { setCreate, onRefresh, itemUpdate, setItemUpdate, isCreate } = useContext(context) as ListAccountAgencyContextType;
    const { data, clearData, onSubmit, onValidate} = useCreateAccountAgencyContext();
    const onClose = () => {
        clearData();
        setCreate(false);
    }


    const handleAdd = () => {
        onValidate();
        const result = onValidate();
        if (result && onSubmit) {
            onSubmit();
        }
    }
    const handleContinue = () => {
        console.log('handleContinue');
        onValidate();
        const result = onValidate();
        if (result) {
            data.setStep(data.step + 1);
        }
    }
        
    return (
        <div className="h-[52px] w-full px-3 flex justify-between items-center 
  gap-2 bg-white border-y border-gray-100">

            <div className="flex justify-end w-full gap-2">
                <ButtonBase
                    label={t('cancel') || ''}
                    size='xs'
                    onClick={() => onClose()}
                    template='ActionBase'
                    className="rounded-sm text-gray-700"
                />
                <ButtonBase
                    label={t('continue_and_advanced') || ''}
                    size='xs'
                    template='ActionBlueOutline'
                    className="rounded-sm text-blue-600"
                    iconLeft='arrowright'
                    onClick={handleContinue}
                />
                <ButtonBase
                    label={t('add_and_send') || ''}
                    size='xs'
                    template='ActionBlue'
                    className="rounded-sm"
                    iconLeft='add-outline'

                    onClick={handleAdd}
                />



            </div>


        </div>
    )
});