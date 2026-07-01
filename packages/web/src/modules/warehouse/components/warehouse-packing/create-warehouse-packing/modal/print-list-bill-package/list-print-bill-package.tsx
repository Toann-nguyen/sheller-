import { PAPER_SIZE_PACKAGES, useCreatePrintListBillPackageModalContext } from "core-modules";
import { PackingPackageModel } from "core-server";
import { observer } from "mobx-react";
import { Item2stamp72PrintBillPackage } from "./item-print-bill-package/item-2stamp-72-print-bill-package";
import { Item2stamp74PrintBillPackage } from "./item-print-bill-package/item-2stamp-74-print-bill-package";
import { ItemA6PrintBillPackage } from "./item-print-bill-package/item-A6-print-bill-package";
import { ItemPrintA770BillPackage } from "./item-print-bill-package/item-A7-70-print-bill-package";
import { ItemPrintA775BillPackage } from "./item-print-bill-package/item-A7-75-print-bill-package";
import { ItemPrintSquareBillPackage } from "./item-print-bill-package/item-square-print-bill-package";
interface IProps {
    packages: PackingPackageModel[];
}
export const ListPrintBillPackage = observer(({ packages }: IProps) => {
    const { dataCreate } = useCreatePrintListBillPackageModalContext();
    if (dataCreate.selectedItemCodes && dataCreate.stamp_choose === 1) {
        packages = dataCreate.selectedItemCodes
    }
    
    return (
        <div className='w-2/3 overflow-y-auto bg-gray-100 py-5 flex flex-col items-center' >
            <div className="flex flex-col space-y-2"  >
                {packages?.map((item, index) => (
                    <div key={index}>
                        {dataCreate.display_description === 1 && !dataCreate.display_content &&
                            dataCreate.type_paper === PAPER_SIZE_PACKAGES.FULL_70X100MM
                            && <ItemPrintA770BillPackage item={item} />
                        }

                        {dataCreate.display_description === 1 && dataCreate.display_content
                            && dataCreate.type_paper === PAPER_SIZE_PACKAGES.FULL_100X150MM &&
                            <ItemA6PrintBillPackage item={item} />
                        }
                        {dataCreate.display_description === 1 && !dataCreate.display_content
                            && dataCreate.type_paper === PAPER_SIZE_PACKAGES.FULL_75X100MM &&
                    
                                <ItemPrintA775BillPackage item={item} />
       
                        }
                        {dataCreate.display_description === 0 && dataCreate.display_receiver &&
                            dataCreate.type_paper === PAPER_SIZE_PACKAGES.SIMPLE_50X50MM &&
                            <ItemPrintSquareBillPackage item={item} />
                        }
                    </div>
                ))}
                <div className="grid grid-cols-2 gap-y-4 " >
                    {packages?.map((item, index) => (
                        <>
                            {dataCreate.display_description === 0 && !dataCreate.display_receiver && dataCreate.type_paper === PAPER_SIZE_PACKAGES.SIMPLE_74X22MM &&
                                <Item2stamp74PrintBillPackage item={item} key={index} />
                            }
                        </>
                    ))}
                </div>
                <div className="grid grid-cols-2 gap-y-4 ">
                    {packages?.map((item, index) => (
                        <>
                            {dataCreate.display_description === 0 && !dataCreate.display_receiver && dataCreate.type_paper === PAPER_SIZE_PACKAGES.SIMPLE_72X22MM &&
                                <Item2stamp72PrintBillPackage key={index} item={item} index={index} />
                            }
                        </>
                    ))}

                </div>
            </div>

        </div>
    )
})