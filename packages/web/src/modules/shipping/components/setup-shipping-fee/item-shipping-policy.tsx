import { Dropdown, MenuProps, Switch } from "antd";
import { DIMENSION_MESUREMENT_UNIT, MASS_HAS_IN_RANGE, SIZE_HAS_IN_RANGE, SetupShippingFeeModal, WEIGHT_MEASUREMENT_UNIT } from "core-model";
import { SetupShippingFeeContextType } from "core-modules";
import { observer } from "mobx-react";
import { useContext, useMemo } from "react";
import { useTranslation } from "react-i18next";
import { CheckBox, IconBase } from "web-components";

interface IProps {
    item: SetupShippingFeeModal
    context: any
}

export const ItemShippingFeeByRegion = observer(({ item, context }: IProps) => {
    const [t, i18n, ready] = useTranslation("shipping", { keyPrefix: "setup_shipping_fee" })
    const { setCreate, setItemUpdate, } = useContext(context) as SetupShippingFeeContextType;

    let theTotalProvince = useMemo(() => {
        let theTotalProvince: any[] = []
        for (let i = 0; i < item.delivery_area.length; i++) {
            if (theTotalProvince.includes(item.delivery_area[i].province_gso_id)) {
            } else {
                theTotalProvince.push(item.delivery_area[i].province_gso_id)
            }
        }
        return theTotalProvince.length - 1
    }, [])



    const convertMassTypeToString = () => {
        if (item.mass?.mass_unit == WEIGHT_MEASUREMENT_UNIT.GRAM) {
            return t("gram")
        }
        if (item.mass?.mass_unit == WEIGHT_MEASUREMENT_UNIT.KILOGRAM) {
            return t("kilogram")
        }
        if (item.mass?.mass_unit == WEIGHT_MEASUREMENT_UNIT.PICULS) {
            return t("piculs")
        }
        if (item.mass?.mass_unit == WEIGHT_MEASUREMENT_UNIT.TONS) {
            return t("tons")
        }
        return null
    }
    const convertSizeTypeToString = () => {
        if (item.size?.size_unit == DIMENSION_MESUREMENT_UNIT.CENTERMETER) {
            return "cm"
        }
        if (item.size?.size_unit == DIMENSION_MESUREMENT_UNIT.METER) {
            return "m"
        }
        return null
    }

    const menus: MenuProps['items'] = [
        {
            icon: <IconBase icon='edit-outline' size={"16px"} />,
            key: 'edit',
            label: t('update')
        },
        {
            icon: <IconBase icon='delete-outline' size={"16px"} />,
            key: 'delete',
            label: t('delete')
        },
    ];
    const onSelectType = (key, item) => {
        console.log(item)
        if (key == 'edit') {
            setItemUpdate(item)
            setCreate(true);
        }
    }

    return (
        <div className="flex fex-row w-full py-2.5 px-3 group hover:shadow-md border-b items-center">
            <CheckBox />
            <div className="flex flex-1 flex-col space-y-1.5">
                <span className="font-medium text-md">{item.policy_name} ({item.delivery_area[0].country_name})</span>
                {item.delivery_area.length > 0 && item.delivery_area[0].province_name && <div className="flex flex-row items-center space-x-1">
                    <IconBase size={13} icon="location-outline" />
                    <div className="w-full">
                        <div className="flex flex-row space-x-1">
                            <span className="text-lmd">{item.delivery_area[0].province_name} </span>
                            {theTotalProvince > 0 && <span className="text-lmd text-blue-300">{t("and")} {theTotalProvince} {t("other_privince")}</span>}
                        </div>
                    </div>
                </div>}
            </div>
            <div className="flex flex-1 flex-col space-y-1.5">
                {item.mass?.mass_any == MASS_HAS_IN_RANGE.NOT_IN && <div></div>}
                {item.mass?.mass_any == MASS_HAS_IN_RANGE.BLONGTO && <span className=" text-lmd">{item.mass.mass_from} {t("to")} {item.mass.mass_to} {convertMassTypeToString()}</span>}
                {item.size?.size_any == SIZE_HAS_IN_RANGE.NOT_IN && <div></div>}
                {item.size?.size_any == SIZE_HAS_IN_RANGE.BLONGTO && <span className=" text-lmd">{item.size.size_from?.length} x {item.size.size_from?.width} x {item.size.size_from?.height} {t("to")} {item.size.size_to?.length} x {item.size.size_to?.width} x {item.size.size_to?.height} {convertSizeTypeToString()}</span>}
            </div>
            <div className="flex-[0.5]">  <Switch size="small" defaultChecked onChange={() => { }} /></div>
            <div className="w-10">
                <Dropdown
                    trigger={["click"]}
                    menu={{
                        items: menus,
                        selectable: true,
                        onClick: ({ key }) => {
                            onSelectType(key, item)
                        }
                    }}
                >
                    <button className=''>
                        <IconBase icon='more-2' size={'20px'} />
                    </button>
                </Dropdown>
            </div>
        </div>
    )

})