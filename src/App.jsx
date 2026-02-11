import { useEffect, useMemo, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import { reducer } from "./utils/reducer";
import { ShowValentine } from "./componenets/common/ShowValentine";

function App() {
  let [date, setDate] = useState(new Date());
  let [valentinesDay, setValentinesDay] = useState("");

  useEffect(() => {
    const day = reducer(date);
    setValentinesDay(day);
  }, []);
  const showValentines = useMemo(() => {
    console.log("called");
    return <ShowValentine day={valentinesDay} />;
  }, [valentinesDay]);
  return <>{showValentines}</>;
}

export default App;
