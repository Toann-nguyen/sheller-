import { useProductDetailContext } from "core-modules";
import DOMPurify from 'dompurify';
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";

export const ListDescriptionProductDetail = observer(() => {
    const { t } = useTranslation('product', { keyPrefix: 'detail' });

    const { dataDetail } = useProductDetailContext();

    // Làm sạch chuỗi HTML bằng DOMPurify
    const cleanHTML: string = DOMPurify.sanitize(dataDetail?.description);
    return (
        <div className="mx-3 mb-3 border border-gray-100  rounded-[1px]">
            <div className="text-llg font-medium p-3">{t('description')}</div>
            <div className="px-3 pb-3" dangerouslySetInnerHTML={{ __html: cleanHTML }}>
                { }
            </div>
        </div>
    )
}
)