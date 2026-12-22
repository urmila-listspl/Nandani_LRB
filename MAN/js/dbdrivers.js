function extraOnProgramLoad()
{
	document.getElementById("Delete_Entry").onclick = function()
	{
		//this entry for adding my validation to default driver type
		validDeleteEntry();	
	};
}

function extraOnFieldFocus(currentObject)
{
}

function callChange()
{
	//resetForm_fun();	
}
function beforeDeleteEntry()
{
	return true;
}

function extraOnFieldBlur(currentObject)
{
	if(currentObject.id == "dbd_drivertype" && !isBlank(currentObject.value) && exeQryFlag==0)
	{
		var type = document.getElementById("dbd_drivertype").value;
		if(type == 'D')
		{
			loadDefault();	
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
	doOnSave();
}
 
function afterExecuteQuery(tableName)
{  
	
}

function loadDefault()
{
	var qry_def = "select dbd_drivertype,dbd_driverid,dbd_title,dbd_dblink,dbd_user from dbdrivers where dbd_drivertype='D'";
	newExecuteQuery("qry_def","","jsplib/exeLoadData.jsp","n","MAN",'master',qry_def);	
	//alert(getResultData);
	
	if(getResultData != "")
	{
		//alert("Default Found");
		document.getElementById("dbd_driverid").readOnly = true;
		var data_split = getResultData.split("~");
		//document.getElementById("dbd_drivertype").value = data_split[0];
		document.getElementById("dbd_driverid").value = data_split[1];
		document.getElementById("dbd_title").value = data_split[2];
		document.getElementById("dbd_title").focus();
		document.getElementById("dbd_dblink").value = data_split[3];
		document.getElementById("dbd_user").value = data_split[4];
	}
}	

function createDBLink()
{
	var ret_val = window.showModalDialog("../jspservlet/databaselink.jsp",null,"dialogHeight:400px; dialogWidth:700px; dialogTop:0px; dialogLeft:50px; resizable:yes; dialogStatus:yes; scroll:yes;"); 	
}

function testDriver()
{
	//alert("In testDriver");	
	var driverid = document.getElementById("dbd_driverid").value;
	var user = document.getElementById("dbd_user").value;
	var dblink = document.getElementById("dbd_dblink").value;
	if(driverid == "")
	{
		alert("Please Enter Driver ID");
	}
	else if(user == "")
	{
		alert("Please Enter User");
	}
	else
	{
		//alert("OK");
		if(dblink == "")
		{	
			var qry_user = "select testDriver('x','"+user+"') from dual";
			newExecuteQuery("qry_user","","jsplib/exeLoadData.jsp","n","MAN",'master',qry_user);
			//alert("qry_user "+getResultData);
			
			if(getResultData == "NO_DATA")
			{
				alert("No Data Found, Please Check User");	
			}
			else if(getResultData == "SUCC")
			{
				alert("Test Connection Succeeded");		
			}
			else if(getResultData == "ERR")
			{
				alert("Error Occured While Testing");
			}
		}
		else
		{
			//alert("In Else");
			var qry_db_link = "select testDriver('"+dblink+"','"+user+"') from dual";
			newExecuteQuery("qry_db_link","","jsplib/exeLoadData.jsp","n","MAN",'master',qry_db_link);
			//alert("qry_db_link "+getResultData);
			
			if(getResultData == "NO_DATA")
			{
				alert("No Data Found, Please Check Username");	
			}
			else if(getResultData == "SUCC")
			{
				alert("Test Connection Succeeded");		
			}
			else if(getResultData == "ERR")
			{
				alert("Error Occured While Testing");
			}
		}
	}
}


function validDeleteEntry()
{
	//alert(1);
	var type = document.getElementById("dbd_drivertype").value;
	if(type == 'D')
	{
		alert("You Cannot Delete Default Driver Type, You Can only Modify Default Driver Type");
	}
	else
	{
		deleteEntry();	
	}
}