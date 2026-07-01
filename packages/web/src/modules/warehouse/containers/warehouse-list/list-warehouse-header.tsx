import { ListWarehousesContextType } from "core-modules";
import { observer } from "mobx-react";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { ButtonBase } from "web-components";

interface IProps {
    context: any;
}

export const ListWarehouseHeaderContainer = observer((props: IProps) => {
    const [t] = useTranslation('warehouse', { keyPrefix: 'list_warehouse' });
    const { setCreate } = useContext(props.context) as ListWarehousesContextType;
    return (
        <div className='h-[52px] px-3 flex justify-between items-center border-b flex-none border-gray-100'>
            <span className='text-llg text-black font-medium'>{t('header')}</span>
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