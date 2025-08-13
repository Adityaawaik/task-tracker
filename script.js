let tasktracker = document.querySelector("#tasktracker");

let listOfTask = document.querySelector(".listOfTask");

let plusbtn = document.querySelector("#plusbtn");

let task = [];

plusbtn.addEventListener("click", () => {
  if (tasktracker.value.trim() === "") {
    return false;
  }
  console.log(tasktracker.value);
  console.log("clicked");

  task.push(tasktracker.value.trim());
  addNewList(task[task.length - 1]);
  console.log(task);

  tasktracker.value = "";
});

function addNewList(listitem) {
  this.listitem = listitem;
  let newList = document.createElement("li");
  let textNode = document.createTextNode(this.listitem);
  //   console.log(textNode);

  newList.append(textNode);

  let img1 = document.createElement("img");
  img1.className = "dustbin";
  img1.src = "https://cdn-icons-png.flaticon.com/512/3439/3439691.png";
  img1.style.width = "25px";
  img1.style.height = "25px";
  img1.style.position = "absolute";
  img1.style.right = "0%";

  let img2 = document.createElement("img");
  img2.src = "https://www.svgrepo.com/show/491147/tick.svg";
  img2.className = "tickmark";
  img2.style.width = "25px";
  img2.style.height = "25px";
  img2.style.position = "absolute";
  img2.style.left = "0%";

  newList.appendChild(img1);
  newList.appendChild(img2);

  listOfTask.append(newList);
  let imgselector = document.querySelectorAll(".dustbin");
  imgselector.forEach((eachbin) => {
    eachbin.addEventListener("click", () => {
      eachbin.remove();
      removeList();
    });
  });

  let img2selector = document.querySelectorAll(".tickmark");
  img2selector.forEach((eachtickmark) => {
    eachtickmark.addEventListener("click", () => {
      strikeList();
    });
  });

  let list = document.querySelectorAll("li");
  console.log(list);

  function removeList() {
    list.forEach((removeList) => {
      removeList.addEventListener("click", () => {
        removeList.remove();
      });
    });
  }

  function strikeList() {
    list.forEach((strikelist) => {
      strikelist.addEventListener("click", () => {
        strikelist.style.textDecoration = "line-through";
        strikelist.style.textDecorationColor = "red";
      });
    });
  }
}
