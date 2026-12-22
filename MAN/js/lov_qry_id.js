var queryrept_prmtl1_gen_obj="";
var queryrept_grdcltl2_gen_obj="";
var copyFlag=0;
var qrdfmodule = "";
var qrdfprgid = "";
var qrdfdesc = "";
var prgidcopy = "";
var chkgridselect = 0;
var retData =0;

function extraOnProgramLoad()
{
	queryrept_prmtl1_gen_obj=getGridObject('querylov_gen');

	/*document.getElementById("Delete_Row").onclick=function()
	{
		deleteMyRow();
	};*/
}

function deleteMyRow() {	
		/*if(chkgridselect == 1) {
alert(1);
			queryrept_prmtl1_gen_obj.cells(queryrept_prmtl1_gen_obj.getSelectedId(),(queryrept_prmtl1_gen_obj.getColumnCount()-1)).setValue(-1);
			deleteRow_fun();
		}*/
		
}

function insertAbove(name) {
	if(name == 'queryrept_prmtl1_gen') { //<primary_key_fields>qrpm_qryorrpt,qrpm_module,qrpm_prgid,qrpm_dispseq,qrpm_prmid</primary_key_fields>
		//var prevrowid = queryrept_prmtl1_gen_obj.getSelectedId();
		//queryrept_prmtl1_gen_obj.selectRow(prevrowid,false);
		setPropertyValue("queryrept_prmtl1_gen","","primary_key_fields","");
		insertBeforeRow(queryrept_prmtl1_gen_obj,['','',false]);
		setPropertyValue("queryrept_prmtl1_gen","","primary_key_fields","qrpm_qryorrpt,qrpm_module,qrpm_prgid,qrpm_dispseq,qrpm_prmid");
		
		var curval = 0,nextval = queryrept_prmtl1_gen_obj.getRowsNum();
		var rowid = queryrept_prmtl1_gen_obj.getSelectedId();
		queryrept_prmtl1_gen_obj.selectRow(rowid-1,true);
		for(var i = queryrept_prmtl1_gen_obj.getRowsNum() - 1; i >= 0; i--)
		{
			alert(i+"..."+nextval);
			//set_field_value('queryrept_prmtl1_gen', 'qrpm_dispseq', nextval, queryrept_prmtl1_gen_obj.getRowId(i));
			queryrept_prmtl1_gen_obj.cells(i,getColumnNo(queryrept_prmtl1_gen_obj,"qrpm_dispseq")).setValue(nextval);
			nextval = nextval - 1;
		}
	}
}


function extraOnFieldFocus(currentObject)
{
}

function extraOnFieldBlur(curObj)
{
	var qryid=document.getElementById('qry_id').value;

	$.ajax({
		 url  : "../jspservlet/read_xmlfile.jsp?idval="+qryid,
		 type : "POST",
		 dataType : "text",
		 async : false,
		 success : function(data)
		 {
			retData=data;
		 },
		 error : function(data)
		 {
			alert('Error Occured While Creating Query Id'); 
			
		 }
			   
    });
      if(retData ==1)
		{
		alert('Given Query Id  Is Already Created');
		curObj.value= "";
		document.getElementById('qry_id').focus();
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
   document.getElementById('Delete_Row').style.display = '';
  /* if(queryrept_prmtl1_gen_obj == this) {
	   chkgridselect = 1;
   }
  */
}

function myKeyListener(ev,sad)
{
  return;
}

function countWords(str) {
   str = str.replace(/(^\s*)|(\s*$)/gi,"");
   str = str.replace(/[ ]{2,}/gi," ");
   str = str.replace(/\n /,"\n");
   return str.split(' ').length;
   }
   function test(words) {
    var n = words.split(" ");
    return n[n.length - 1];

}
function doOnMyBeforeSave()
{
	var qryid=document.getElementById('qry_id').value;
	var qryexe=document.getElementById('qry_exe').value;
	var coltitle="";
	var colwidth="";
	var colallign="";
	if(!isBlank(qryid))
	{ 
		// var gridObject=getGridObject('querylov_gen');
		 var columnNo=getColumnNo(queryrept_prmtl1_gen_obj,'qry_coltitle');
		 var columnNo1=getColumnNo(queryrept_prmtl1_gen_obj,'qry_colwidth');
		 var columnNo2=getColumnNo(queryrept_prmtl1_gen_obj,'qry_colallign');
			   for(var rowCount=1;rowCount<=gridObject.getRowsNum();rowCount++)
				 {
					 var title=queryrept_prmtl1_gen_obj.cells(rowCount,columnNo).getValue();
					 var width=queryrept_prmtl1_gen_obj.cells(rowCount,columnNo1).getValue();
					 var allign=queryrept_prmtl1_gen_obj.cells(rowCount,columnNo2).getValue();
					 if(!isBlank(title) && !isBlank(width)  && !isBlank(allign))
					   {
						 //  alert(countWords(title));
						   var titlcnt=countWords(title);
			if(countWords(title) >1)
				{
				     coltitle=coltitle+","+title ;
				}
				else
				{
					coltitle=coltitle+","+title.split(" ");
				}
							colwidth=colwidth+" "+width;
							colallign=colallign+" "+allign;
					   }
				}
					 coltitle=coltitle.replace(','," ");
					 colwidth=(colwidth.trim()).split(" ");
					 colallign=(colallign.trim()).split(" ");
					     $.ajax({
										 url  : "../jspservlet/write_xmlfile.jsp?idval="+qryid+"&selqry="+qryexe+"&coltit="+coltitle+"&colwidth="+colwidth+"&colallign="+colallign,
										 type : "POST",
										 dataType : "text",
										 async : false,
										 success : function(data)
										 {
											retData=data;
										 },
										 error : function(data)
										 {
											alert('Error Occured While Creating Query Id'); 
										 }
									});	
	}
}
function save_fun()
{
	
	  	doOnSave();
	
}
function doOnMyAfterSave()
{
	
}

function addRow(tableName)
{
	 addRowInGrid(tableName);
	 var gridObject=getGridObject(tableName);
	 var noofrows=gridObject.getRowsNum();
	 if(tableName == "querylov_gen")
	 {
		 var colno=getColumnNo(gridObject,"qry_srno");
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
			alert("Processing Complete");
			tableExecuteQuery();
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
		 if(tableName == "querylov_gen")
		 {
			 var colno=getColumnNo(gridObject,"qry_srno");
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