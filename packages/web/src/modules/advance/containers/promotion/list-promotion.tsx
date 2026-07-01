import { StatusAdvance } from "core-assets";
import { CreatePromotionModel, PROMOTION_TYPE } from "core-model";
import { PromotionContext, PromotionContextType, PromotionsProvider } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { BaseList2 } from "src/based/containers/base-list-2";
import { ItemPromotion } from "../../components/promotion/item-promotion";
import { FilterDefaultPromotion } from "./filter-default-promotion";

interface IProps {
    type: PROMOTION_TYPE
}
export const ListPromotionContainer = observer(({ type }: IProps) => {
    const [t] = useTranslation('promotion');
    const dataSort = [
        {
            key: '-' + StatusAdvance.created_at,
            label: t('created_at_new') || ''
        },
        {
            key: '+' + StatusAdvance.created_at,
            label: t('created_at_old') || ''
        }
    ];

    return <PromotionsProvider type={type}>
        <BaseList2<CreatePromotionModel, PromotionContextType>
            filterDefault={<FilterDefaultPromotion />}
            renderItem={(item, index) => <ItemPromotion context={PromotionContext} item={item} key={index} />}
            context={PromotionContext}
            label={t("header")!}
            dataSort={dataSort}
        />
    </PromotionsProvider>
})
