// ვიღებთ ელემენტებს HTML-იდან
const taskInput = document.getElementById("taskInput");// ვაკავშირებთ taskInput-ს js-თან//
const addBtn = document.getElementById("addBtn");// ვაკავშირებთ addBtn-ს js-თან//
const taskList = document.getElementById("taskList");// ვაკავშირებთ taskList-ს js-თან//
const clearAllBtn = document.getElementById("clearAllBtn");// ვაკავშირებთ clearAllBtn-ს js-თან//

console.log("script loaded"); // აკავშირებს script-ს ბრაუზერთან//
console.log(addBtn);

// დავალების დამატება
addBtn.addEventListener("click", () => {//როცა addBtn-ზე click მოხდება, გაუშვი ფუნქცია//
  const taskText = taskInput.value.trim();//ზედმეტობებისგან ასუფთავებს//
  if (taskText === "") return;// არ გაუშვებს თუ არაფერი არ ეწერება//

  const li = document.createElement("li");//ვაკავშირებთ li-ს//

  const checkbox = document.createElement("input");// ამით ვამატებთ input-ს ოღონდ როგორც checkbox-ი ისე//
  checkbox.type = "checkbox"; // ამით განვსაზღვრავთ რა სახის არის checkbox//
  checkbox.addEventListener("change", () => {
    li.classList.toggle("completed");//ეს ალურჯებს ტექსტ იმ შემთვევაი თუ შევასრულეთ მითითებული ტექსტი//
  });

  const span = document.createElement("span");// span-ს ვიყენებთ რადგან წინასწარ არ ვიცით რა ტექტსტი იქნება//
  span.textContent = taskText;// ამის დახმარებით ჩვენ ვეუბნებით js-ს რომ ჩაწერილი ტექსტი დაამატოს ჩამონათვალში//

  const delBtn = document.createElement("button");// ვაკავშირებთ წაშლის ღილაკს// 
  delBtn.textContent = "წაშლა";
  delBtn.classList.add("delete-btn");
  delBtn.addEventListener("click", () => { //დაწკაპებისას ვაძლევთ ინფორმაციას რომ li წაშალოს//
    li.remove();
  });

  li.appendChild(checkbox);
  li.appendChild(span);
  li.appendChild(delBtn); //li-ში ვამატებთ checkbox-ს, ტექსტს და შაშლის ღლაკს//

  taskList.appendChild(li);// ვამატებთ li-ს ul-ში//
  taskInput.value = ""; // ამას ვამატებთ რადგან წაშლისას ტექსტი აღარ დარჩეს li-ში//
});

// Clear All
clearAllBtn.addEventListener("click", () => {
  taskList.innerHTML = "";//ამით ყველაფრის წაშლის ღლაკს ვეუბნებით, რომ ul-ში რაც არის ყველაფერი წაშალოს
});