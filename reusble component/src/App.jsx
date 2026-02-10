import './App.css'

import Colors from "./component/Component"

function App() {

  return (
    <>

    <span id="blue">
      <Colors color="blue" sign="ocean 🌊"
       primary=" yes it is."></Colors>
    </span>

    <span id="white">
      <Colors color="white" sign="light ✨"
      primary="no it is not."></Colors>
    </span>

    <span id="yellow">
      <Colors color="yellow" sign="sun ☀️"
      primary="yes it is"></Colors>
    </span>
    </>

     )
}

export default  App