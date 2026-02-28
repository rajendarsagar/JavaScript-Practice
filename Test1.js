const {Test} = require('./Test');
class Test1 extends Test{
  constructor(name,age,mobileNUmber){
    super(name,age,mobileNUmber);
  } 
}

const test4 = new Test1("rajendar", 25, 9876543210)
test4.display();
module.exports = {Test1};