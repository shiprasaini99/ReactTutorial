function Wrapper ({children,color="pink"}) {
    return(
        <div style={{color:color,border: "2px solid black", padding: "10px", margin: "10px"}}>
            {children}
        </div>
    )
}

export default Wrapper;