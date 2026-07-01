import { Colors } from "web-assets"
import { IconBase } from "web-components"

interface IProps {
    item: { parent: any, children: any[] },

}
export const ItemLevelContactLeadboard = ({ item }: IProps) => {
    return <div>
        <div className="flex flex-row items-center bg-blue-50 py-2 px-2.5 text-blue-600 text-lmd font-medium justify-between">
            <span>{item.parent.alias ? item.parent.alias + " " + "-" + " " : ""}  {item.parent.name}</span>
            <span>{item.parent.total ? item.parent.total : ""}</span>
        </div>
        <div className="flex flex-col">
            {item.children?.map((obj) =>
                <div className="flex flex-row justify-between gap-3 p-2.5">
                    <div className="flex flex-col gap-1">
                        <span className="font-medium text-gray-700 text-lmd">{obj.alias}</span>
                        <div className="flex flex-row items-center justify-center gap-1">
                            <IconBase icon="detail-1" size={12} color={Colors.gray[500]} />
                            <span className="text-gray-500 text-xs">
                                {obj.name}
                            </span>
                        </div>
                    </div>
                    <span>{obj?.total}</span>
                </div>
            )}
        </div>
    </div >
}