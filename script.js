let input = document.getElementById('inputBox');
let buttons = document.querySelectorAll('.calculator button');
let string = "";
let arr = Array.from(buttons);
arr.forEach(button => {
    button.addEventListener('click', (e) =>{
       if (e.target.innerHTML == '=') {
    try {
        string = eval(string);
        if (string == Infinity || string == -Infinity) {
            input.value = "Error";
            string = "";
        } else {
            input.value = string;
        }
    } catch {
        input.value = "Error";
        string = "";
    }
}
        else if(e.target.innerHTML == 'AC'){
            string = "";
            input.value = string;
        }
       else if (e.target.innerHTML == 'DEL') {
    string = string.slice(0, -1);  
    input.value = string;
}
        else{
            string += e.target.innerHTML;
            input.value = string;
        }
        
    })
})
document.addEventListener('keydown', function (event) {
    let key = event.key;
    if ((key >= '0' && key <= '9') || key === '.' || key === '+' || key === '-' || key === '*' || key === '/' || key === '%') {
        string += key;
        input.value = string;
    }
    else if (key === 'Enter' || key === '=') { 
        try {
            string = eval(string);
            input.value = string;
        } catch {
            input.value = "Error";
            string = "";
        }
    }
    else if (key === 'Backspace') {  
        string = string.slice(0, -1);
        input.value = string;
    }
    else if (key === 'Escape') {  
        string = "";
        input.value = string;
    }
});
document.getElementById('themeToggle').addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
});
