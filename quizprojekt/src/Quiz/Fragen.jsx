import questionsNatureJSON from "../questions/questionNature.json";
import questionsReligionsJSON from "../questions/questionReligion.json";
import questionsGamesJSON from "../questions/questionGames.json";
import {useState} from "react";

export default function Fragen({chosenTheme, category, getRandomQuestionFromTheme}){
    const questionsNature = questionsNatureJSON.map((oneQuestion) => oneQuestion.frage);
    const rightAnswerNature = questionsNatureJSON.map((rightAnswer) => rightAnswer.richtigeAntwort)
    const answersNature = questionsNatureJSON.map((answerGroupe) => answerGroupe.antworten);

    const questionsReligon = questionsReligionsJSON.map((oneQuestion) => oneQuestion.frage);
    const rightAnswerReligion = questionsReligionsJSON.map((rightAnswer) => rightAnswer.richtigeAntwort)
    const answersReligion = questionsReligionsJSON.map((answerGroupe) => answerGroupe.antworten);

    const questionsGames = questionsGamesJSON.map((oneQuestion) => oneQuestion.frage);
    const rightAnswerGames= questionsGamesJSON.map((rightAnswer) => rightAnswer.richtigeAntwort)
    const answersGames = questionsGamesJSON.map((answerGroupe) => answerGroupe.antworten);

    const [chosenQuestion, setChosenQuestion] = useState("");
    const [chosenRightAnswer, setChosenRightAnswer] = useState("");
    const [chosenAnswers, setChosenAnswers] = useState("");
    const [points, setPoints] = useState(0);
    const [live, setLive] = useState(10);

    async function getRandomQuestion(){
        await getRandomQuestionFromTheme(category);
        if(chosenTheme === "natur"){
            const index = Math.floor(Math.random() * questionsNature.length);
            setChosenQuestion(questionsNature[index]);
            setChosenRightAnswer(rightAnswerNature[index])
            setChosenAnswers(answersNature[index]);
        }
        else if(chosenTheme == "religion"){
            const index = Math.floor(Math.random() * questionsReligon.length);
            setChosenQuestion(questionsReligon[index]);
            setChosenRightAnswer(rightAnswerReligion[index])
            setChosenAnswers(answersReligion[index]);
        }
        else if(chosenTheme == "videospiele"){
            const index = Math.floor(Math.random() * questionsGames.length);
            setChosenQuestion(questionsGames[index]);
            setChosenRightAnswer(rightAnswerGames[index])
            setChosenAnswers(answersGames[index]);
        }

    }

    async function checkTry(event){
        if(event.target.value === chosenRightAnswer){
            setPoints(points+1);
        }else{
            setLive(live-1);
        }
        if(live < 0){
            alert("Du sein Tot, du hast " + points + " Punkte erzielen können");
            setPoints(0);
            setLive(10);
        }else{
            await getRandomQuestion()
        }
    }

    return(
        <div id="ganzesFrage">
                <input id="abgeben" type="button" value="I AM READY!" onClick={getRandomQuestion}/>
                <div>
                    {chosenQuestion}
                </div>
                <div>
                    {Object.entries(chosenAnswers).map(([id, value]) => (
                        <input
                            key={id}
                            type="button"
                            value={value}
                            onClick={(e) => checkTry(e)}
                        />
                    ))}
                </div>
                <div>
                    {points}
                </div>
        </div>
    )
}