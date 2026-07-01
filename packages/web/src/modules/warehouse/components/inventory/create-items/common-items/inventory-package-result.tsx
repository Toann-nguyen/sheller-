import { Dropdown, MenuProps } from 'antd';
import { useCreateInventorysContext } from 'core-modules';
import { InventoryPackageExtend } from 'core-server';
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonIcon, CheckBox, InputEditing } from "web-components";
import { DropDownPositionSelect } from '../../dropdown-position-select';

interface Iprops {
    item: InventoryPackageExtend
}

export const InventoryPackageResult = observer(({ item }: Iprops) => {
    const [t, i18n, ready] = useTranslation('inventory', { keyPrefix: 'create_inventory' });
    const { data } = useCreateInventorysContext()

    const handleMenuClick: MenuProps['onClick'] = async (e) => {
        if (e.key == "1") {
            item.quality = t("product_not_found")!
        }
        if (e.key == "2") {
            item.quality = t("bad_quality")!
        }
        if (e.key == "3") {
            item.quality = t("good_quality")!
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
        <div className="flex flex-[2] flex-col border-x-[1px] relative">
            <div className="flex pt-2 flex-col px-3 pb-2 border-b-[1px]">
                <div className="flex flex-row mb-2">
                    <span className="w-full text-lmd font-medium">{t("inventory_resault")}</span>
                    <Dropdown
                        className="absolute top-0 right-1"
                        trigger={["click"]}
                        menu={{
                            items: selectProductOpt,
                            onClick: handleMenuClick,
                        }}>
                        <ButtonIcon icon={"more-2"} size={"xxs"} color={Colors.gray[500]} />
                    </Dropdown>
                </div>
                <div className="flex flex-row space-x-1">
                    <div className={"px-3 py-2 flex-1 bg-blue-50"}>
                        <div className="h-[49px] w-full text-md text-gray-500">
                            <InputEditing
                                value={item && item?.quality} onChange={(value) => { item!.quality = value; }}
                                className='w-full border-b-[1px]'
                                placeholder={t("quality") || ""} />
                            {item.error_check_quality && <span className=' font-normal text-lsm text-red-300'>{t(item.error_check_quality)}</span>}
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex py-2 flex-col  border-b-[1px]">
                <div className="flex flex-row items-center px-3">
                    <CheckBox
                        checked={Boolean(item?.isChosePosition)}
                        onChange={() => {
                            if (Boolean(item?.isChosePosition)) {
                                item!.isChosePosition = 0
                            } else {
                                item!.isChosePosition = 1
                            }
                        }}
                        size="xs" />
                    <span className="text-lmd font-medium">{t("positions")}</span>
                </div>
                {Boolean(item?.isChosePosition) &&
                    <div className="flex flex-col w-1/4 bg-gray-50 h-[50px] mx-3 py-1 px-2">
                        <DropDownPositionSelect
                            value={item.position?.name}
                            onSelect={(value) => { item.position = value }}
                            className="w-[80%]" />
                    </div>}
                <div className='px-3'>
                    {item.error_check_position && <span className=' font-normal text-lsm text-red-300'>{t(item.error_check_position)}</span>}
                </div>
            </div>
            {/* view history */}
            {/* <div className="w-full bg-gray-50 flex flex-col px-2 py-2 space-y-1">
                <div className="flex flex-row space-x-1 items-center">
                    <span className="text-gray-900 text-lmd font-medium">{t("check_history")}:</span>
                    <span className="text-gray-500 text-lxs">({t("recently_update")}: {item?.viewHistory?.last_update != null ? moment(item?.viewHistory?.last_update).format("HH:mm DD-MM-YYYY") : t("not_update")})</span>
                </div>
                <div className="flex flex-row space-x-2">
                    <span className="text-gray-900 text-lmd font-medium">{t("position")}</span>
                    <span className="text-gray-900 text-lmd">{item?.viewHistory?.recent_update_position?.name}</span>
                </div>
                <span className="text-lmd"><span className="text-gray-900 text-lmd font-medium">{t("quality")}</span>: {item?.viewHistory?.recent_update_quality || t("not_update")}</span>
            </div> */}
        </div>
    )
})