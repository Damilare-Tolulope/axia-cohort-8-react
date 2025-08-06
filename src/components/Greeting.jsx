import '../styles/greeting.css'
import styles from "../styles/Greeting.module.css";

// default export
function Greeting() {
    return(
        <h1 className={styles.text}>Hello world, this is React!!!</h1>
    )
}

export default Greeting;