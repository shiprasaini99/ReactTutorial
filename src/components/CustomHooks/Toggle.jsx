import useToggle from "./useToggle";

function Toggle(){

    const [value, toggleValue] = useToggle(false);

    return (<>
    <h1>{value ? "Hide" : "Show"}</h1>

    <button onClick={() => toggleValue(true)}>Show</button>
    <button onClick={() => toggleValue(false)}>Hide</button>
    </>)
}
export default Toggle;