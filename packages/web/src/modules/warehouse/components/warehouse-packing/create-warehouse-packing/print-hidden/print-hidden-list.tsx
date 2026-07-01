import { PAPER_SIZE_PACKAGES, useCreatePrintListBillPackageModalContext } from "core-modules"
import { observer } from "mobx-react"
import { forwardRef } from "react"
import "./print-hidden-list.css"
import { Item100x150mm } from "./print-item/item-100x150mm"
import { Item50x50mm } from "./print-item/item-50x50mm"
import { Item70x100mm } from "./print-item/item-70x100mm"
import { Item72x22mm } from "./print-item/item-72x22mm"
import { Item74x22mm } from "./print-item/item-74x22mm"
import { Item75x100mm } from "./print-item/item-75x100mm"
interface Iprops {
    refObject?: React.RefObject<any>
    packages?: any[]
}
export const PrintHiddenList = observer(forwardRef(({ refObject, packages }: Iprops, ref) => {
    const { dataCreate } = useCreatePrintListBillPackageModalContext();
    if (dataCreate.selectedItemCodes && dataCreate.stamp_choose === 1) {
        packages = dataCreate.selectedItemCodes
    }

    return <div className=" w-full h-full  flex-col items-center p-0">
        {dataCreate.display_description === 1 && !dataCreate.display_content &&
            dataCreate.type_paper === PAPER_SIZE_PACKAGES.FULL_75X100MM &&
            <div className="w-full h-full flex flex-col  items-center print-hidden-list" ref={refObject} >
                {packages?.map((item, index) => (
                    <Item75x100mm item={item} key={index} />
                ))}
            </div>
        }
        {dataCreate.display_description === 1 && !dataCreate.display_content &&
            dataCreate.type_paper === PAPER_SIZE_PACKAGES.FULL_70X100MM &&
            <div className="w-full h-full flex flex-col items-center  print-hidden-list" ref={refObject} >
                {packages?.map((item, index) => (
                    <Item70x100mm item={item} key={index} />
                ))}
            </div>
        }
        {dataCreate.display_description === 1 && dataCreate.display_content
            && dataCreate.type_paper === PAPER_SIZE_PACKAGES.FULL_100X150MM &&
            <div className="w-full h-full flex flex-col items-center print-hidden-list" ref={refObject} >
                {packages?.map((item, index) => (
                    <Item100x150mm item={item} key={index} />
                ))}
            </div>
        }
        {dataCreate.display_description === 0 && dataCreate.display_receiver &&
            dataCreate.type_paper === PAPER_SIZE_PACKAGES.SIMPLE_50X50MM &&
            <div className="w-full h-full flex flex-col items-center print-hidden-list" ref={refObject} >
                {packages?.map((item, index) => (
                    <Item50x50mm item={item} key={index} />
                ))}
            </div>
        }
        {dataCreate.display_description === 0 && !dataCreate.display_receiver &&
            dataCreate.type_paper === PAPER_SIZE_PACKAGES.SIMPLE_74X22MM &&
            <div className="grid grid-cols-2 print-hidden-list" ref={refObject} >
                {packages?.map((item, index) => (
                    <Item74x22mm item={item} key={index} />
                ))}
            </div>
        }
        {dataCreate.display_description === 0 && !dataCreate.display_receiver &&
            dataCreate.type_paper === PAPER_SIZE_PACKAGES.SIMPLE_72X22MM &&
            <div className="grid grid-cols-2 print-hidden-list" ref={refObject} >
                {packages?.map((item, index) => (
                    <Item72x22mm item={item} index={index} key={index} />
                ))}
            </div>
        }
    </div>
}))