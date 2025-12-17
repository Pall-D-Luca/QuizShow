import QuizShowFrontend from "./QuizShowFrontend.jsx";
import {useState} from "react";

export default function SQuizShow(){

    const [category, setCategory] = useState({
        natur: false,
        religion: false,
        videospiele: false
    })

    const [chosenTheme, setChosenTheme] = useState("");

    const getRandomQuestionFromTheme = async (thiscategory) => {
        const validThemes = Object.keys(thiscategory).filter(key => thiscategory[key])
        await setChosenTheme(validThemes[Math.floor(Math.random() * validThemes.length)]);
    }

    return(
        <>
            <QuizShowFrontend
                category={category}
                setCategory={setCategory}
                getRandomQuestionFromTheme={getRandomQuestionFromTheme}
                chosenTheme={chosenTheme}
            />
        </>
    )
}