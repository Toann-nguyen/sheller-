import classNames from 'classnames';
import Button from 'devextreme-react/button';
import { useScreenSize } from '../media-query';
import './right-side-panel.scss';

export const RightSidePanel = ({ showOpenButton = true, isOpened, toggleOpen, children }) => {
  const { isXSmall, isLarge } = useScreenSize();
  return <>
    <div
      id='right-side-panel'
      className={classNames("", {

        'right-side-panel': true,
        'overlap': !isLarge,
        'x-small': isXSmall,
        'open': isOpened,
      })}
    >
      {children}
    </div>
    {isLarge && showOpenButton &&
      <Button
        className={classNames({
          'right-panel-open-button': true,
          'hidden': isOpened,
        })}
        icon='panelright'
        onClick={toggleOpen}
      />
    }
  </>;
};
