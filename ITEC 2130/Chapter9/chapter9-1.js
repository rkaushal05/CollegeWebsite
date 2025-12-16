document.write("hello");
function changeImage()
{
    document.getElementById("image1").src="2.jpg;"
}
function changeHeight() 
{
    document.getElementById("image1").height = ("200");
    document.getElementById("image1").width = ("200");
}
function changeback() 
{
    document.getElementById("image1").height = ("100");
    document.getElementById("image1").width = ("100");
}
function backgroundColor()
{
    var c=document.getElementById("colo").value;
    document.body.style.backgroundColor=c;
}
function changeText(color) 
{
    document.body.style.color=color;
}