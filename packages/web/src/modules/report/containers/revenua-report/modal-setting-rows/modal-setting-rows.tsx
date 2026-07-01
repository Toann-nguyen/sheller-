import { observer } from "mobx-react";
import { useTranslation } from 'react-i18next';
import { Colors } from "web-assets";
import { ButtonBase, CheckBox, IconBase } from "web-components";
import './modal-setting-rows.css';
interface IProps {
    onCloseModal: (value: boolean) => void;
}

export const ModalSettingRows = observer(({ onCloseModal }: IProps) => {
    const [t, i18n, ready] = useTranslation('revenua-report');
    const dataStats = [
        {
            key: 1,
            label: t("stats1")
        },
        {
            key: 2,
            label: t("stats2")
        },
        {
            key: 3,
            label: t("stats3")
        },
        {
            key: 4,
            label: t("stats4")
        },
        {
            key: 5,
            label: t("stats5")
        },
        {
            key: 6,
            label: t("stats6")
        },
        {
            key: 7,
            label: t("stats7")
        },
        {
            key: 8,
            label: t("stats8")
        },
        {
            key: 9,
            label: t("stats9")
        },
        {
            key: 10,
            label: t("stats10")
        },
        {
            key: 11,
            label: t("stats11")
        },
        {
            key: 12,
            label: t("stats12")
        },
        {
            key: 13,
            label: t("stats13")
        },
        {
            key: 14,
            label: t("stats14")
        },
        {
            key: 15,
            label: t("stats15")
        },
        {
            key: 16,
            label: t("stats16")
        },
        {
            key: 17,
            label: t("stats17")
        },
        {
            key: 18,
            label: t("stats18")
        },
        {
            key: 19,
            label: t("stats19")
        },
        {
            key: 20,
            label: t("stats20")
        },
        {
            key: 21,
            label: t("stats21")
        }

    ]
    const dataCustomer = [
        {
            key: 1,
            label: t("customer1")
        },
        {
            key: 2,
            label: t("customer2")
        },
        {
            key: 3,
            label: t("customer3")
        },
        {
            key: 4,
            label: t("customer4")
        },
    ]
    const dataProductCheckbox = [
        {
            key: 1,
            label: t("product1")
        },
        {
            key: 2,
            label: t("product2")
        },
        {
            key: 3,
            label: t("product3")
        },
        {
            key: 4,
            label: t("product4")
        },
        {
            key: 6,
            label: t("product6")
        },
        {
            key: 7,
            label: t("product7")
        },
        {
            key: 8,
            label: t("product8")
        },
        {
            key: 9,
            label: t("product9")
        },
        {
            key: 10,
            label: t("product10")
        },
    ]
    return (
        <div className='flex flex-col justify-between w-full'>
            <div className='h-[52px] flex flex-row justify-between items-center  w-full border-b px-4 border-gray-100'>
                <span className='text-llg text-black font-medium'>{t('setting_rows')}</span>
                <button onClick={() => { onCloseModal(false) }}>
                    <IconBase icon='close-outline' size={20} color={Colors.black} />
                </button>
            </div>
            <div className="w-full h-full p-3 border-b">
                <CheckBox className="font-medium " label={t("stats")!} size="xs" />
                <div className=" w-full  flex-wrap grid grid-rows-5  grid-cols-4 space-y-1.5">
                    {dataStats.map((temp, index) => <CheckBox key={index} label={temp.label} size="xs" />)}
                </div>
            </div>
            <div className="w-full p-3 border-b">
                <CheckBox className="font-medium " label={t("customer")!} size="xs" />
                <div className=" w-full  flex-wrap grid grid-rows-1  grid-cols-4 space-y-1.5">
                    {dataCustomer.map((temp, index) => <CheckBox key={index} label={temp.label} size="xs" />)}
                </div>
            </div>
            <div className="w-full h-full p-3 border-b">
                <CheckBox className="font-medium " label={t("product")!} size="xs" />
                <div className=" w-full  flex-wrap grid grid-rows-3  grid-cols-4 space-y-1.5">
                    {dataProductCheckbox.map((temp, index) => <CheckBox key={index} label={temp.label} size="xs" />)}
                </div>
            </div>
            <div className="p-3 w-full flex justify-end space-x-2">
                <ButtonBase className="" onClick={() => onCloseModal(false)} label={t("cancle")!} size="xs" />
                <ButtonBase iconLeft="save-outline" onClick={() => onCloseModal(false)} template="ActionBlueOutline" label={t("back_default")!} size="xs" />
                <ButtonBase iconLeft="save-outline" onClick={() => onCloseModal(false)} template="ActionBlue" label={t("confirm")!} size="xs" />
            </div>
        </div>
    );
})