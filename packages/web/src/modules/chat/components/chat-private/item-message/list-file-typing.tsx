import { FileUploadMapping } from "core-model";
import { Colors } from "web-assets";
import { IconBase, ImageView } from "web-components";

interface IProps {
    files: FileUploadMapping[];
    onSelectFiles: () => void;
}
export const ListFileTyping = ({ files, onSelectFiles }: IProps) => {
    if (files.length === 0) return null;
    return <div className="flex flex-row border-t py-3 px-3 overflow-x-auto gap-x-3">
        <div>
            <button
                onClick={() => {
                    onSelectFiles()
                }}
                className="w-[48px] h-[48px] flex-none flex justify-center items-center bg-gray-100 rounded">
                <IconBase icon="addfile" size={24} color={Colors.gray[500]} />
            </button>
        </div>
        {files.map((item, index) =>
            item.file.type.includes("image") ?
                <ItemImage item={item.file} key={index} />
                :
                <ItemFile item={item.file} key={index} />
        )}
    </div>
}

interface IItemProps {
    item: File;
}

const ItemFile = ({ item }: IItemProps) => {
    return <div className="flex flex-row items-center space-x-1 bg-gray-100 rounded pr-1">
        <div className="w-[48px] h-[48px] flex justify-center items-center">
            <div className="w-8 h-8 flex-none rounded-full flex justify-center items-center bg-white">
                <IconBase icon="file" size={20} color={Colors.gray[500]} />
            </div>
        </div>
        <span className="text-gray-500 max-w-[100px] line-clamp-1">{item.name}</span>
        <button
            // onClick={() => setFiles((prev) => prev.filter((x, i) => i !== index))}
            className="w-[24px] h-[24px] flex-none flex justify-center items-center hover:bg-gray-50 rounded-full">
            <IconBase icon="close-outline" size={16} color={Colors.gray[500]} />
        </button>
    </div>
}

const ItemImage = ({ item }: IItemProps) => {
    return <div className="flex flex-row items-center justify-center group2 relative">
        <ImageView file={item} className="w-[48px] h-[48px] flex-none rounded" />
        <button
            className="w-[24px] h-[24px] bg-white hover:bg-gray-50 flex-none flex justify-center items-center rounded-full absolute -top-2 -right-2 border">
            <IconBase icon="close-outline" size={16} color={Colors.gray[700]} />
        </button>
    </div>
}