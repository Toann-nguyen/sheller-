import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";

export const TabDetailAndTechnique = observer(() => {
        const [t] = useTranslation('product', { keyPrefix: 'detail' });
        return (
            <div className="m-3 border border-gray-100 h-[100vh]">
                <div className="flex flex-col gap-2 p-3 text-gray-700">
                    <div className="flex gap-2">
                        <span className="w-[160px] text-right">{t('warranty_type')}:</span>
                        <span >12 tháng</span>
                        <div className="text-md"></div>
                    </div>
                    <div className="flex gap-2">
                        <span className="w-[160px] text-right">{t('air_filter_type')}:</span>
                        <span >Bộ lọc HEPA</span>
                    </div>
                    <div className="flex gap-2">
                        <span className="w-[160px] text-right">{t('air_flow')}:</span>
                        <span >900CFM</span>
                    </div>
                    <div className="flex gap-2">
                        <span className="w-[160px] text-right">{t('weight')}:</span>
                        <span >6700 gram</span>
                    </div>
                    <div className="flex gap-2">
                        <span className="w-[160px] text-right">{t('size')}:</span>
                        <div className="flex gap-1">
                            <span>{t('long')}:</span>
                            <span >65 cm</span>
                            {'-'}
                            <span>{t('width')}:</span>
                            <span >35 cm</span>
                            {'-'}
                            <span>{t('height')}:</span>
                            <span >35 cm</span>
                        </div>
                        <span></span>
                    </div>
                    <div className="flex gap-2">
                        <span className="w-[160px] text-right">{t('room_area')}:</span>
                        <span >65 m2</span>
                    </div>
                    <div className="flex gap-2">
                        <span className="w-[160px] text-right">{t('cadr_rating')}:</span>
                        <span >200 CFM</span>
                    </div>
                    <div className="flex gap-2">
                        <span className="w-[160px] text-right">{t('power_consumption')}:</span>
                        <span >45W/giờ</span>
                    </div>
                    <div className="flex gap-2">
                        <span className="w-[160px]  text-right">{t('air_filtration_function')}:</span>
                        <span className="">Chống vi khuẩn</span>
                    </div>

                </div>
            </div>
        )
    }
)