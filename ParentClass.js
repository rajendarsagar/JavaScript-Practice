class Parent{
    constructor(name, age, MobileNumber){
        this.name = name;
        this.age = age;
        this.MobileNumber = MobileNumber;
    }
    getDetails(){

        return 'Name: ' + this.name + ' Age: ' + this.age + ' Mobile Number: ' + this.MobileNumber;
    }
}
module.exports = { Parent };