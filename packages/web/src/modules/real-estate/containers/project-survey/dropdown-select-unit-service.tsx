import { Dropdown } from "antd";
import classNames from "classnames";
import { dataUnitServiceProjectSurvey } from "core-assets";
import { debounce } from "lodash";
import { observer } from "mobx-react";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { IconBase } from "web-components";
import { ModalAddUnitProject } from "./modal-add-unit-project/modal-add-unit-project";

interface IProps {
  onSelect?: (item: any) => void;
  data?: any;
  isFirstSearch?: boolean;
  showButtonAdd?: boolean;
  value?: any;
  onBlur?: () => void;
  placeholder: string;
  context?: any;
  key?: number;
  disabled?: boolean;
  className?: string; // Thêm className vào các props
  primary?: boolean;   // Thêm prop primary
}

export const DropdownSelectUnitService = observer(({
  onSelect,
  value,
  placeholder,
  isFirstSearch,
  data,
  key,
  disabled = false,
  className,  // Nhận className từ props
  primary = false // Nhận primary từ props
}: IProps) => {
  const [t, i18n, ready] = useTranslation('real_estate', { keyPrefix: 'detail' });
  const [isActiveDropdown, setActiveDropdown] = useState(false);
  const inputRef = useRef<any>();
  const [keyword, setKeyword] = useState('');

  const onChangeKeyword = debounce((value) => {
    setKeyword(value);
  }, 500);

  useEffect(() => {
    if (isActiveDropdown && inputRef.current) {
      inputRef.current.focus();
      setKeyword('');
    }
  }, [isActiveDropdown]);

  const onBlurChange = () => {
    setTimeout(() => {
      setKeyword('');
    }, 300);
  };

  return (
    <Dropdown
      overlay={
        <SelectUnitService
          onSelect={(item) => {
            onSelect && onSelect(item);
            setActiveDropdown(false);
          }}
          keyword={keyword}
          key={key}
          setActiveDropdown={setActiveDropdown}
        />
      }
      disabled={disabled}
      open={isActiveDropdown}
      placement='bottom'
      trigger={['click']}
      onOpenChange={(value) => setActiveDropdown(value)}
    >
      {
        !isActiveDropdown ?
          <div className={classNames("w-full flex flex-col gap-0.5 text-md", className)}>
            <div className={classNames("w-full flex items-center gap-3 cursor-pointer group",
              { 'border-b border-gray-100': !value && !disabled } // Ẩn viền nếu disabled
            )}>
              <span className={classNames("h-5 w-full", { 'text-gray-400': !value })}>
                {`${value ? `${value}` : placeholder}`}
              </span>

              {/* Ẩn icon nếu disabled */}
              {!disabled && (
                <button className={classNames("h-5 w-5 rounded-full hover:bg-gray-50 hover:text-green-500 group-hover:visible", {
                  "invisible": value
                })}>
                  <IconBase icon="arrowdown" size={16} color={"currentColor"} />
                </button>
              )}
            </div>
          </div>
          :
          <div className={classNames("w-full flex items-center text-md",
            { "border-b border-blue-600": isActiveDropdown && !disabled }, // Hiện viền xanh nếu không disable
            { "border-b border-gray-100": !isActiveDropdown && !disabled }
          )}>
            <input className={classNames("outline-none w-full",
              primary ? 'bg-blue-25' : 'bg-white',
              { 'border-none': disabled } // Ẩn viền nếu disabled
            )}
              placeholder={placeholder}
              ref={inputRef}
              onBeforeInput={() => {
                setActiveDropdown(true);
              }}
              onChange={(e) => {
                onChangeKeyword(e.target.value);
              }}
              disabled={disabled} // Đặt thuộc tính disabled cho input
            />
            {/* Ẩn icon nếu disabled */}
            {!disabled && (
              <button className="h-5 w-5 flex-none rounded-full hover:bg-gray-50 hover:text-green-500">
                <IconBase icon="arrowdown" size={16} color={"currentColor"} />
              </button>
            )}
          </div>
      }
    </Dropdown>
  );
});

interface IProps2 {
  onSelect?: (item: any) => void;
  keyword?: string;
  isCreate?: boolean;
  key?: number;
  setActiveDropdown: (value: boolean) => void;
}

const SelectUnitService = observer(({ onSelect, keyword, isCreate, key, setActiveDropdown }: IProps2) => {
  const [t, i18n, ready] = useTranslation('real_estate', { keyPrefix: 'detail' });
  const [isOpenModal, setOpenModal] = useState(false);
  const onSelectItem = (item: any) => {
    onSelect && onSelect(item);
  };

  return (
    <div className="w-full max-h-[176px] bg-white shadow-lg shadow-cyan-500/50 border">
      <div id={`scrollableSelectUnitServices${key}`} className="z-20 w-full flex rounded-b flex-col overflow-y-auto py-1.5">
        {dataUnitServiceProjectSurvey?.map(item => {
          return (
            <div
              key={item?.id}
              onClick={() => onSelectItem(item)}
              className="h-8 flex-none flex items-center px-3 text-lmd text-gray-700 cursor-pointer hover:bg-gray-50">
              {item?.name}
            </div>
          );
        })}
        <div
          onClick={() => {
            setActiveDropdown(false)
            setOpenModal(true)
          }}
          className="h-8 flex items-center justify-center gap-1 text-blue-400 cursor-pointer border-t border-gray-100"
        >
          <IconBase icon="add-outline" size={16} color="currentColor" />
          <span className="text-lmd">{t('add_unit')}</span>
        </div>
      </div>
      <ModalAddUnitProject
        isOpenModal={isOpenModal}
        setOpenModal={setOpenModal}
      />
    </div>
  );
});
