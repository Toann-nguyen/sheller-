import { Dropdown } from "antd";
import classNames from "classnames";
import { useImportContactsContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useState } from "react";
import { CheckBox, IconBase } from "web-components";
import { SelectFieldImport } from "./select-field-import";
interface IProps {
    item: string;
    index: number;
    listFields: any[];
}
export const ItemImport = observer(({ item, index, listFields }: IProps) => {
    const { data } = useImportContactsContext()
    const [isOpen, setOpen] = useState(false);


    return (
        <div className="flex flex-row py-1.5 text-gray-900" >
            <div className="w-3/12">
                <span>{item}</span>
            </div>
            <div className="w-4/12">
                <div className="w-1/2 flex flex-row justify-between">
                    <Dropdown
                        trigger={["click"]}
                        dropdownRender={() =>
                            <SelectFieldImport
                                activeId={data?.dataMerge[index] ? data?.dataMerge[index].key : undefined}
                                onSelect={(item) => {
                                    data!.dataMerge[index].value = item.value;
                                    data!.dataMerge[index].key = item.key;
                                    setOpen(false);
                                }}
                                listFields={listFields}
                                dataMerge={data?.dataMerge}
                            />}
                        open={isOpen}
                        onOpenChange={(value) => { setOpen(value) }}
                    >
                        <button className="flex flex-row w-full items-center">
                            <span className={classNames("", { 'text-gray-500': !data?.dataMerge[index] || !data?.dataMerge[index].value })}>
                                {data?.dataMerge[index] && data?.dataMerge[index].value ? data?.dataMerge[index].value : "Chọn trường"}
                            </span>
                            {data?.dataMerge[index] && data?.dataMerge[index].value ?
                                <button
                                    onClick={() => data!.dataMerge[index].value = ''}
                                >
                                    <IconBase icon="close-outline" size={16} />
                                </button>
                                :
                                <IconBase icon="arrowdown" size={16} />
                            }
                        </button>
                    </Dropdown>

                </div>
            </div>
            <div className="w-4/12">
                {moment(data?.dataFirstRow![index], "DD/MM/YYYY", true).isValid() ?
                    <span>{data?.dataFirstRow![index]}</span>
                    :
                    <span>{String(data?.dataFirstRow![index])}</span>
                }

            </div>
            <div className="w-2/12 flex items-center justify-center">
                <CheckBox checked={data?.dataCheck![index] || undefined}
                    disabled
                />
            </div>
        </div>
    );
})
