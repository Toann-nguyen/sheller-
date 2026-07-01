import { mdiRadioboxBlank, mdiRadioboxMarked } from "@mdi/js";
import Icon from "@mdi/react";
import { PAPER_SIZE_PACKAGES, useCreatePrintListBillPackageModalContext } from "core-modules";
import { PackingPackageModel } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { CheckBox, RadioGroup } from "web-components";
interface IProps {
    packages?: PackingPackageModel[];
}
export const CreateSimplePrintListBillPackage = observer(({ packages }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse-packing', { keyPrefix: 'print_list_bill_package_modal' });
    const { dataCreate } = useCreatePrintListBillPackageModalContext();
    if (dataCreate.type_paper == PAPER_SIZE_PACKAGES.SIMPLE_50X50MM) {
        dataCreate.display_receiver = true
    } else {
        dataCreate.display_receiver = false
    }
    if (dataCreate.display_receiver == false) {
        dataCreate.display_mass = false
    }
    const handleCheckboxChange = (itemCode) => {
        const newSelectedItems = new Map(dataCreate.selectedItems);
        newSelectedItems.set(itemCode, !dataCreate.selectedItems.get(itemCode));
        dataCreate.selectedItems = newSelectedItems
        const selectedCodes = Array.from(newSelectedItems.entries())
            .filter(([code, isSelected]) => isSelected)
            .map(([code]) => code);
        dataCreate.selectedItemCodes = selectedCodes
    };
    const dataTemplateSize = [
        {
            typeName: "2stamp",
            typeOption: [
                {
                    size: PAPER_SIZE_PACKAGES.SIMPLE_72X22MM,
                    label: "72x22mm"
                },
                {
                    size: PAPER_SIZE_PACKAGES.SIMPLE_74X22MM,
                    label: "74X22mm"
                }
            ],
            img: "/images/image2Stamp.png"
        },
        {
            typeName: "square",
            typeOption: [
                {
                    size: PAPER_SIZE_PACKAGES.SIMPLE_50X50MM,
                    label: "50X50mm"
                },
            ],
            img: "/images/image-square.png"
        },


    ]
    
    return (
        <div className=' text-black'>
            <div className=" text-lmd">
                <CheckBox primary size="xs" checked={dataCreate.display_code_order} label={t("code_order")!} />
                {dataCreate.type_paper !== PAPER_SIZE_PACKAGES.SIMPLE_50X50MM
                    ? <>
                        <div className="flex items-center space-x-1 text-gray-300"><CheckBox primary size="xs" /> <span>{t("receiver")}</span></div>
                        <div className="flex items-center space-x-1 text-gray-300"><CheckBox primary size="xs" /> <span>{t("mass_max")}</span></div>
                    </>
                    : <>
                        <CheckBox primary size="xs" checked={dataCreate.display_receiver} onChange={() => { dataCreate.display_receiver = !dataCreate.display_receiver }} label={t("receiver")!} />
                        <CheckBox primary size="xs" checked={dataCreate.display_mass} onChange={() => { dataCreate.display_mass = !dataCreate.display_mass }} label={t("mass_max")!} />
                    </>}
            </div>
            <div className="bg-gray-50 px-2 py-2 font-medium text-llg ">{t("setup_stamps")}</div>
            <div className="px-3 py-2 flex">
                <span className="w-1/3 text-lxs text-gray-700">{t("stamp_order")}</span>
                <div className="w-2/3">
                    <RadioGroup primary data={[
                        {
                            value: 0,
                            label: `${t("all")}(${packages?.length}) `
                        },
                        {
                            value: 1,
                            label: t("option")
                        }
                    ]} vertical value={dataCreate.stamp_choose} onChange={(value) => { dataCreate.stamp_choose = value }} />
                </div>
            </div>
            {dataCreate.stamp_choose == 1
                && <div className="flex justify-end items-end px-2">
                    <div className="w-[199px] h-[94px] rounded-sm bg-gray-50 px-2 pl-2 overflow-y-auto  ">
                        <span className="text-blue-400 text-lxs">Tất cả</span>
                        {packages?.map((itemCode, index) => (
                            <CheckBox primary
                                checked={dataCreate.selectedItems.get(itemCode) || false}
                                key={index}
                                className="text-lxs"
                                size="xs"
                                label={itemCode.code}
                                onChange={() => handleCheckboxChange(itemCode)} />
                        ))}

                    </div>
                </div>}
            <div className="flex space-x-5 px-3 py-2">
                <span>{t("copy")}</span>
                <div className="w-14 bg-gray-50 px-1 "> 1 </div>
            </div>
            <div className="bg-gray-50 px-2 py-3 font-medium text-llg ">{t("paper_setting")}</div>
            {dataTemplateSize.map((item, index) => <div className="border-b py-2 px-2" key={index}>
                <span className="text-llg font-medium py-1 px-2">{t(item.typeName)}</span>
                <div className="flex justify-between pl-2">
                    <div className='flex flex-col space-y-2'>
                        {item.typeOption.map((el, index) =>
                            <button key={index} className='flex flex-row space-x-2 items-center'
                                onClick={() => dataCreate!.type_paper = el.size}
                            >
                                <Icon
                                    path={dataCreate?.type_paper == el.size ? mdiRadioboxMarked : mdiRadioboxBlank}
                                    size={'12px'}
                                    color={dataCreate?.type_paper == el.size ? Colors.blue[600] : Colors.gray[800]}
                                />
                                <span className='text-lmd text-gray-900'>{el.label}</span>
                            </button>
                        )}
                    </div>
                    <img className="w-20 h-20 object-cover" src={item.img} />
                </div>
            </div>)}
        </div>
    )
})