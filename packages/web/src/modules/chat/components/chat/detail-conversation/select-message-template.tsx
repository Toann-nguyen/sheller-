import { AddvanceSettingAPI } from "core-server";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import { useEffect, useState } from "react";
interface IProps {
    onSelect: (item: any) => void;
}
export const SelectMessageTemplate = observer(({ onSelect }: IProps) => {
    let [data, setData] = useState<any[]>([]);
    let [search, setSearch] = useState<string>("");
    useEffect(() => {
        AddvanceSettingAPI.getListMessageTemmplate({ query: search, page: 1, page_size: 1000 }).then((res) => {
            setData(res.Data.data)
        })
    }, [search])

    const onSearch = debounce((e: any) => {
        setSearch(e.target.value)
    }, 500)

    return <div className="bg-white border shadow rounded">
        <div className="flex flex-row items-center justify-between  px-3 py-2 border-b bg-gray-50">
            <input placeholder="Tìm kiếm..."
                className="border-none focus:outline-none w-full bg-transparent"
                onChange={onSearch}
            />
        </div>
        <div className="w-[600px] h-[400px] overflow-y-auto">
            {data.length === 0 && <div className="p-3 w-full h-full flex justify-center items-center">
                <span>Không có dữ liệu</span>
            </div>
            }
            {data.map((item, index) =>
                <div key={index}
                    onClick={() => onSelect(item)}
                    className="cursor-pointer bg-white px-3 py-2 border-b hover:bg-gray-50">
                    <div className="flex flex-row items-center space-x-2">
                        <div className="px-1 rounded bg-blue-100 text-blue-600">
                            <span>{item.tag}</span>
                        </div>
                        <span className="font-medium">{item.name}</span>
                    </div>
                    <span className="line-clamp-2">{item.content}</span>
                </div>
            )}
        </div>
    </div>
});