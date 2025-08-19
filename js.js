let data="secret information";

class user
{
    constructor(name,email){
        this.name=name;
        this.email=email;

    }
    viewData()
    {
        console.log("DATA =",data);
    }
}

let student1= new user("Sujal","real@abc");
let students2= new user("poko","bro@abc");

class admin extends user{
    constructor(name,email){
        super(name,email);
    }
    editData(){
    data="new value";

    }

}
let admin1= new admin("admin","admin@ABC");