import { useState } from "react";
import "./App.css";
const Questions = [
  {
    id: 3457,
    question: "What language is React based on?",
    answer: "JavaScript",
  },
  {
    id: 7336,
    question: "What are the building blocks of React apps?",
    answer: "Components",
  },
  {
    id: 8832,
    question: "What's the name of the syntax we use to describe a UI in React?",
    answer: "JSX",
  },
  {
    id: 1297,
    question: "How to pass data from parent to child components?",
    answer: "Props",
  },
  {
    id: 9103,
    question: "How to give components memory?",
    answer: "useState hook",
  },
  {
    id: 2002,
    question:
      "What do we call an input element that is completely synchronised with state?",
    answer: "Controlled element",
  },
];

function App() {
  return (
    <>
      <Card />
    </>
  );
}

export default App;

// function Card(){
//   return <>
//   <div>

//     {Questions.map((car)=>(
//       <div key={car.id}>
//      <p>{car.question}</p>

//      ))}
//       </div>

//   </div>

//   </>
// }

function Card() {
  const [hate, setHate] = useState(null);
  function Clicke(id) {
    setHate(id !== hate ? id : null);
  }
  // const Color = {}
  return (
    <>
      <div className="flex-wrap pl-110 pt-30  justify-center items-center w-140 ">
        {Questions.map((car) => (
          <div className="   pt-5 " key={car.id} onClick={() => Clicke(car.id)}>
            <p
              className={`${
                car.id === hate
                  ? "text-black font-semibold flex justify-center items-center h-14 w-140 bg-green-700  hover:bg-green-600 transition duration-500 rounded-3xl"
                  : "text-white bg-gray-800 hover:bg-gray-600 transition duration-500 w-140 h-14 rounded-3xl flex justify-center items-center"
              }`}
            >
              {car.id === hate ? ` Ans : ${car.answer}` : car.question}
            </p>
          </div>
        ))}
      </div>
    </>
  );
}
