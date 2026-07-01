import { useEffect, useState } from "react";
import { ImageView } from "web-components";

interface IProps {
  images: number[];
  classNameItem?: string;
  classNamePreview?: string;
}

export const SlideViewImageProject = ({ images, classNameItem, classNamePreview }: IProps) => {
  const [preview, setPreview] = useState<number>();

  useEffect(() => {
    if (images.length > 0) setPreview(images[0]);
  }, [images]);

  return (
    <div className="flex flex-col gap-y-1 w-full">
      <ImageView
        id={preview}
        className={classNamePreview ? classNamePreview : "w-full h-[320px]"}
      />
      <div
        className="w-full flex flex-row overflow-x-auto gap-1 pb-1"
      >
        {images.map((item, index) => (
          <button
            key={index}
            onClick={() => setPreview(item)}
            className={classNameItem ? classNameItem : "w-[60px] h-[60px] flex-none"}
          >
            <ImageView
              id={item}
              className={classNameItem ? classNameItem : "w-[60px] h-[60px] flex-none border border-gray-100"}
            />
          </button>
        ))}
      </div>
    </div>
  );
};

