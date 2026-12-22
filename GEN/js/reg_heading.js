function extraOnProgramLoad()
{
}

function extraOnFieldFocus(curObj)
{
}

function extraOnFieldBlur(curObj)
{
}

function preValidation(gridobj,rowno,colno,colnm,colval)
{
// cursor on first editable column of last row at that time if validation not required of that column 
// then this last row delete using this doOnPreValidation function can do

  var status=doOnPreValidation(gridobj,rowno,colno,colnm,colval); 
  return status;
}

function extra_cell_validation(gridobj,rowno,colno,colnm,colval)
{
	
	
// after validation of last editable column add blank row
//alert(colval);
  var status=doOnExtraCellValidation(gridobj,rowno,colno,colnm,colval);
  return status;
}

function doOnRowSelected(id)
{
  	doOnRowSelected_V1(this);
}

function myKeyListener(ev,key)
{
  return ;
}

function save_fun()
{
  doOnSave();
}