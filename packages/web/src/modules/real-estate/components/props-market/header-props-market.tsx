import { observer } from "mobx-react";
import { useRef } from "react";
import { useTranslation } from "react-i18next";
import { ButtonBase } from "web-components";

export const HeaderPropsMarket = observer(() => {
  const [t] = useTranslation('real_estate', { keyPrefix: 'list' });

  const divRef = useRef<HTMLDivElement>(null)

  // useEffect(() => {
  //   if (isCreateOrUpdate) {
  //     setTimeout(() => {
  //       divRef.current?.scrollIntoView({ block: 'center', behavior: 'smooth' });
  //     }, 200)
  //   }
  // }, [isCreateOrUpdate])


  return (
    <div className="flex flex-col w-full">
      <div className="w-full h-12 flex flex-row flex-none items-center justify-between px-3 border-b">
        <span className="text-lg font-medium">{t("market")}</span>
        <div className="flex flex-row space-x-2 items-center">
          <ButtonBase
            size="xs"
            iconLeft="upload-outline"
            label={t('bring_goods_to_the_market')!}
            template="ActionBlueOutline"
            className="rounded-sm"
          />
        </div>
      </div>
    </div>
  );
})
