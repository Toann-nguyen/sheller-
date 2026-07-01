import classNames from "classnames";
import { dataPurposeUseFloor } from "core-assets";
import { PropsFloorModel } from "core-model";
import { isArray } from "lodash";
import { observer } from "mobx-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { HeaderCreateFloorContent } from "src/modules/real-estate/containers/modal-create-floor/header-content";
import { Colors } from "web-assets";
import { ButtonIcon, CheckBox } from "web-components";
import { DropdownSelectDenefitionFloor } from "./dropdown-select-denefition-floor";

interface IProps2 {
  setOpenModal: (value: boolean) => void;
  data: PropsFloorModel[];
  isValidate: { [key: number]: boolean };
  setValidate: (value: any) => void;
}

export const ModalCreateFloorContent = observer(({ setOpenModal, data, isValidate, setValidate }: IProps2) => {
  const [t] = useTranslation("real_estate", { keyPrefix: "detail" });

  const [floorCount, setFloorCount] = useState(0);

  const handleCloseModal = () => {
    setOpenModal(false);
  };


  const handleIncrease = () => {
    setFloorCount(prevCount => prevCount + 1);
  };

  const handleDecrease = () => {
    setFloorCount(prevCount => Math.max(prevCount - 1, 0));
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Math.max(0, parseInt(e.target.value, 10) || 0);
    setFloorCount(value);
  };


  const addObjectByFloorCount = (count: number) => {
    if (isArray(data)) {

      // Nếu số lượng structure hiện tại nhỏ hơn số tầng mong muốn
      if (data.length < count) {
        while (data.length < count) {
          data.push(new PropsFloorModel());
        }
      } else if (data.length > count) {
        data.splice(count); // Giữ lại số lượng tương ứng với floor_number
      }
    }
  }



  useEffect(() => {
    if (floorCount) {
      addObjectByFloorCount(floorCount);
    }
  }, [floorCount]);

  const isCheckedPurposeUse = (index: number, value) => {
    return data?.[index]?.purpose_usages?.find(item => item.id === value.id) ? true : false;
  }

  const handleCheckboxChange = (index: number, value, checked: boolean) => {
    if (checked) {
      setValidate(prev => ({ ...prev, [index]: false }));
      data![index]!.purpose_usages = data![index]!.purpose_usages?.filter(item => item.id !== value.id);
    } else {
      data![index]!.purpose_usages!.push(value);
    }
  }
  const calculateTotalPercentage = (index: number) => {
    return data?.[index]!.purpose_usages?.reduce(
      (total, item) => total + (parseFloat(item.percentage ?? '0') || 0),
      0
    ) || 0;
  };

  const handleUsagePercentageChange = (index: number, value, percentage: string) => {
    const intendedUseItem = data![index]!.purpose_usages?.find(item => item.id === value.id);
    if (intendedUseItem) {
      intendedUseItem.percentage = percentage;

      const totalPercentage = calculateTotalPercentage(index);
      if (totalPercentage !== 100) {
        setValidate(prev => ({ ...prev, [index]: true }));
      } else {
        setValidate(prev => ({ ...prev, [index]: false }));
      }
    }
  }

  return (
    <div className="w-full h-full flex flex-col overflow-y-auto">
      <div className="flex items-center gap-2 px-4 py-2">
        <span className="text-lmd text-gray-900">{t('number_of_apartment_floors_per_project_has')}:</span>
        <div className="flex items-center gap-1.5">
          <ButtonIcon
            icon="minas-outline"
            size="xxs"
            color={Colors.gray[500]}
            iconSize="16px"
            onClick={handleDecrease}
          />
          <input
            type="number"
            value={floorCount}
            onChange={handleChange}
            className="w-[40px] outline-none border-b border-gray-200 text-center"
          />
          <ButtonIcon
            icon="add-outline"
            size="xxs"
            color={Colors.gray[500]}
            iconSize="16px"
            onClick={handleIncrease}
          />
        </div>
      </div>
      <HeaderCreateFloorContent />
      <div className="min-h-0 h-full w-full">
        {Array.from({ length: floorCount }).map((_, index) => (
          <div key={index} className="w-full flex border-b border-gray-100">
            <div className="w-[134px] h-[64px] flex-none flex items-center px-4 border-r border-gray-100">
              <DropdownSelectDenefitionFloor
                onSelect={value => {
                  data![index].id = value?.id
                  data![index].name = value?.name
                }}
                placeholder={t('select_floor')}
                value={data?.[index]?.name || ''}
              />
            </div>
            <div className="w-[134px] h-[64px] flex-none flex items-center px-4 border-r border-gray-100">
              <input className="w-full text-lmd outline-none focus:border-b focus:border-blue-300 placeholder:invisible focus:placeholder:visible placeholder:text-gray-500"
                placeholder={t('floor_code')!}
                onChange={e => {
                  if (data?.[index]) {
                    data[index]!.code = e.target.value || '';
                  }
                }}
                value={data?.[index]?.code || ''}
              />
            </div>
            <div className="w-[134px] h-[64px] flex-none flex items-center px-4 border-r border-gray-100">
              <input className="w-full text-lmd outline-none focus:border-b focus:border-blue-300 text-center placeholder:invisible focus:placeholder:visible placeholder:text-gray-500"
                placeholder={t('floor_area')!}
                onChange={e => {
                  if (data?.[index]) {
                    data[index]!.area = e.target.value || '';
                  }
                }}
                value={data?.[index]?.area || ''}
              />
            </div>
            <div className="w-full h-[64px] flex flex-row">
              {dataPurposeUseFloor?.map(option => (
                <div key={option.id} className={classNames(
                  "w-1/4 px-4 h-full flex flex-col items-center pt-2",
                  { "border-r border-gray-100": option.id < dataPurposeUseFloor.length }
                )}>
                  <CheckBox
                    size="md"
                    primary={true}
                    checked={isCheckedPurposeUse(index, option)}
                    onChange={() => handleCheckboxChange(index, option, isCheckedPurposeUse(index, option)!)}
                  />
                  {isCheckedPurposeUse(index, option) && (
                    <div className="flex items-center text-gray-700">
                      <span className="invisible">%</span>
                      <input
                        type="number"
                        value={data?.[index]?.purpose_usages?.find(item => item.id === option.id)?.percentage || ''}
                        className={classNames(
                          "w-[30px] outline-none border-b border-gray-100 text-center",
                          { "border-red-300 text-red-300 focus:border-red-300": isValidate[index] },
                          { "focus:border-blue-600": !isValidate[index] }
                        )}
                        autoFocus
                        onChange={(e) => handleUsagePercentageChange(index, option, e.target.value)}
                      />
                      <span className={classNames(
                        "",
                        { "border-red-300 text-red-300": isValidate[index] }
                      )}>%</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
});
