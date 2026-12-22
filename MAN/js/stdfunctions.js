var log_user ="";
function extraOnProgramLoad()
{
 	log_user = document.getElementById("entryby").value;
	//alert("entryby "+log_user);
	document.getElementById("userentryby").value = log_user;
	//alert("log_user "+document.getElementById("entryby").value);
	
}

function beforeDeleteEntry()
{
	return true;
}

function extraOnFieldFocus(currentObject)
{
	
}

function extraOnFieldBlur(currentObject)
{
	if(currentObject.value == " ")
	{
		alert("Space Not Allowed");
		validFieldFlag=1;
		validFlag=1;
		currentObject.focus();
		return false;
	}
	
	if(currentObject.id == "sf_type")
	{
		var funct_type = document.getElementById("sf_type").value;
		
		if(funct_type == 'U')
		{
			document.getElementById('sf_dbdriver').disabled = false;
			document.getElementById("sf_arguments").disabled = false;
		}
		if(funct_type == 'D')
		{
			document.getElementById('sf_dbdriver').disabled = true;
			document.getElementById("sf_arguments").disabled = false;
		}
		if(funct_type == 'V')
		{
			document.getElementById('sf_dbdriver').disabled = true;
			document.getElementById("sf_arguments").disabled = true;
		}
		
		
	}
	
		
	
	
}
function extraDoOnCheck(rowId, cellInd, state)
{
	
	
}
function preValidation(gridobj,rowno,colno,colnm,colval)
{
	//cursor on first editable column of last row at that time if validation not required of that column 
	//then this last row delete using this doOnPreValidation function can do
	var status=doOnPreValidation(gridobj,rowno,colno,colnm,colval); 
	return status;
}

function doOnExtraCellFocus(gridobj,rowno,colno,colnm,colval)
{
	

}

function extra_cell_validation(gridobj,rowno,colno,colnm,colval)
{
	var status=doOnExtraCellValidation(gridobj,rowno,colno,colnm,colval);
	return status;
}

function doOnRowSelected(id)
{
	
	doOnRowSelected_V1(this);
}

function myKeyListener(ev,sad)
{
	return;
}

function save_fun()
{  	
	//alert(document.getElementById("sf_usage").value);
	doOnSave();
}
 
function afterExecuteQuery(tableName)
{  
	//document.getElementById("userentryby").value = 'ABC';
	//alert("In afterExecuteQuery");
	
	//alert(document.getElementById("sf_enttdt").value);
	var user = document.getElementById("userentryby").value;
	//alert(log_user);
	var qry_user="select decode(usm_usrtype,'S','Y','N') from users_mst_gen where usm_code = '"+log_user+"'";
	newExecuteQuery("users_mst_gen","usm_code","jsplib/exeLoadData.jsp","n","MAN",'master',qry_user);
	//alert(getResultData);

	if(getResultData == 'N')
	{
		document.getElementById("sf_argumets").focus;
		document.getElementById("sf_descr").readOnly = true;
		document.getElementById("sf_curstatus").disabled = true;
		document.getElementById("sf_argumets").readOnly = true;
		document.getElementById("sf_details").readOnly = true;
		document.getElementById("sf_usage").readOnly = true;
		document.getElementById("Save").disabled = true;
		document.getElementById("Delete_Entry").disabled = true;
	}
	
}
 
function onTabInt()
{
	//data_tabbar.setOnSelectHandler(tabSelect);
}
function tabSelect(clickTab,exitTab)
{
	return true;
}
function showvalue()
{
	
	
}
function activateEnter(id) 
{
	//alert(id);
	//alert(id.value);
    var key = window.event.keyCode;
	//alert("Key "+key);
    // If the user has pressed enter
    
	if (key == 13) 
	{
		//alert("Enter Pressed");
        id.value = id.value + "\n";
		//id.focus();
        return false;
    }
    
}