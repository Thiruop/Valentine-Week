import React from "react";
import { ChocolateDay } from "../../week/ChocolateDay";
import { HugDay } from "../../week/HugDay";
import { KissDay } from "../../week/KissDay";
import PromiseDay from "../../week/PromiseDay";
import ProposeDay from "../../week/ProposeDay";
import RoseDay from "../../week/RoseDay";
import TeddyDay from "../../week/TeddyDay";
import ValentinesDay from "../../week/valentinesDay";

export const ShowValentine = ({ day }) => {
  switch (day) {
    case "Rose":
      return <RoseDay />;
    case "Propose":
      return <ProposeDay />;
    case "Chocolate":
      return <ChocolateDay />;
    case "Teddy":
      return <TeddyDay />;
    case "Promise":
      return <PromiseDay />;
    case "Hug":
      return <HugDay />;
    case "Kiss":
      return <KissDay />;
    case "Valentine":
      return <ValentinesDay />;
    default:
      return <h2>Select a valid day</h2>;
  }
};
