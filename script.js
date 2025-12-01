// 1 kg=2.205 pounds
const weightinput=document.querySelector("input");
const errordisplay=document.querySelector(".error-display");
const resultdisplay=document.querySelector(".display-span");


weightinput.addEventListener("input", handleInputchanges);

function handleInputchanges(e){
    const weight=e.target.value;
    if(weight ==="" || isNaN(weight)){
       errordisplay.textContent="invalid weight";
    if(resultdisplay!=="") {
        resultdisplay.textContent="";
    }
    return;
    }else{
        if(errordisplay!==""){
            errordisplay.textContent="";
        }

        const weightInkg=(Number(weight)/2.205).toFixed(4);
        resultdisplay.textContent=weightInkg;
    }
};


