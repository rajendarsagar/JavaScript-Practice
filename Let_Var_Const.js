//'var' is a function-scoped ot globally-scoped and can be re-declared and updated.  
function VarExample(){
    var x =1;
    if(true){
        var x = 2;
        console.log(x); // Output: 2
    }
}
VarExample();

//'let' is block-scoped and can be updated but not re-declared with in the same scope.
function letExample(){
    let x =1;
    if(true){
        let x = 2;
        console.log(x); // Output: 2
        //x = 3; // This will update the value of 'x' to 3 within this block scope.
        //let x = 4; // This will throw an error as 'x' has already been declared in this block scope.
        console.log(x); // Output: 3
    }
    console.log(x); // Output: 1
}
letExample();

//'const' is block-scoped and cannot be updated or re-declared with in the same scope.
function constExample(){
    const x =1;
    if(true){
        const x = 2;
        x=3; // This will throw an error as 'x' is a constant and cannot be updated.
        console.log(x); // Output: 2
    }   
    console.log(x); // Output: 1
}
constExample();