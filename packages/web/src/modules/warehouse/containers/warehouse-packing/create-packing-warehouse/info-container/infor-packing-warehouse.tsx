import { useCreatePackingWarehousesContext } from "core-modules";
import { observer } from "mobx-react";
import { useCallback, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { PackingPurpose } from "../packing-purpose";
import { InfoPacking } from "./info-packing";
import { OptionPacking } from "./option-packing";

let validatePurpose = async () => {
  return true
}
let validateInfroCallBack = async () => {
  return true
}
let validateTypeOption = async () => {
  return true
}
interface IProps {
  checkValidateCallBack: (calback: () => Promise<boolean>) => void;
}

export const InforPackingtWarehouse = observer(({ checkValidateCallBack }: IProps) => {
  const [t, i18n, ready] = useTranslation('packing_warehouse', { keyPrefix: 'create_packing' });
  const { data } = useCreatePackingWarehousesContext();

  const setValidateInforCallback = useCallback((value) => {
    validateInfroCallBack = value;
  }, []);
  const setValidateTypeOption = useCallback((value) => {
    validateTypeOption = value;
  }, []);
  const setValidatePurpose = useCallback((value) => {
    validatePurpose = value;
  }, []);

  const checkInfor = async () => {
    if (await validateInfroCallBack()) {
      return true;
    }
    return false;
  }

  const checkChoseTypeOption = async () => {
    if (await validateTypeOption()) {
      return true;
    }
    return false;
  }

  const checkChosePurpose = async () => {
    if (await validatePurpose()) {
      return true;
    }
    return false;
  }

  const checkAll = async () => {
    let check1 = await checkInfor();
    let check2 = await checkChoseTypeOption();
    let check3 = await checkChosePurpose()
    if (check1 && check2 && check3) {
      return true
    }
    return false
  }

  useEffect(() => {
    if (checkValidateCallBack) {
      checkValidateCallBack(checkAll);
    }
    return () => {
      if (checkValidateCallBack)
        checkValidateCallBack(async () => { return true });
    }
  }, [checkValidateCallBack])

  return <div className="w-full relative py-3">
    <div className="w-full min-h-[204px] flex flex-row pl-12">
      <InfoPacking checkValidateCallBack={setValidateInforCallback} />
      <OptionPacking checkValidateCallBack={setValidateTypeOption} />
      <PackingPurpose checkValidateCallBack={setValidatePurpose} />
    </div>
    <div className="w-full flex items-center space-x-2 mt-2 px-3">
      <span className="text-lmd font-medium text-gray-900">{t("upload_packing_file")}</span>
      <div className="space-x-1">
        <IconBase icon="add-outline" size={"14px"} color={Colors.blue[400]} />
        <span className="text-lxs text-blue-400">{t("upload")}</span>
      </div>
    </div>
  </div>
})
