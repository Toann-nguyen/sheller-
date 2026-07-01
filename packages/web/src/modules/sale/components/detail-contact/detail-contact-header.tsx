import { Tooltip } from "antd";
import { useContactDetailContext } from "core-modules";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { ButtonIcon, IconBase } from "web-components";

export const DetailContactHeader = ({ lineRef, scrollToSection }) => {
  const [t] = useTranslation('contact', { keyPrefix: 'detail_contact' });
  const { setActiveIndex, detail } = useContactDetailContext();

  return (
    <div className="w-full border-b border-gray-100 relative">
      <div className="w-full flex pl-1.5 pr-3 h-10 items-center">
        <div className="w-1/2">
          <div className="flex flex-row items-center space-x-1">
            <Tooltip title={t("basic_infor")}>
              <span>
                <ButtonIcon
                  icon="profile-outline"
                  size="xs"
                  onClick={() => scrollToSection(1)}
                />
              </span>
            </Tooltip>
            <Tooltip title={t("tracker")}>
              <span>
                <ButtonIcon
                  icon="detail-1"
                  size="xs"
                  onClick={() => scrollToSection(2)}
                />
              </span>
            </Tooltip>
            <Tooltip title={t("take_care")}>
              <span>
                <ButtonIcon
                  icon="takecare-outline"
                  size="xs"
                  onClick={() => scrollToSection(3)}
                />
              </span>
            </Tooltip>
            <Tooltip title={t("history")}>
              <span>
                <ButtonIcon
                  icon="recent-outline"
                  size="xs"
                  onClick={() => scrollToSection(4)}
                />
              </span>
            </Tooltip>
            <div
              ref={lineRef}
              style={{
                position: 'absolute',
                top: '6px',
                left: '4px',
                borderRadius: '100%',
                height: '28px',
                width: '28px',
                transition: 'left 0.3s ease-in-out',
                zIndex: 1,
                opacity: '50%',
              }}
              className={'bg-blue-100'}
            />
          </div>
        </div>
        <div className="w-1/2 grid justify-end">
          {detail?.callback_at &&
            <div className="flex flex-row items-center space-x-1">
              <IconBase icon="callback-outline" size={12} color={'#174291'} />
              <span className="font-normal text-blue-600">{moment(String(detail?.callback_at)).format("HH:mm DD/MM/YYYY")}</span>
            </div>
          }
        </div>
      </div>
    </div>
  );
}
