function College (props){

    return (
        <>
            {props.college.map((name, index) => <h1 key={index}>{name}</h1>)}
        </>
    )
}

export default College;