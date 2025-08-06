import Greeting from './components/Greeting'
import { DisplayName, DisplayEmail } from './components/DisplayName'
import Header from './components/Header';
import Counter from './components/Counter';
import FrontendClass from './components/FrontendClass';
import { useState } from 'react';
import Timer from './components/Timer';


const App = () => {
  // const [students, setStudents] = useState([
  //   "Akan",
  //   "Adeyosola",
  //   "David",
  //   "Delight",
  //   "Ifedolapo"
  // ]);

  return (
    <div>
      <Timer />
      {/* <Header />
      <FrontendClass students={students} />
      <Counter />
      <h1>This is my first React App</h1>
      <Greeting />

      <DisplayName name="Victor" age={20} />

      <DisplayEmail email="dee@gmail.com" />
      <DisplayEmail email="ella@gmail.com" />
      <DisplayEmail email="broken@gmail.com" />

      <header>
        <nav>
          <ul>
            <li>Home</li>
            <li>About</li>
            <li>Contact</li>
            <li>Testimonials</li>
          </ul>
        </nav>
      </header>
      <main>
        <section>
          <p>This is a random section</p>
        </section>
      </main> */}
    </div>
  )
}

export default App;