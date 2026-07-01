import { useCompanyDetailContext } from "core-modules";
import { useTranslation } from "react-i18next";
import { ButtonIcon } from "web-components";
interface IProps<T, F> {
    label?: string;
    context?: any;
}
export const ListToolbarCompanyDetail = <T, F>({ label, context }: IProps<T, F>) => {
    const { indexPage, pageSize, total, onNext, onPrev } = useCompanyDetailContext();
    const [t, i18n, ready] = useTranslation( 'company', { keyPrefix: 'detail' })

    let pageSizeTemp = pageSize * indexPage;
    if (pageSize * indexPage >= total) {
        pageSizeTemp = total;
    }
    let showIndexTemp = 1;
    if (indexPage > 1) {
        showIndexTemp = indexPage * pageSize - pageSize;
    }

    return (
        <div className="h-[32px] min-w-[440px] flex-none px-3 flex justify-between items-center bg-gray-50 border-b border-gray-100">
            <div></div>
            {total > 0 &&
                <div className="flex flex-row items-center">
                    <span className="text-xs mr-2 text-gray-800">{showIndexTemp}-{pageSizeTemp} {t('of')} {total} {label ? label : ""}</span>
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
    );
}
