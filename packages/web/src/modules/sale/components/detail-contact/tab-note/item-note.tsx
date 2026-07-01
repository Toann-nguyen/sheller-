import { NoteContactContextType } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useContext } from "react";

interface IProps {
    item: any;
    context: any;
}

export const ItemNote = observer(({ item, context }: IProps) => {
    const { dataCreate, setDataCreate, setCreate } = useContext(context) as NoteContactContextType;

    const onSetEditItem = () => {
        setDataCreate(item)
        setCreate(true)
    }

    return (
        <div
            onClick={onSetEditItem}
            className={`w-full text-lmd px-3 py-2.5 flex items-center justify-between cursor-pointer hover:shadow-sm group hover:bg-yellow-50 ${dataCreate?.id === item.id ? 'bg-yellow-50' : ''}`}
        >
            <div className="flex flex-col gap-1 w-full">
                <span className="text-gray-900 font-medium text-lmd">{item?.title}</span>
                <div className="flex items-center gap-2">
                    <span className="text-gray-700 text-lxs flex-none">{moment(item?.lastest_update_at).format("HH:mm DD/MM/YYYY")}</span>
                    <span className="text-gray-700 text-lxs px-0.5 truncate">{item.content}</span>
                </div>
            </div>
        </div>


    )
})