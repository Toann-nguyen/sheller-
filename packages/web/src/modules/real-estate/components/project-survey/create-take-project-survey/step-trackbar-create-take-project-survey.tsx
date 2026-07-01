import classNames from "classnames";
import { TAKE_PROJECT_SURVEY_STEP } from "core-server";
import { useTranslation } from "react-i18next";

interface IProps {
    step: TAKE_PROJECT_SURVEY_STEP;
}

export const StepTrackbarCreateTakeProjectSurvey = ({ step }: IProps) => {
    const [t] = useTranslation("real_estate", { keyPrefix: "list" });
    const dataStep = [
        { key: TAKE_PROJECT_SURVEY_STEP.PROJECT_INFORMATION, label: t('project_information') },
        { key: TAKE_PROJECT_SURVEY_STEP.LOCATION_FLOOR_MAP, label: t('location_and_floor_map') },
        { key: TAKE_PROJECT_SURVEY_STEP.UTILITIES_SERVICE, label: t('features_amenities_and_services') },
        { key: TAKE_PROJECT_SURVEY_STEP.DETAIL_INFORMATION, label: t('information_detail') },
    ]

    return (
        <div className='flex items-center text-lxs text-gray-700'>
            {dataStep.map((item, index) =>
                <div key={index} className="flex flex-row items-center space-x-1 mr-1">
                    <div className={classNames('w-4 h-4 rounded-full flex items-center justify-center border',
                        { ' bg-blue-600 border-0': (step! === (item.key)) },
                        { 'border border-blue-600 text-blue-600': (item.key < step! ) })}>
                        <span className={classNames('text-sm text-gray-900',
                            { ' text-white': (step! === (item.key)) })}>
                            {item.key}
                        </span>
                    </div>
                    <span className={classNames('text-lxs',
                        { ' text-blue-600': (step! >= (item.key)) }
                    )}>
                        {item.label}
                    </span>
                    {(item.key < dataStep?.length) &&
                        <div className='w-[18px] border-b border-gray-500'></div>
                    }
                </div>
            )}

        </div>
    )
}
