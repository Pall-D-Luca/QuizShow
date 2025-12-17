import Kategorien from "./Kategorien.jsx";
import Fragen from "./Fragen.jsx";

export default function QuizShowFrontend({category, setCategory, getRandomQuestionFromTheme, chosenTheme}){
    
    return(
        <div id="ganzesFeld">
                <Kategorien
                    category={category}
                    setCategory={setCategory}
                />
                <Fragen
                    chosenTheme={chosenTheme}
                    category={category}
                    getRandomQuestionFromTheme={getRandomQuestionFromTheme}
                />
        </div>
    )
}