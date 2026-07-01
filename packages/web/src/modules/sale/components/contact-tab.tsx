import { mdiArrowTopRightThin } from "@mdi/js";
import Icon from "@mdi/react";
import classNames from "classnames";
import { observer } from "mobx-react";
import React, { useEffect, useState } from "react";

interface IProps {
  item: any
  activeTab: string
}

export const ContactTabCustom = observer((
  {
    item,
    activeTab
  }: IProps
) => {
  const [menuPosition, setMenuPosition] = useState({ x: 0, y: 0 });
  const [contextMenuVisible, setContextMenuVisible] = useState(false);
  const menuRef = React.useRef<any>(null);
  const hideMenu = () => {
    setContextMenuVisible(false)
  }

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setContextMenuVisible(false);
      }
    };

    if (contextMenuVisible) {
      document.addEventListener('mousedown', handleClickOutside);
    } else {
      document.removeEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [contextMenuVisible]);

  const handleContextMenu = (e) => {
    const posX = e.pageX;
    const posY = e.pageY;
    setMenuPosition({ x: posX, y: posY });

  };

  const onContextMenu = (e) => {
    e.preventDefault()
    setContextMenuVisible(true)
    handleContextMenu(e)
    e.stopPropagation()
  }

  return (
    <div
      onContextMenu={(e) => {
        onContextMenu(e)
      }}
      className=' bg-red-100'>
      <div className='flex flex-row items-center space-x-1 group2 h-6'>
        <span className={classNames('text-lmd text-gray-700', { "font-medium": String(item.id) === activeTab })}>{item.fullname}</span>
        <button className='group2-hover:visible invisible'
          onClick={(e) => {
            window.open(`/sale/contacts/${item.id}`, '_blank')
            e.stopPropagation();
          }}
        >
          <Icon path={mdiArrowTopRightThin} size={"16px"} />
        </button>
      </div>
      {contextMenuVisible && (
        <div
          ref={menuRef}
          style={{
            position: "fixed",
            top: `${menuPosition.y}px`,
            left: `${menuPosition.x}px`,
            zIndex: 99999,
            backgroundColor: "white",
            border: "1px solid #ccc",
            padding: "10px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
          }}
        >
          <div>12321321</div>
        </div>
      )}
    </div>
  )
})
