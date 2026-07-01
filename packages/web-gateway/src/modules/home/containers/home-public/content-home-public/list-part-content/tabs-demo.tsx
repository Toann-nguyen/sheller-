import { motion } from "framer-motion";
import { useState } from "react";

import "./tabs-demo.css";
export interface Ingredient {
  icon: string;
  label: string;
}

export const allIngredients = [
  { icon: "🍅", label: "Tomato" },
  { icon: "🥬", label: "Lettuce" },
  { icon: "🧀", label: "Cheese" },
  { icon: "🥕", label: "Carrot" },
  { icon: "🍌", label: "Banana" },
  { icon: "🫐", label: "Blueberries" },
  { icon: "🥂", label: "Champers?" }
];

const [tomato, lettuce, cheese] = allIngredients;
export const initialTabs = [tomato, lettuce, cheese];



export default function TabsDemo() {
  const [selectedTab, setSelectedTab] = useState(initialTabs[0]);

  return (
    <div className="window">
      <nav>
        <ul>
          {initialTabs.map((item) => (
            <li
              key={item.label}
              className=" cursor-pointer"
              onClick={() => setSelectedTab(item)}
            >
              {`${item.icon} ${item.label}`}
            </li>
          ))}
        </ul>
      </nav>
      <motion.div
        key={selectedTab ? selectedTab.label : "empty"}
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: -10, opacity: 0 }}
        transition={{ duration: 0.2 }}
      >
        {selectedTab ? <> i'm is {selectedTab.icon} </> : "😋"}
      </motion.div>

    </div>
  );
}
