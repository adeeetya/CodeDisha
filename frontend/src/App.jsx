import { useState,useEffect } from "react"
import Footer from "./components/Footer"
import ModeToggle from "./components/ModeToggle"
import CodeFeedback from "./components/CodeFeedback";
import CodeForm from "./components/CodeForm";
import HintForm from "./components/HintForm";
import HintResult from "./components/HintResult";


function App() {
  const [mode,setMode]=useState('Hint');
  const [hints, setHints] = useState([]);
  const [feedback, setFeedback] = useState(null);
  useEffect(() => {
      {mode==='Hint'?
        setFeedback(null):
        setHints([]);
      }
  }, [mode]);
 

  return(
    <div className="app">
      
      <ModeToggle mode={mode} setMode={setMode} />

      <div className="main-content">
        <div className="panel" id="leftPannel">
          {mode === 'Hint' ? (
            <HintForm setHints={setHints} />
          ) : (
            <CodeForm setFeedback={setFeedback} />
          )}
        </div>

        <div className="divider" id="dragbar"></div>
        <div className="panel">
          {mode === 'Hint' ? (
            <HintResult hints={hints} />
          ) : (
            <CodeFeedback feedback={feedback} />
          )}
        </div>
      </div>

      <Footer />
    </div>
  );

}

export default App
