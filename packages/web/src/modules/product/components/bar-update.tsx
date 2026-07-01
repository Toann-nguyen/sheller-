import { useProductDetailContext } from "core-modules"
import { useTranslation } from "react-i18next"
import { Colors } from "web-assets"
import { hideLoading, showLoading } from "web-common"
import { IconBase } from "web-components"

interface IProps {
    onSubmited?: () => void
    classNames?: string
    closeButton?: () => void
}

export const BarUpdateProductDetail = ({ onSubmited, classNames, closeButton }: IProps) => {
    const [t] = useTranslation("product", { keyPrefix: "detail" })
    const { getDataDetail } = useProductDetailContext()
    const handleClose = async () => {
        await showLoading()
        await getDataDetail()
        await closeButton!()
        await hideLoading()
    }
    return <div className={classNames ? classNames : 'p-3 flex items-center justify-end border-t border-gray-100 gap-3'}>
        < button
            onClick={async () => {
                handleClose()
            }}
            className=" px-3 py-1 hover:bg-gray-100 rounded-sm" >
            {t("cancel")}
        </button >
        <button
            onClick={onSubmited}
            className="flex items-center px-3 py-1.5 bg-blue-600 rounded-sm hover:bg-blue-700"
        >
            <IconBase icon="complete" className="mr-2" size={16} color={Colors.white} />
            <span className="text-lmd text-white" >{t('save')}</span>
        </button>
    </div >
}