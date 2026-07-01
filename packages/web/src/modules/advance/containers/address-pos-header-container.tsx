import { AddressPOSContextType } from "core-modules";
import { observer } from "mobx-react";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { ButtonBase } from "web-components";

interface IProps {
    context: any;
}

export const AddressPOSHeaderContainer = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('address-pos');
    const { setCreate } = useContext(props.context) as AddressPOSContextType;
    return (
        <div className='h-[52px] px-3 flex justify-between items-center border-b flex-none border-gray-100'>
           <span className='text-llg text-black font-medium'>{t('POS')}</span>
            <ButtonBase
             iconLeft='add-outline' 
             label={t('add_new') || ''}
             template='ActionBlueOutline'
             size='xs' 
             onClick={() => setCreate(true)}
             />
        </div>
    );
})