const screen= document.getElementById('screen');
function appendvalue(value)
   {
        if(screen.value==='0')
     {
        screen.value=value;
     }
       else
     {
        screen.value += value;

     }
   }
function calculate()
   {
      try
          {
             if (screen.value !== "")
                {
                 screen.value = eval(screen.value);
                }
          } 
              catch(error)
          {
            screen.value= "Error";
            setTimeout(() => {screen.value="0";}, 1500);

          }
    }
    function clearscreen()
    {
      const screen= document.getElementById('screen');
      screen.value='0';
    }
    function backspace()
    {
      const screen= document.getElementById('screen');
      if(screen.value.length>1)
      {
         screen.value= screen.value.slice(0,-1);
      }
      else{
         screen.value='0';
      }
    }
