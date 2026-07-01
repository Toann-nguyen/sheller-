import { useCreateProductSettingPriceContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { DropdownAddPriceList } from "./dropdown-add-price-list";
import { ItemObjectOnlyUnitProductDetail } from "./item-object-only-unit-product-detail";
import { ItemObjectSettingPriceProductDetail } from "./item-object-setting-price-product-detail";

export const GroupSettingPriceProductDetail = observer(() => {
    const [t, i18n, ready] = useTranslation('product', { keyPrefix: 'create_setting_price' });
    const { data, addNewObjectGroup2 } = useCreateProductSettingPriceContext();

    return (
        <div className='flex flex-col px-3 mt-3 space-y-3'>

            {data.classify?.length === 0 && data.objects.map((object, i) =>
                <ItemObjectOnlyUnitProductDetail key={i} item={object} index={i} />
            )}
            {(data?.classify && data.classify?.length > 0) && data.objects_with_classify?.map((object, i) =>
                <ItemObjectSettingPriceProductDetail key={i} item={object} index={i} />
            )}
            <div className="m-3 w-[220px]">
                <DropdownAddPriceList
                    label="Thêm bảng giá"
                    onSelect={(value) => {
                        // item.object = [...item?.object!, value]
                        addNewObjectGroup2(value)
                    }}
                    excludeIds={data?.objects_with_classify?.map(x => x.object?.map(obj => obj?.id)).flat()}
                />
            </div>
        </div>
    );
})