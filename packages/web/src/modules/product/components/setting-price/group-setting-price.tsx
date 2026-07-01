import { useCreateProductSettingPriceContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { ItemObjectOnlyUnit } from "./item-object-only-unit";
import { ItemObjectWithClassify } from "./item-object-with-classify";

export const GroupSettingPrice = observer(() => {
    const [t, i18n, ready] = useTranslation('product', { keyPrefix: 'create_setting_price' });
    const { data, addNewObjectGroup } = useCreateProductSettingPriceContext();
    
    return (
        <div className='flex flex-col px-3 mt-3 space-y-3'>
            <div className="flex flex-row justify-between items-center">
                <span className='font-medium text-llg text-gray-900'>{t('product_classify_list')}</span>
                <button className='flex flex-row items-center space-x-1' onClick={addNewObjectGroup}>
                    <IconBase icon='add-outline' size={16} color={Colors.blue[400]} />
                    <span className='text-lmd text-blue-400'>{t('add_group')}</span>
                </button>
            </div>

            {data.classify?.length === 0 && data.objects.map((object, i) =>
                <ItemObjectOnlyUnit key={i} item={object} index={i} />
            )}

            {(data?.classify && data.classify?.length > 0) && data.objects_with_classify?.map((object, i) =>
                <ItemObjectWithClassify key={i} item={object} index={i} />
            )}
        </div>
    );
})