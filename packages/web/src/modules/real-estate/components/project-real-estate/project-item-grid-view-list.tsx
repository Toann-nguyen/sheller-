import { ProjectRealEstateModel } from "core-model";
import { observer } from "mobx-react";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { IconBase, ImageView } from "web-components";

interface IProps {
  item: ProjectRealEstateModel;
}

export const ProjectItemGridViewList = observer(({ item }: IProps) => {
  const [t] = useTranslation('real_estate', { keyPrefix: "list" });
  const [height, setHeight] = useState<number>(0);
  const containerRef = useRef<HTMLDivElement>(null);  // Ref to access the container width

  useEffect(() => {
    // Đảm bảo ResizeObserver chỉ được tạo ra một lần khi component được mount
    const resizeObserver = new ResizeObserver(() => {
      if (containerRef.current) {
        const width = containerRef.current.offsetWidth;
        // Tính toán lại height dựa trên tỷ lệ 16:9
        setHeight(width * 9 / 16);
      }
    });

    // Quan sát sự thay đổi kích thước của containerRef
    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    // Cleanup khi component unmount
    return () => {
      resizeObserver.disconnect();
    };
  }, []);  // Chỉ chạy một lần khi component được mount

  return (
    <div
      key={item.id}
      className="min-w-[250px] border border-gray-100 cursor-pointer"
      onClick={() => window.open("/project_real_estate/project/" + item.id, '_blank')}
      ref={containerRef}
    >
      <div className="w-full" style={{ height: height }}>
        {item?.image_ids?.length > 0 ? (
          <div className="w-full h-full flex-none relative">
            <ImageView id={item?.image_ids?.[0]} className="w-full h-full object-cover" />
            <div className="h-6 w-6 flex items-center justify-center flex-none text-orange-400 absolute -bottom-2 right-0 bg-white rounded-full">
              <IconBase icon="complete" size={22} color="currentColor" />
            </div>
          </div>
        ) : (
          <div className="w-full flex-none relative">
            <ImageView src="/images/building.png" className="object-cover" />
            <div className="h-6 w-6 flex items-center justify-center flex-none text-orange-400 absolute -bottom-2 right-0 bg-white rounded-full">
              <IconBase icon="complete" size={22} color="currentColor" />
            </div>
          </div>
        )}
      </div>
      <div className="flex flex-col p-3 text-lmd text-gray-700 gap-2">
        <span className="text-gray-900 font-medium line-clamp-2 h-10 text-llg">{`(${item?.code}) ${item?.name}`?.toUpperCase()}</span>
        <div className="flex flex-col gap-0.5">
          <span className="line-clamp-1">{t('address')}: {item?.address}</span>
          <span className="line-clamp-2 h-8">{item?.ward ? `${item?.ward}, ${item?.district}, ${item?.province}` : t('no_information_address')}</span>
        </div>
      </div>
    </div>
  );
});
