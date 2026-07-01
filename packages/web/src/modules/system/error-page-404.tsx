import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { ButtonBase } from "web-components";

export const ErrorPage404 = () => {
  const [t] = useTranslation("system");
  const navigate = useNavigate();
  useEffect(() => {
    navigate("/404")
  }, []);
  return (
    <div className="w-full h-full flex justify-center items-center flex-col space-y-3">
      <img src="/images/app/error_404.jpg" className="w-[954px] h-[402px]" />
      <span className="text-[36px] font-medium">{t("we_sorry")}</span>
      <p>{t('url_not_found')}</p>
      <ButtonBase
        onClick={() => navigate("/dashboard")}
        label={t("go_home")!}
        template="ActionBlue"
      />
    </div>
  );
}