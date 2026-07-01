import { Dropdown } from "antd";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase, InputBox, RadioGroup } from "web-components";
import { PackageItemInOrder } from "./package-item-in-order";

export const PacksInOrders = observer(() => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const placeholdersString = t("find_package_code");
    return <div className="flex flex-col h-[80vh]">
        {/* search package */}
        <div className='w-full flex flex-col'>
            <div className=' flex flex-row items-center px-4 py-3'>
                <span className='text-lmd font-medium '>{t('order')}:</span>
                <RadioGroup
                    className='flex items-center text-lmd font-medium'
                    data={[
                        {
                            value: "nomal",
                            label: t('nomal')
                        },
                        {
                            value: "cod",
                            label: "COD"
                        }
                    ]}
                />
            </div>
            <div className='flex flex-row px-4 gap-2'>
                <InputBox className="w-full" placeholder={placeholdersString} />
                <Dropdown
                    disabled
                >
                    <div className='border flex flex-row items-center gap-1 px-1'>
                        <IconBase icon='sort-down-outline' size={12} color={Colors.gray[700]} />
                        <span className="text-xs">(F10)</span>
                        <IconBase icon='arrowdown' size={12} color={Colors.gray[700]} />
                    </div>
                </Dropdown>
            </div>
        </div>
        {/* indicator */}
        <div className='bg-gray-50 flex flex-row justify-between mt-4 px-4 py-2'>
            <span className=''>{t("have_all")} 15 {t("package")}</span>
            <div className='flex flex-row justify-between items-center gap-5'>
                <span className='text-lxs text-blue-400 font-normal underline'>{t("select_all")}</span>
                <div className='flex flex-row items-center gap-1'>
                    <span className='text-lxs font-normal'>1-5 {t("of")} 15 {t("package")}</span>
                    <IconBase icon="arrowleft" size={"14px"} className="text-gray-700 hover:text-gray-400" />
                    <IconBase icon="arrowright" size={"14px"} className="text-gray-700 hover:text-gray-400" />
                </div>
            </div>
        </div>
        {/* package */}
        <div className='w-full h-full overflow-y-auto'>
            {[1, 2, 3, 4].map((item, index) =>
                <PackageItemInOrder key={index} />
            )}
        </div>
    </div>
})