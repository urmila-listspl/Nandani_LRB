function extraOnProgramLoad()
{
	document.getElementById('Save').style.display = 'none';
	var type = document.getElementById('typeofoperation').value;
	if(type == 'it')
		disableOrEnableWhenImport();
	else if(type == 'et')
		disableOrEnableWhenExport();
}

function extraOnFieldFocus(currentObject)
{
}

function beforeDeleteEntry()
{
	return true;
}

function extraOnFieldBlur(currentObject)
{
	if(currentObject.id == 'importQueryId')
	{
		var importQuery = "select count(*) from defrepqrymaphdr where drqmhdr_defid = '"+currentObject.value+"'";
		newExecuteQuery("importQuery","importQuery","jsplib/exeLoadData.jsp","n","MAN",'master',importQuery);	
		var retCount = Number(getResultData);
		if(retCount == 1)
		{
			alert('This Query Id Is Already Used, Give The Different Query Id');	
			currentObject.value = "";
		}
	}
}


function doOnMyFieldChange(currentObject)
{
	var val = currentObject.value; 
	if(val == 'et')
		disableOrEnableWhenExport();	
	else if(val == 'it')
		disableOrEnableWhenImport();
}

function disableOrEnableWhenExport()
{
	document.getElementById('lbl_exportimportmessage').innerHTML = '';
	document.getElementById('importQueryId').value = null;
	document.getElementById('importFileName').value = null;
	document.getElementById('importQueryId').disabled = true;
	document.getElementById('importFileName').disabled = true;
	document.getElementById('import').disabled = true;
	document.getElementById('exportqueryid').disabled = false;
	document.getElementById('exportQueryName').disabled = false;
	document.getElementById('export').disabled = false;
}

function disableOrEnableWhenImport()
{
	document.getElementById('lbl_exportimportmessage').innerHTML = '';
	document.getElementById('exportqueryid').value = null;
	document.getElementById('exportQueryName').value = null;
	document.getElementById('importQueryId').disabled = false;
	document.getElementById('importFileName').disabled = false;
	document.getElementById('import').disabled = false;
	document.getElementById('exportqueryid').disabled = true;
	document.getElementById('exportQueryName').disabled = true;
	document.getElementById('export').disabled = true;
}

function extraDoOnCheck(rowId, cellInd, state)
{
}
function preValidation(gridobj,rowno,colno,colnm,colval)
{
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

function dataExport()
{
	var queryid = document.getElementById('exportqueryid').value;
	document.getElementById('lbl_exportimportmessage').innerHTML = 'Started Processing....';
	if(!isBlank(queryid))
	{
		$.ajax({
			url  : "../../jsplib/dataExport.jsp?queryid="+queryid,
			type : "text",
			success:function(resdata)
			{
				resdata = resdata.trim();
				console.log(resdata);
				document.getElementById('lbl_exportimportmessage').innerHTML = resdata;
			},
			error:function(resdata)
			{
				document.getElementById('lbl_exportimportmessage').innerHTML = "Error Occured";
			}
		});
	}
	else if(isBlank(queryid))
	{
		alert('Query Id Must Be Entered');	
	}
}

function dataImport()
{
	var filename = document.getElementById('importFileName').value;
	var queryid  = document.getElementById('importQueryId').value;
	
	if(isBlank(queryid))
	{
		alert('New Query Id Must Be Entered');
		return false;
	}
	else if(isBlank(filename))
	{
		alert('Choose .SQL File To Import Data');
		return false;
	}
	else if(!isBlank(filename) && filename.indexOf('.SQL') < 0)
	{
		alert('Only .SQL File Allowed');	
		return false;
	}
	else
	{
		if(confirm('Before Importing Data, Please Make Sure That .SQL Present On Server Side'))
		{
			filename = filename.substring(filename.lastIndexOf("\\") + 1, filename.length);
			document.getElementById('lbl_exportimportmessage').innerHTML = 'Started Processing....';
			$.ajax({
				url  : "../../jsplib/dataImport.jsp?queryid="+queryid+"&filename="+filename,
				data : {queryid : queryid, filename : filename},
				type : "text",
				success:function(resdata)
				{
					resdata = resdata;
					document.getElementById('lbl_exportimportmessage').innerHTML = resdata;
				},
				error:function(resdata)
				{
					document.getElementById('lbl_exportimportmessage').innerHTML = 'Error Occured';
				}
			});
		}
	}
}



