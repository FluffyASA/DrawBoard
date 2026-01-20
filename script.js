const canvas=document.getElementById("draw-area");
const ctx=canvas.getContext("2d");
let curTool="normal";
const fountainTool=document.getElementById("tool-fountain");
const markerTool=document.getElementById("tool-marker");
const eraserTool=document.getElementById("tool-eraser");
const pinkmarker=document.getElementById("tool-pink");
const bluemarker=document.getElementById("tool-blue");
const greenmarker=document.getElementById("tool-green");
const promptmode=document.getElementById("promptmode");
const exportmode=document.getElementById("exportmode");

function downloadimage()
{
    const imageURL=canvas.toDataURL("image/png");
    const link=document.createElement("a");
    link.href=imageURL;
    link.download="mydrawing.png";
    link.click();
}
exportmode.addEventListener("click",downloadimage);

function displayprompt()
{
let prompts=["GIRL SITTING ON A CHAIR", "MONKEY EATING PIZZA", "WALTER WHITE COOKING METH", "JOKER AND BATMAN"];
let index=Math.floor(Math.random()*prompts.length);
alert("your prompt is:"+prompts[index]);
}

promptmode.addEventListener("click",displayprompt);

function usetool(toolname, tooltype)
{
removeclass();
settool(toolname, tooltype);
}

function fountainpen()
{
usetool("fountain",fountainTool);
}

function markerpen()
{
usetool("marker",markerTool);
}

function erasertool()
{
    usetool("eraser",eraserTool);
}

function pinkmarkerpen()
{
usetool("pink",pinkmarker);
}

function bluemarkerpen()
{
usetool("blue",bluemarker);
}
function greenmarkerpen()
{
usetool("green",greenmarker);
}

function settool(toolname, toolelement)
{
curTool=toolname;
toolelement.classList.add("tool-active");
}
function removeclass()
{
const tools=document.querySelectorAll(".tool-icon");
tools.forEach(tool=>tool.classList.remove("tool-active"));
}

fountainTool.addEventListener("click",fountainpen);
markerTool.addEventListener("click",markerpen);
eraserTool.addEventListener("click",erasertool);
pinkmarker.addEventListener("click",pinkmarkerpen);
bluemarker.addEventListener("click",bluemarkerpen);
greenmarker.addEventListener("click",greenmarkerpen);

function setSize()
{
canvas.width=canvas.offsetWidth;
canvas.height=canvas.offsetHeight;
}

//make canvas white
function makecanvaswhite()
{
    ctx.fillStyle="white";
    ctx.fillRect(0,0,canvas.width,canvas.height);
}

//flag to detect whether drawing or not
let isDrawing=false;

function startdrawing(event)
{
    isDrawing=true;
    ctx.beginPath();
  
}

function stopdrawing()
{
    isDrawing=false;
    ctx.beginPath();
}

function draw(event)
{
    if (isDrawing==false)
    {
        return;
    }
    setbrushstyle1();
    ctx.lineTo(event.offsetX, event.offsetY);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(event.offsetX, event.offsetY);
}

function setbrushstyle1()
{
    if (curTool=="normal")
    {
    ctx.lineWidth=5;
    ctx.lineCap="round";
    ctx.strokeStyle="black";
    }
    else if (curTool=="fountain"){
        ctx.lineWidth=2;
        ctx.lineCap="round";
        ctx.strokeStyle="black";
        ctx.globalAlpha=0.9;
    }
    else if (curTool=="marker")
     {
    ctx.lineWidth=7;
    ctx.lineCap="round";
    ctx.strokeStyle="black";
    ctx.globalAlpha=1;
    }
    else if (curTool=="pink")
    {
        ctx.lineWidth=5;
        ctx.lineCap="round";
        ctx.strokeStyle="#FE347E";
        ctx.globalAlpha=2;
    }

     else if (curTool=="blue")
    {
        ctx.lineWidth=5;
        ctx.lineCap="round";
        ctx.strokeStyle="cyan";
        ctx.globalAlpha=2;
    }
     else if (curTool=="green")
    {
        ctx.lineWidth=5;
        ctx.lineCap="round";
        ctx.strokeStyle="#39FF14";
        ctx.globalAlpha=2;
    }
    else
    { ctx.lineWidth=8;
        ctx.lineCap="round";
        ctx.strokeStyle="WHITE";
        ctx.globalAlpha=2;


    }

}

function initCanvasEvents()
{

    canvas.addEventListener("mousedown",startdrawing);
    canvas.addEventListener("mouseup",stopdrawing);
    canvas.addEventListener("mouseleave",stopdrawing);
    canvas.addEventListener("mousemove",draw);
}

function init()
{
    setSize();
    makecanvaswhite();
    initCanvasEvents();
}

init();

