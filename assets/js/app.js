const cl=console.log;

const studentForm = document.getElementById('studentForm');

const studentNameControl = document.getElementById('studentNameControl');
const emailControl = document.getElementById('emailControl');
const courseControl = document.getElementById('courseControl');
const feesControl = document.getElementById('feesControl');
const dateControl = document.getElementById('dateControl');

const studentContainer = document.getElementById('studentContainer');
 
const addBtn = document.getElementById('addBtn');
const updateBtn = document.getElementById('updateBtn');
const formTitle = document.getElementById('formTitle');

let studentsArr = [];

if(localStorage.getItem('studentsArr')){
    studentsArr=JSON.parse(localStorage.getItem("studentsArr"));
}

function saveToLocalStorage() {
    localStorage.setItem("studentsArr", JSON.stringify(studentsArr));
}


//read-display student
function createList(arr){
    let result="";

    arr.forEach(elel =>{
        result+=`
        
        <li class="list-group-item mb-2" id=${elel.studentId}>
       <h5>${elel.studentName}</h5>
        <p><strong>Email:</strong>${elel.email}</p>
        <p><strong>Course:</strong>${elel.course}</p>
        <p><strong>Fees:</strong>${elel.fees}</p>
        <p><strong>Date:</strong>${elel.date}</p>
        <button class="btn btn-sm btn-info" onclick="onEdit(this)">Edit</button>
        <button type="button" class="btn btn-sm btn-danger" onclick="onDelete(this)">Delete</button>
         </li>`;
    });
    studentContainer.innerHTML=result;
}
 
createList(studentsArr);


//create//add new student
function onStudentAdd(eve){
  eve.preventDefault();

    let StudentName = studentNameControl.value.trim();
    let email = emailControl.value.trim();
    let course = courseControl.value;
    let fees = feesControl.value;
    let date =dateControl.value;

    if(!StudentName || !email || !course ||!fees || !date){
        Swal.fire("please fill fields!");
        return;
    }

    if (Number(fees) <= 0 ){
        Swal.fire("Fees must be greater than zero!");

        return;
    }

    let studentObj={
    studentName: StudentName,
        email:email,
        course:course,
        fees:Number(fees),
        date:date,
        studentId:crypto.randomUUID()

        
    };

    studentsArr.push(studentObj);
    saveToLocalStorage();
    createList(studentsArr);
  studentForm.reset();

    Swal.fire("student Added successfully!");
}





//edit//update 
function onEdit(ele){
    let Edit_Id = ele.closest("li").id;

    localStorage.setItem("Edit_Id",Edit_Id);

    let Edit_Obj = studentsArr.find(student=>{

        return student.studentId === Edit_Id;

    });

    studentNameControl.value = Edit_Obj.studentName;
    emailControl.value = Edit_Obj.email;
    courseControl.value = Edit_Obj.course;
    feesControl.value = Edit_Obj.fees;
    dateControl.value = Edit_Obj.date;

    addBtn.classList.add("d-none");
    
    updateBtn.classList.remove("d-none");

    formTitle.innerText="Edit Student";

    studentNameControl.focus();

}


//update

function onStudentUpdate(){
    let updated_id = localStorage.getItem("Edit_Id");

    let updated_Obj = {
        studentName:studentNameControl.value.trim(),
        email:emailControl.value.trim(),
        course:courseControl.value,
        fees:Number(feesControl.value),
        date:dateControl.value,
        studentId:updated_id
    };

    if(!updated_Obj.studentName || !updated_Obj.email ||
        !updated_Obj.course || !updated_Obj.fees || !updated_Obj.date){

            Swal.fire("plase fill all fields!");

            return;
        }

        if(updated_Obj.fees <= 0){
            Swal.fire("Fees must be greater than zero!");

            return;
        }

        let getIndex = studentsArr.findIndex(student =>{
            return student.studentId === updated_id;
        });

        studentsArr[getIndex]=updated_Obj;

        saveToLocalStorage();

        createList(studentsArr);

        studentForm.reset();

        updateBtn.classList.add('d-none');
        addBtn.classList.remove('d-none');
        formTitle.innerText = "Add Student";

        localStorage.removeItem("Edit_Id");

        Swal.fire({
            title:"student updated successfully!",
            icon:"success",
        })
}

//delete
function onDelete(ele) {

    let Remove_Id = ele.closest("li").id;

    Swal.fire({

        title: "Are you sure?",

        text: "You want to delete this student?",

        icon: "warning",

        showCancelButton: true,

        confirmButtonText: "Yes, Delete!",

        cancelButtonText: "Cancel"

    }).then((result) => {

        if (result.isConfirmed) {

            studentsArr = studentsArr.filter(student => {

                return student.studentId !== Remove_Id;

            });

            saveToLocalStorage();

            createList(studentsArr);

            Swal.fire({
                title: "Deleted Successfully!",
                icon: "success"
            });

        }

    });

}
studentForm.addEventListener("submit", onStudentAdd);
updateBtn.addEventListener("click",onStudentUpdate);