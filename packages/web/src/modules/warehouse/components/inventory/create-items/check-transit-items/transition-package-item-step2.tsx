import { Dropdown, MenuProps } from "antd";
import { useCreateInventorysContext } from "core-modules";
import { InventoryTransitBillModel } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonIcon } from "web-components";
import { PackageOfTransitionBillStep2 } from "./package-of-transition-bill-step2";
interface Iprop {
    item: InventoryTransitBillModel
    index?: any
}

export const TransitionPackageItemStep2 = observer(({ item }: Iprop) => {
    const [t, i18n, ready] = useTranslation('inventory', { keyPrefix: 'create_inventory' });
    const { data } = useCreateInventorysContext()

    const handleMenuClick: MenuProps['onClick'] = async (e) => {
        if (e.key == "1") {
            item?.packages?.forEach(el => {
                el.quality = t("product_not_found")!
            })
        }
        if (e.key == "2") {
            item?.packages?.forEach(el => {
                el.quality = t("bad_quality")!
            })
        }
        if (e.key == "3") {
            item?.packages?.forEach(el => {
                el.quality = t("good_quality")!
            })
        }
    };

    const selectProductOpt: MenuProps['items'] = [
        {
            label: t("product_not_found"),
            key: '1',
        },
        {
            label: t("bad_quality"),
            key: '2',
        },
        {
            label: t("good_quality"),
            key: '3',
        },
    ];

    return (
        <div className="w-full">
            <div className="w-full px-3 py-2 flex flex-row items-center justify-between border-b-[1px] bg-gray-50">
                <div className="flex flex-col justify-center space-y-1">
                    <span className="text-lmd font-medium text-black line-clamp-1">{item?.code}</span>
                    <span className="text-lxs text-gray-700">{t("date_create")}: {moment(item?.created_at).format("HH:MM DD/MM/YY")}</span>
                </div>
                <Dropdown
                    className=""
                    trigger={["click"]}
                    menu={{
                        items: selectProductOpt,
                        onClick: handleMenuClick,
                    }}>
                    <ButtonIcon icon={"more-2"} size={"xxs"} color={Colors.gray[500]} />
                </Dropdown>
            </div>
            {item.packages && item.packages?.length > 0 && item.packages.map((pack, index) => (
                <PackageOfTransitionBillStep2 key={index} item={pack} index={index} />
            ))}
        </div >
    )
})

