import { useEffect, useState } from "react";
import { ImageView } from "./ImageView";

interface IProps {
    images: number[];
    classNameItem?: string;
    classNamePreview?: string;
}

export const SlideViewImage = ({ images, classNameItem, classNamePreview }: IProps) => {
    const [preview, setPreview] = useState<number>();

    useEffect(() => {
        if (images.length > 0)
            setPreview(images[0])
    }, [images])
    return <div className="flex flex-col gap-y-2 w-[320px]">
        <ImageView id={preview}
            className={classNamePreview ? classNamePreview : "w-[320px] h-[320px]"} />
        <div className="flex flex-row overflow-x-auto gap-1.5 ">
            {images.map((item, index) =>
                <button key={index} onClick={() => setPreview(item)} className="w-[60px] h-[60px] flex-none">
                    <ImageView id={item} className={classNameItem ? classNameItem : "w-[60px] h-[60px] flex-none border"} />
                </button>
            )}
        </div>
    </div>
}