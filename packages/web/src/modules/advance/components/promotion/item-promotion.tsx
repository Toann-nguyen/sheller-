import { Dropdown, MenuProps } from "antd"
import { CreatePromotionModel } from "core-model"
import { observer } from "mobx-react"
import { useTranslation } from "react-i18next"
import { Colors } from "web-assets"
import { IconBase } from "web-components"

interface IProps {
    item: CreatePromotionModel
    context: any
}

export const ItemPromotion = observer(({ item, context }: IProps) => {
    const { t, } = useTranslation("promotion")
    const items: MenuProps['items'] = [
        {
            icon: <IconBase icon='eye-outline' size={"16px"} />,
            key: '1',
            label: t('see_return')
        },
        {
            icon: <IconBase icon='edit-outline' size={"16px"} />,
            key: '2',
            label: t('update')
        },
        {
            icon: <IconBase icon='delete-outline' size={"16px"} />,
            key: '3',
            label: t('delete')
        },
    ];
    return <div className="w-full flex items-center p-3">
        <div className="w-1/3 flex flex-col space-y-2">
            <span className="font-medium text-llg">Khuyến mại Tết 2024</span>
            <div className="flex items-center space-x-1">
                <IconBase icon="sale-outline" size={"16px"} />
                <span>{t("code")}: TET2024 </span>
            </div>
            <div className="flex w-full space-x-8 items-center">
                <div className="flex items-center space-x-1">
                    <IconBase icon="clock-outline" size={"16px"} />
                    <span>{t("start")}: 02/11/2023 </span>
                </div>
                <div className="flex items-center space-x-1">
                    <IconBase icon="clock-outline" size={"16px"} />
                    <span>{t("end")}: 02/11/2023 </span>
                </div>
            </div>
        </div>
        <div className="w-1/4 flex flex-col">
            <span className="text-lxs text-gray-500">{t("type_promotion")} </span>
            <span>Chiết khấu theo từng sản phẩm</span>
        </div>
        <div className="w-1/5 flex flex-col">
            <span className="text-lxs text-gray-500">{t("excess_vote")} </span>
            <span>12</span>
        </div>
        <div className="w-1/6">
            <IconBase color={Colors.blue[500]} icon="switchon" size={"23px"} />
        </div>
        <div className="w-1/12 flex justify-end items-start">
            <Dropdown
                trigger={["click"]}
                menu={{
                    items: items,
                }}
            >
                <button onClick={(e) => e.preventDefault()}>
                <IconBase icon="more-2" color={Colors.gray[500]} size={18} />
                </button>
            </Dropdown>
   
        </div>
    </div>
})