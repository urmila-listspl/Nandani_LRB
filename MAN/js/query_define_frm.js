var queryrept_prmtl1_gen_obj="";
var queryrept_grdcltl2_gen_obj="";
var copyFlag=0;
var qrdfmodule = "";
var qrdfprgid = "";
var qrdfdesc = "";
var prgidcopy = "";

function extraOnProgramLoad()
{
	queryrept_prmtl1_gen_obj=getGridObject('queryrept_prmtl1_gen');
	queryrept_grdcltl2_gen_obj=getGridObject('queryrept_grdcltl2_gen');
}

function extraOnFieldFocus(currentObject)
{
}

function extraOnFieldBlur(currentObject)
{
	if(currentObject.id=="qrdf_prgid" && currentObject.value!="" && exeQryFlag==0 &&copyFlag==0)
	{
		if(queryrept_prmtl1_gen_obj.getRowsNum()==0 && queryrept_grdcltl2_gen_obj.getRowsNum()==0)
		{
			document.getElementById("prgid_copy").disabled=false;
			document.getElementById("copy_query").disabled=false;
			document.getElementById("copy_query").className='enabled';
		}
	}
	if(currentObject.id=="qrdf_staticdynamic" && currentObject.value!="")
	{
		if(currentObject.value=="D")
		{
			 document.getElementById("qrdf_dynamictable").disabled=false;
			 setPropertyValue("queryrept_defmst_gen","qrdf_dynamictable","required",'y');
		}
		else
		{
			 document.getElementById("qrdf_dynamictable").disabled=true;
			 setPropertyValue("queryrept_defmst_gen","qrdf_dynamictable","required",'n');
		}
    }

}

function extraDoOnCheck(rowId, cellInd, state)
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
//alert(gridobj+"   "+rowno+",   "+colno+",    "+colnm+",     "+colval);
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
	var issave = checkKeywords();
	if(issave == 0)
	{
		if(copyFlag==1)
		{
			exeQryFlag=0;
			copyFromValueAtSave(queryrept_prmtl1_gen_obj);
			setZeroValue('queryrept_prmtl1_gen')
			copyFromValueAtSave(queryrept_grdcltl2_gen_obj);
			setZeroValue('queryrept_grdcltl2_gen')
		}
	  	doOnSave();
	}
}
function doOnMyAfterSave()
{
	var qrdfmodule=document.getElementById("qrdf_module").value;
	var qrdfprgid=document.getElementById("qrdf_prgid").value;
	var baseurl=document.URL;
	var p=baseurl.indexOf(projectName+"/");
	p=baseurl.indexOf("/",p+1);
	baseurl=baseurl.substring(0,p+1);
	baseurl=baseurl+"jsplib/queryFormBuilder.jsp?module="+qrdfmodule;
	baseurl=baseurl+"&queryCode="+qrdfprgid;
	//alert(baseurl);
	document.getElementById("callUrl").value=baseurl;
	return true;
}

function addRow(tableName)
{
	 addRowInGrid(tableName);
	 var gridObject=getGridObject(tableName);
	 var noofrows=gridObject.getRowsNum();
	 if(tableName == "queryrept_prmtl1_gen")
	 {
		 var colno=getColumnNo(gridObject,"qrpm_dispseq");
		gridObject.cells(noofrows,colno).setValue(noofrows);
	}
	else if(tableName == "queryrept_grdcltl2_gen")
	{
		var colno=getColumnNo(gridObject,"qrgc_coldispseq");
		gridObject.cells(noofrows,colno).setValue(noofrows);
	}
}   
 

function copy_query_fun()
{ 
	if(exeQryFlag==0 )
	{
		qrdfmodule = document.getElementById("qrdf_module").value;
		qrdfprgid = document.getElementById("qrdf_prgid").value;
		qrdfdesc = document.getElementById("qrdf_desc").value;
		prgidcopy = document.getElementById("prgid_copy").value;
	
		if(!isBlank(prgidcopy))			
		{
			copyFlag=1;
			document.getElementById('qrdf_prgid').value = prgidcopy; 
			document.getElementById('prgid_copy').value = ''; 
			setZeroValueFlag='y';
			tableExecuteQuery();
			alert("Processing Complete");
			document.getElementById("qrdf_module").value = qrdfmodule;
			document.getElementById('qrdf_prgid').value = qrdfprgid; 
			document.getElementById('qrdf_desc').value = qrdfdesc;
			exeQryFlag=0;
		}
	}
}
function copyValueAtEnd(tableName)
{
	var gridObject=getGridObject(tableName);
	var noofrows=gridObject.getRowsNum()+1;
	var from_row_id=gridObject.getSelectedId();
	if(gridObject.doesRowExist(from_row_id))
	{
		var noofcol=gridObject.getColumnCount()-1;
		addRowInGrid(tableName);
		var to_row_id=gridObject.getRowId(gridObject.getRowsNum()-1);
		gridObject.copyRowContent(from_row_id,to_row_id);
		gridObject.selectRow(to_row_id,false);
		 if(tableName == "queryrept_prmtl1_gen")
		 {
			 var colno=getColumnNo(gridObject,"qrpm_dispseq");
			gridObject.cells(to_row_id,colno).setValue(noofrows);
		}
		else if(tableName == "queryrept_grdcltl2_gen")
		{
			var colno=getColumnNo(gridObject,"qrgc_coldispseq");
			gridObject.cells(to_row_id,colno).setValue(noofrows);
		}
		else if(tableName == "query_linkquery_gen")
		{
			var colno=getColumnNo(gridObject,"qlnq_qryseq");
			gridObject.cells(to_row_id,colno).setValue(noofrows);
		}
		gridObject.cells(to_row_id,noofcol).setValue(0);
	}
}

function afterExecuteQuery(tableName)
{
	 if(tableName=="queryrept_defmst_gen")
	 {
		 if(exeQryFlag==1)
		 {
			 document.getElementById("prgid_copy").disabled=true;
			 document.getElementById("copy_query").disabled=true;
			 document.getElementById("copy_query").className='disabled';
		 }
		 if(document.getElementById("qrdf_staticdynamic").value=='D')
		 {
			 document.getElementById("qrdf_dynamictable").disabled=false;
 			 setPropertyValue("queryrept_defmst_gen","qrdf_dynamictable","required",'y');
		 }
		 else
		 {
			 document.getElementById("qrdf_dynamictable").disabled=true;
 			 setPropertyValue("queryrept_defmst_gen","qrdf_dynamictable","required",'n');
		 }
	 }
} 


function checkKeywords()
{
	
	var keywords = "#delete #insert #update #drop #truncate #alter #create ";
	var qrdf_dbprocwithprm  = document.getElementById("qrdf_dbprocwithprm").value;
	var qrdf_qrytoexecute   = document.getElementById("qrdf_qrytoexecute").value;
	var qrdf_where   	    = document.getElementById("qrdf_where").value;
	var qrdf_orderby		= document.getElementById("qrdf_orderby").value;
	
	var keys = keywords.split("#");
	var isvalid = 0;
	for(var i=1;i<keys.length;i++)
	{
		if(!isBlank(qrdf_dbprocwithprm))
		{
			if((qrdf_dbprocwithprm.toUpperCase()).indexOf(keys[i].toUpperCase()) >= 0)
			{
				isvalid = 1;
			}
		}
		if(!isBlank(qrdf_qrytoexecute))
		{
			if((qrdf_qrytoexecute.toUpperCase()).indexOf(keys[i].toUpperCase()) >= 0)
			{
				isvalid = 1;
			}
		}
		if(!isBlank(qrdf_where))
		{
			if((qrdf_where.toUpperCase()).indexOf(keys[i].toUpperCase()) >= 0)
			{
				isvalid = 1;
			}
		}
		if(!isBlank(qrdf_orderby))
		{
			if((qrdf_orderby.toUpperCase()).indexOf(keys[i].toUpperCase()) >= 0)
			{
				isvalid = 1;
			}
		}
		if(isvalid == 1)
		{
				alert("You Are Not Allowed To Use Insert , Update , Delete , Drop , Truncate Keywords In Database Procedure, Query To Execute, Query1 To Execute, Query2 To Execute , So This Will Not Saved");
			break;
		}
	}
	if(isvalid == 1)
	return 1;
	if(isvalid == 0)
	return 0;
	
	//return 0;
}