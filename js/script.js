// Toggle navigation menu for responsiveness
function myFunction() {
  var x = document.getElementById("myTopnav");
  if (x.className === "topnav") {
    x.className += " responsive"; // Add responsive class to show the menu
  } else {
    x.className = "topnav"; // Remove responsive class to hide the menu
  }
}



//-- W3 SCHOOLS https://www.w3schools.com/howto/tryit.asp?filename=tryhow_js_filter_elements//
//shows all hats for when the page first loads
document.addEventListener("DOMContentLoaded", function () {
      filterSelection("all");
    });

//filtering out elements
function filterSelection(c) {
  var x = document.getElementsByClassName("filterDiv");
  if (c === "all") c = ""; 
  for (var i = 0; i < x.length; i++) {
    w3RemoveClass(x[i], "show");
    if (x[i].className.indexOf(c) > -1) w3AddClass(x[i], "show");
  }
}

// add a class
function w3AddClass(element, name) {
  var arr1 = element.className.split(" ");
  var arr2 = name.split(" ");
  for (var i = 0; i < arr2.length; i++) {
    if (arr1.indexOf(arr2[i]) === -1) {
      element.className += " " + arr2[i];
    }
  }
}

// remove a lass
function w3RemoveClass(element, name) {
  var arr1 = element.className.split(" ");
  var arr2 = name.split(" ");
  for (var i = 0; i < arr2.length; i++) {
    while (arr1.indexOf(arr2[i]) > -1) {
      arr1.splice(arr1.indexOf(arr2[i]), 1);
    }
  }
  element.className = arr1.join(" ");
}

// add active to ehichever button was clicked
var btnContainer = document.getElementById("myBtnContainer");
var btns = btnContainer.getElementsByClassName("btn");
for (var i = 0; i < btns.length; i++) {
  btns[i].addEventListener("click", function () {
    var current = document.getElementsByClassName("active");
    current[0].className = current[0].className.replace(" active", "");
    this.className += " active";
  });
}
