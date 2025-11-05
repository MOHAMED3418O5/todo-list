 let input = document.querySelector(".task");
    let btu = document.querySelector(".btu");
    let tasks = document.querySelector(".tasks");
    let clearAllBtn = document.querySelector(".clear-btn");
    let remaining = document.getElementById("remaining");


    let arrayOFtasks = [];

    // ✅ تحميل المهام من localStorage عند فتح الصفحة
    
if (window.localStorage.getItem("tasks")) {
  arrayOFtasks = JSON.parse(window.localStorage.getItem("tasks"));
  addElementsTopageFrom(arrayOFtasks);
}

    // ✅ عند الضغط على زر الإضافة
    btu.onclick = function () {
      if (input.value.trim() !== "") {
        addtasksToArray(input.value);
        input.value = "";
      }
    };

    // ✅ إضافة مهمة جديدة للمصفوفة
    function addtasksToArray(tasktext) {
      const task = {
        id: Date.now(),
        title: tasktext,
        completed: false,
      };

      arrayOFtasks.push(task);
      addElementsTopageFrom(arrayOFtasks);
      addDataToLocalStorageFrom(arrayOFtasks);
    }

    // ✅ عرض المهام على الصفحة
    function addElementsTopageFrom(arrayOFtasks) {
      tasks.innerHTML = "";

      arrayOFtasks.forEach((task) => {
        let div = document.createElement("div");
        let edit = document.createElement("button");
// div.style.cssText = ` overflow: scroll;`;
        div.className = "task-item";
        div.setAttribute("data-id", task.id);
        if (task.completed) div.classList.add("done");

        div.textContent = task.title;

        // زر الحذف
        let button = document.createElement("button");
        button.textContent = "Done";

        // عند الضغط على الزر نحذف المهمة
        button.onclick = function (e) {
          e.stopPropagation(); // عشان ما يشتغلش حدث التحديد
          deleteTaskWith(task.id);
        };

       
        div.appendChild(button);
        div.appendChild(edit)
        tasks.appendChild(div);
        
        //edit button 
        const Edit = document.querySelector("#edit");
        let text_content = "edit";
        edit.textContent =text_content.toLocaleUpperCase()
       edit.style.cssText = `    margin-left: 10px;`;
  

       edit.addEventListener("click", function (e) {
         e.stopPropagation(); // عشان ما يغيّرش حالة المهمة عند الضغط

         // إنشاء input مؤقت لتعديل النص
         const inputEdit = document.createElement("input");
         inputEdit.type = "text";
         inputEdit.value = task.title;
         inputEdit.className = "edit-input";

         // زر الحفظ
         const saveBtn = document.createElement("button");
         saveBtn.textContent = "Save";

         // نفرّغ محتوى div ونضيف عناصر التعديل
         div.innerHTML = "";
         div.appendChild(inputEdit);
         div.appendChild(saveBtn);

         saveBtn.onclick = function () {
           const newText = inputEdit.value.trim();
           window.alert("save done ✔");
           if (newText !== "") {
             // تحديث النص في المصفوفة
             arrayOFtasks = arrayOFtasks.map((t) => {
               if (t.id === task.id) {
                 return { ...t, title: newText };
               }
               return t;
             }
            
            );

             // إعادة عرض المهام وتحديث localStorage
             addElementsTopageFrom(arrayOFtasks);
             addDataToLocalStorageFrom(arrayOFtasks);
           }
         };
       });

      });

      // ✅ تحديث العداد بعد عرض المهام
      updateCounter();
    }

    // ✅ حذف المهمة
    function deleteTaskWith(taskId) {
      arrayOFtasks = arrayOFtasks.filter((task) => task.id !== taskId);
      addElementsTopageFrom(arrayOFtasks);
      addDataToLocalStorageFrom(arrayOFtasks);
    }

    // ✅ تغيير حالة المهمة (تمت / لم تتم)
    function toggleTaskStatus(taskId) {
      arrayOFtasks = arrayOFtasks.map((task) => {
        if (task.id === taskId) {
          return { ...task, completed: !task.completed };
        }
        return task;
      });

      addElementsTopageFrom(arrayOFtasks);
      addDataToLocalStorageFrom(arrayOFtasks);
    }

    // ✅ حفظ البيانات في localStorage
    function addDataToLocalStorageFrom(arrayOFtasks) {
      window.localStorage.setItem("tasks", JSON.stringify(arrayOFtasks));
    }

    // ✅ حذف كل المهام
    clearAllBtn.onclick = function () {
      if (confirm("هل أنت متأكد من حذف كل المهام؟")) {
        arrayOFtasks = [];
        tasks.innerHTML = "";
        localStorage.removeItem("tasks");
        updateCounter();
      }
    };

    // ✅ تحديث العداد التنازلي
    function updateCounter() {
      const remainingTasks = arrayOFtasks.filter(task => !task.completed).length;
      remaining.textContent = remainingTasks;
    }
    
   
