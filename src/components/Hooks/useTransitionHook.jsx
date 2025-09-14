import { useState, useTransition } from "react"

function Transition(){

    const [isPending, startTransition] = useTransition();
    const handleButton = () => {
        startTransition(async () => {
            await new Promise((resolve) => setTimeout(resolve, 2000));  
        });
    }
    return (
        <>
        <div>Transition</div>
        {isPending ? <img  src="https://media.giphy.com/media/sSgvbe1m3n93G/giphy.gif" alt="loading..." /> : null}
        <button disabled={isPending} onClick={handleButton}>{isPending ? "Submitting..." : "Submit"}</button>
        </>
    )
}
export default Transition;