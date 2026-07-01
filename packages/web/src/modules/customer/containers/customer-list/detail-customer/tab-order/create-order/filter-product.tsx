import { ProductListingsContextType } from "core-modules";
import { observer } from "mobx-react";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonIcon } from "web-components";
interface IProps {
    context: any;
}
export const FilterProduct = observer(({ context }: IProps) => {
    const [t, i18n, ready] = useTranslation('order', { keyPrefix: "filter" });
    const { total, onPrev, onNext, pageSize, indexPage, setGrid, isGrid, categorySelect } = useContext(context) as ProductListingsContextType;

    let pageSizeTemp = pageSize * indexPage;
    if (pageSize * indexPage >= total) {
        pageSizeTemp = total;
    }
    let showIndexTemp = 1;
    if (indexPage > 1) {
        showIndexTemp = indexPage * pageSize - pageSize;
    }
    return <div className="flex flex-row h-[38px] items-center justify-between bg-gray-50 px-3">
        <div className="flex flex-row items-center space-x-2">
            <span className="text-gray-900">{categorySelect?.name ? categorySelect?.name : t("all_product")}</span>
        </div>
        <div className="row">
            {total > 0 &&
                <div className="flex flex-row items-center">
                    <span className="text-xs mr-2 text-gray-800">{showIndexTemp}-{pageSizeTemp} {t('of')} {total}</span>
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
                    <ButtonIcon
                        icon='numberedlist-outline'
                        size="xs"
                        onClick={() => {
                            setGrid(false);
                        }}
                        color={!isGrid ? Colors.blue[500] : Colors.gray[500]}
                    />
                    <ButtonIcon
                        icon='grid'
                        size="xs"
                        onClick={() => {
                            setGrid(true);
                        }}
                        color={isGrid ? Colors.blue[500] : Colors.gray[500]}
                    />
                </div>
            }
        </div>
    </div>
})