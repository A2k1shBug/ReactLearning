function SecondLine() {
    let date = new Date();
    return (
        <>
        <p className="lead line-center">
            This is the current time:{date.toLocaleDateString()}
        </p>
        </>
    );
}
export default SecondLine;