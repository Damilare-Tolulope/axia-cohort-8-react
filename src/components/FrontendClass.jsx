
const FrontendClass = (props) => {
    const { students } = props;

    return(
        <div style={{
            backgroundColor: "#fff",
            color: "#000",
            padding: "20px 10px 30px"
        }}>
            <h2>Axia Cohort 8 frontend class</h2>
            <ul>
                {
                    students.map((student) => {
                        return <li>{student}</li>
                    })
                }
            </ul>
        </div>
    )
}

export default FrontendClass;