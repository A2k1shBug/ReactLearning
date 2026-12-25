import styes from "./WelcomeMessage.module.css";
function WelcomeMessage({itemsLists}) {
    return (
        <>
        {itemsLists.length===0 && <h4 classNameName={styes.welComeMessage}>
            Have a Enjoying your day with Todo App.
        </h4>}
        
        </>
            );
}
export default WelcomeMessage;