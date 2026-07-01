import { ProductForAgencyModel } from "core-model"
import { useCreateAgencyDistributionContext } from "core-modules";
import { observer } from "mobx-react"
import { useTranslation } from "react-i18next";
import { ButtonIcon } from "web-components";



export const FilterProductStep3 = observer(({

}) => {
    const [t] = useTranslation('distribution-agency')
    const { currentPage, setCurrentPage, totalPages, totalProducts, pageSize } = useCreateAgencyDistributionContext();

    const onPrev = () => {
        if (currentPage > 1) setCurrentPage(currentPage - 1);
    };
    const onNext = () => {
        if (currentPage < totalPages) setCurrentPage(currentPage + 1);
    };

    const showIndexTemp = (currentPage - 1) * pageSize + 1;
    return (
        <div className="flex flex-row h-[38px] items-center justify-between bg-gray-50 px-3">
            <div className="flex flex-row items-center space-x-2">
                <span className="text-gray-900">{t("all_products")}</span>
            </div>
            <div className="row">
                {totalProducts > 0 &&
                    <div className="flex flex-row items-center">
                        <span className="text-xs mr-2 text-gray-800">{showIndexTemp}-{pageSize} {t('of')} {totalProducts}</span>
                        <ButtonIcon icon="arrowleft"
                            onClick={onPrev}
                            size="xs"
                            className="bg-gray-50"
                        />
                        <ButtonIcon icon="arrowright"
                            onClick={onNext}
                            size="xs"
                            className="bg-gray-50"
                        />
                    </div>
                }
            </div>
        </div>
    )
})