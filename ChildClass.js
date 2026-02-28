const { Parent }  = require ('./ParentClass.js');
class Child extends Parent {
    constructor(name, age, MobileNumber, school){
        super(name,age,MobileNumber);
        this.school = school;
    }

    getAllDetails(){
        return this.getDetails() + ' School: ' + this.school;
    }


}
module.exports = {Child};