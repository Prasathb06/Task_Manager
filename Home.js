function addTask() {
    let title = document.getElementById('title')
    let priority = document.getElementById('priority')
    let days = document.getElementById('days')

    // if (title.value === title.value || days.value === days.value) {
    //     showAlert("Task add successfully");
    //     return
    // } 

    if (!inputvalidation()) {
        return;
    }

    let task = {
        id: 0,
        title: title.value,
        priority: priority.value,
        days: days.value,                     //I take values from the input fields, store them in an object, and use them wherever needed.
        status: "Pending"
    }

    let tasks = JSON.parse(localStorage.getItem("tasks")) || []  // I take values from the input fields, store them in an object, and use them wherever needed.

    tasks.push(task);     // It is create new task row                      
    localStorage.setItem("tasks", JSON.stringify(tasks))   // datas save to localstorage
    showtask();




    title.value = ''
    priority.value = "Low"
    days.value = ''
    title.focus();

    showAlert("Task Added Successfully!");
}

function inputvalidation() {
    let title = document.getElementById('title')
    let day = document.getElementById('days')
    let titleE = document.getElementById('titlerror')
    let dayE = document.getElementById('dayerror')

    let valids = true;

    if (title.value.trim() === '') {
        titleE.innerText = "Title is required";
        titleE.classList.add("input-error")
        valids = false;
    } else {
        titleE.innerText = '';
        titleE.classList.remove('input-error')
    }

    if (day.value.trim() === '') {
        dayE.innerText = 'Days is required';
        dayE.classList.add('input-error')
        valids = false;
    } else if (Number(day.value) <= 0) {
        dayE.innerText = 'Enter Valid days';
        dayE.classList.add('input-error')
        valids = false;
    } else {
        dayE.innerText = '';
        dayE.classList.remove('input-error')
    }

    return valids
}

function showAlert(message, type = "success") {
    let alertContainer = document.getElementById("customAlert");
    let alertBox = document.getElementById("alertBox");
    let alertMsg = document.getElementById("alertMsg");

    alertMsg.innerText = message;

    if (type === "success") {
        alertBox.classList.add("custom-alert-box");
    }

    alertContainer.style.display = "flex";

    setTimeout(() => {
        alertContainer.style.display = "none";
    }, 1500);
}

function showtask() {
    let tasklist = document.getElementById('taskList')
    tasklist.innerHTML = ''

    let tasks = JSON.parse(localStorage.getItem("tasks")) || []    // it get saved data

    tasks.forEach((task, index) => {
        let items = document.createElement('tr') // it is create new row

        if (task.status === "Overdue") {
            items.classList.add('table-danger');
        }

        items.innerHTML = `
        <td>${index + 1}</td>
      <td>${task.title}</td>
      <td>${task.priority}</td>
      <td>${task.days}</td>
      <td>${task.status}</td>
      <td class="btns">
        <button class=" btn-sm complete-btn" onclick="taskComplete(${index})"><i class="bi bi-check2 text-light"></i></button>
        <button class=" btn-sm delete-btn" onclick="deleteTask(${index})"><i class="bi bi-trash3-fill text-light"></i></button>
      </td>
    `;

        tasklist.appendChild(items)  // it is add created task into the row

    })
}

function taskComplete(index) {
    // let row = btn.closest('tr');    //closest() is used to find the nearest parent element that matches something  
    // let status = row.children[3];         // It gives you all direct child elements inside a parent
    // status.innerText = "Completed";
    // row.classList.remove('table-danger');

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks[index].status = "Completed";

    localStorage.setItem("tasks", JSON.stringify(tasks));

    showtask();

}

function deleteTask(index) {
    // if (confirm("Are you sure you want to delete?")) {
    //     let row = btn.closest('tr');
    //     row.remove();
    // }

    showConfirm("Are you sure you want to delete?", function (result) {
        if (result) {
            let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

            tasks.splice(index, 1);

            localStorage.setItem("tasks", JSON.stringify(tasks));

            showtask();
            showAlert("Task Deleted Successfully!");
        }
    });
}

function showConfirm(message, callback) {
    let box = document.getElementById("confirmBox");
    let msg = document.getElementById("confirmMsg");
    let yes = document.getElementById("yesBtn");
    let no = document.getElementById("noBtn");

    msg.innerText = message;
    box.style.display = "flex";

    yes.onclick = () => {
        box.style.display = "none";
        callback(true);
    };

    no.onclick = () => {
        box.style.display = "none";
        callback(false);
    };
}


function filter(value) {
    let rows = document.querySelectorAll('#taskList tr');

    rows.forEach(row => {
        let status = row.children[4].innerText.toLowerCase();

        if (value === 'all') {
            row.style.display = '';
        }
        else if (value === 'completed') {
            row.style.display = (status === 'completed') ? '' : 'none';
        }
        else if (value === 'pending') {
            row.style.display = (status === 'pending') ? '' : 'none';
        }
    });
}


setInterval(() => {
    // let rows = document.querySelectorAll('#taskList tr');


    let store = JSON.parse(localStorage.getItem("tasks")) || []

    store.forEach(data => {
        // let days = row.children[2];
        // let status = row.children[3];

        let day = Number(data.days);

        if (data.status !== "Completed") {
            if (day <= 0) {
                data.status = "Overdue";
            } else {
                data.days = day - 1;
            }
        }
    });
    localStorage.setItem("tasks", JSON.stringify(store))
    showtask();
}, 86400000);


window.onload = showtask;