function extraOnProgramLoad()
{
  
}

function extraOnFieldFocus(curObj)
{
}

function extraOnFieldBlur(curObj)
{
   if(curObj.id=="usm_emailid" && curObj.value!="")
   {
	return validateEmail(curObj.id);
    }
}

function myKeyListener(ev,sad)
{
  return;
}

function save_fun()
{
  doOnSave();
}