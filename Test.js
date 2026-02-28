class Test 
{

    //name = " "; age = 0; mobileNUmber = 0;
    constructor (name,age,mobileNUmber){
        this.name = name;
        this.age = age;
        this.mobileNUmber = mobileNUmber;
    }

    display(){
        console.log("Name: " + this.name);
        console.log("Age: " + this.age);
        console.log("Mobile Number: " + this.mobileNUmber);
        
    }

    

}
module.exports = {Test};
