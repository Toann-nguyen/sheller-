import { mdiAlertCircleOutline } from "@mdi/js";
import { Icon } from "@mdi/react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { ButtonBase } from "web-components";

export const ErrorPage500 = () => {
  const [t] = useTranslation("system");
  const navigate = useNavigate();
  // useEffect(() => {
  //   navigate("/404")
  // }, []);
  return (
    <div className="w-full h-full flex justify-center items-center flex-col space-y-3">
      <Icon path={mdiAlertCircleOutline} size={10} color="#FF0000" />
      <span className="text-[36px] font-medium">{t("we_sorry")}</span>
      <p>{t('error_not_found_or_permission')}</p>
      <ButtonBase
        onClick={() => navigate("/dashboard")}
        label={t("go_home")!}
        template="ActionBlue"
      />
    </div>
  );
}