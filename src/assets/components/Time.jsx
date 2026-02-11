function Time(){

    let today = new Date();
    
    setInterval(Time, 1000)

    return <h5 className="text-center mt-5 text-danger">This is a current Time: {today.toLocaleDateString()} {today.toLocaleTimeString()}</h5>
}

export default Time