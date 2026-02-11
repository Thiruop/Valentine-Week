export const reducer = (date) => {
  let currentDate = date.getDate();
  let currentMonth = date.getMonth() + 1;
  console.log(currentDate, currentMonth);
  if (date) {
    if (currentMonth == "2") {
      if (currentDate == "7") {
        return "Rose";
      } else if (currentDate == "8") {
        return "Propose";
      } else if (currentDate == "9") {
        return "Chocolate";
      } else if (currentDate == "10") {
        return "Teddy";
      } else if (currentDate == "11") {
        return "Promise";
      } else if (currentDate == "12") {
        return "Kiss";
      } else if (currentDate == "13") {
        return "Hug";
      } else if (currentDate == "14") {
        return "Valentine";
      } else {
        return "it's not a valentine week";
      }
    } else {
      return "it's not a Feb Month";
    }
  }
};
