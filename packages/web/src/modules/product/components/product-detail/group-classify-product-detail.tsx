import { useCreateProductSettingPriceContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ItemObjectWithClassifyProductDetail } from "./item-object-with-classify-product-detail";

export const GroupClassifyProductDetail = observer(() => {
    const [t, i18n, ready] = useTranslation('product', { keyPrefix: 'create_setting_price' });
    const { data, addNewObjectGroup } = useCreateProductSettingPriceContext();

    return (
        <div className='flex space-y-3'>

            {(data?.classify && data.classify?.length > 0) && data.objects_with_classify.slice(0, 1)?.map((object, i) =>
                <ItemObjectWithClassifyProductDetail key={i} item={object} index={i} />
            )}
        </div>
    );
})