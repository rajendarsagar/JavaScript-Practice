function fetchdata(){

    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            const data = "Hello World";
            resolve(data);
            reject("Error fetching data");

        },2000);

    });
}


function processdata(data){
    console.log("Processing data: " + data);

}

fetchdata().then(processdata).catch(error => {console.log("Error: " + error);});