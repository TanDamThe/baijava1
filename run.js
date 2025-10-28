function upDate(previewPic) {
    console.log("Sự kiện onmouseover đã kích hoạt!");
    console.log("Nguồn ảnh:", previewPic.src);
    console.log("Alt ảnh:", previewPic.alt);

    let imageDiv = document.getElementById("image");

    imageDiv.style.backgroundImage = "url('" + previewPic.src + "')";

    imageDiv.innerHTML = previewPic.alt;
}

function unDo() {

    console.log("Sự kiện onmouseout đã kích hoạt!");

    let imageDiv = document.getElementById("image");

    imageDiv.style.backgroundImage = "url('')";

    imageDiv.innerHTML = "Hover over an image below to display here.";
}
