// JavaScript Document
var usergroup_hdr = null;
var usergroup_tlr = null;
var FormXml = "";
var baseurl=document.URL;
//var rowno="";
var BeanArray = "";						// complete table, fields, properties
var GridBean = "";						// grid ids & grid lables					
var LabelBean = ""						// form lable of the lablesfields
var trimCtrlvalue="";
var FormObj = "";
var XmlFile = "" ;
var exeQryFlag=0;
var x=0;
var grdFlg=0;
var curobj="";
var fieldobj;
var validFlag = 0;
var valStr="";
var gridObj="";
var tempobj;
var Str;
var Flag=0;
var cellIndex ="";
var saveFlag=0;
var fl=0;
var delFlag=0;
treeValueStr="";
treeQuery="usergrp";
getResultData=""
var rowIdd="";

function doOnLoad()
{
	usergroup_hdr ="";
	usergroup_tlr = "";
	FormXml = "";
	baseurl=document.URL;
	//rowno="";
	BeanArray = "";						// complete table, fields, properties
	GridBean = "";						// grid ids & grid lables					
	LabelBean = "";					// form lable of the lablesfields
	trimCtrlvalue="";
	FormObj = "";
	XmlFile = "" ;
	exeQryFlag=0;
	x=0;
	grdFlg=0;
	curobj=document.getElementById("ugh_type");
	fieldobj=document.getElementById("ugh_type");
	validFlag = 0;
	valStr="";
	gridObj="";
	tempobj;
	Str;
	Flag=0;
	rowIdd="";
	cellIndex ="";
	treeValueStr="";
	treeQuery="usergrp";
	FormObj = document.getElementById('usergroup_hdr_gen_frm');	// to set the form object to call set val
	XmlFile = "../../config/GEN/usergroup_hdr_gen_frm.xml";
	dictFile = "../../config/english_DICT.xml";
	BeanArray = createFormBean("",XmlFile,"T");
	GridBean = createFormBean("",XmlFile,"G");
	LabelBean = createFormBean(dictFile,XmlFile,"L");
    frm=document.forms;
	fname=frm[0].id;
	setFormTitle("User Group");
	usergroup_tlr = new dhtmlXGridObject("usergroup_tlr");
	usergroup_tlr.setImagePath("../../images/");
	usergroup_tlr.setHeader(GridBean["0*0"]);
	//usergroup_tlr.setColumnIds("ugt_type,ugt_grpcode,ugt_userinitials,ugt_username,");
	usergroup_tlr.setInitWidths("0,0,150,300,0,0")
	usergroup_tlr.setColAlign("left,left,left,left,left,left")
	usergroup_tlr.setColTypes("ro,ro,ed,ro,ro,ro");
	usergroup_tlr.setColSorting("str,str,str,str,str,str")
	usergroup_tlr.setOnEditCellHandler(doOnCellEdit);
	//usergroup_tlr.setOnRowSelectHandler(doOnRowSelected);
	usergroup_tlr.init();
	gridObj=usergroup_tlr;
	document.getElementById("Show_Tree").style.display = '';	
	document.getElementById("Show_Tree").disabled=false;
	//usergroup_tlr.addRow(++x,"",x-1);
	create_hidden_fields(XmlFile);
//	copyFromValueAtAddRow(usergroup_tlr);
	fieldobj=document.getElementById("ugh_type");
	fieldobj.focus();
	document.getElementById("ugh_parentgrptitle").disabled=true;
	document.getElementById("entrystatus").value='A';
	copyFromValueHeader(BeanArray[0]);
	document.forms[0].First.style.display = '';
	document.forms[0].Previous.style.display = '';
	document.forms[0].Next.style.display = '';
	document.forms[0].Last.style.display = '';
	document.forms[0].Delete_Row.style.display = '';

}

function callValidate(Ctrl)
{
	fieldobj=Ctrl;
	fl=0;
	validFlag=0;
	trimCtrlvalue=trim(Ctrl.value);
	var valid=validate(Ctrl.id,trimCtrlvalue);
	window.status=key+"//"+saveFlag+"//"+validFieldFlag;
	//window.status=Ctrl.id+"-"+exeQryFlag+"-"+trimCtrlvalue+"-"+Ctrl.id+"-"+Ctrl.value;
	if(!valid)
	{
		validFlag=1;
	}
	/*if(fieldobj.id=='ugh_title' && validFlag==1)// && fldobj.id !=curobj.id)
	{
		validFieldFlag=1;
		fieldobj.focus();
	}*/
	if(fieldobj.id=='ugh_parentgrp' && validFlag==1)// && fldobj.id !=curobj.id)
	{
		validFieldFlag=1;
		fieldobj.focus();
	}
	if(fieldobj.id=='ugh_parentgrptitle' && validFlag==1)// && fldobj.id !=curobj.id)
	{
		validFieldFlag=1;
		fieldobj.focus();
	}
	if (validFlag==0)
	{
	if (((Ctrl.id).toUpperCase()) == "UGH_GRPCODE" && trimCtrlvalue!="" &&  exeQryFlag==0)
	{
		treeValueStr=document.getElementById("ugh_type").value+"~"+document.getElementById("ugh_grpcode").value;
		var valueStr=document.getElementById("ugh_type").value+"~"+trimCtrlvalue;
		executeQuery(valueStr,BeanArray[0],"ugh_grpcode","jsplib//loadData.jsp","n","GEN");	
		if(fl!=1 && (valStr=="" || valStr=="null" || valStr==null ))  //|| valStr.toUpperCase().indexOf("EXCEPTION")!=-1
		{
			//var valueStr=document.getElementById("ugh_type").value+"~"+trimCtrlvalue;
			//var valueStr=trimCtrlvalue;
			executeQuery(valueStr,BeanArray[0],"nill","jsplib//loadData.jsp","n","GEN");    //executeQuery(valstr,tbnm1,fldName,jspName)
			executeQuery(valueStr,BeanArray[1],"nill","jsplib//loadData.jsp","n","GEN");	//executeQuery(valstr,tbnm1,fldName,jspName)
			valueStr=document.getElementById("ugh_type").value+"~"+document.getElementById("ugh_parentgrp").value+"~"+document.getElementById("ugh_grpcode").value;
			if (document.getElementById("ugh_parentgrp").value=="null" || document.getElementById("ugh_parentgrp").value=="")
			{
				document.getElementById("ugh_parentgrp").value="";
				//copyFromValueAtAddRow(usergroup_tlr);
			}
			else
			{
				executeQuery(valueStr,BeanArray[0],"ugh_parentgrp","jsplib//loadData.jsp","n","GEN");	//executeQuery(valstr,tbnm1,fldName,jspName)
				//copyFromValueAtAddRow(usergroup_tlr);
			}
			//exeQryFlag=1;
		}
	}
	else if (((Ctrl.id).toUpperCase()) == "UGH_PARENTGRP" && trimCtrlvalue !="")
	{
 		if (document.getElementById("ugh_grpcode").value == trimCtrlvalue)
		{
			document.getElementById("ugh_parentgrptitle").value = "";
			showAlert("3007^","","",1);
			document.getElementById("ugh_parentgrp").focus();
//			Ctrl.select();
		}
		else
		{
			valueStr=document.getElementById("ugh_type").value+"~"+trimCtrlvalue+"~"+document.getElementById("ugh_grpcode").value;
			Flag=1;
			executeQuery(valueStr,BeanArray[0],"ugh_parentgrp","jsplib//loadData.jsp","n","GEN");	
			//executeQuery(valstr,tbnm1,fldName,jspName)
			if(validFlag!=1 && 	saveFlag!=1 && validFieldFlag==0 && key!="F9" ) 
			{
				if(gridObj.getRowsNum()==0 )
				{
					addOneRow(gridObj,"");
					copyFromValueAtAddRow(usergroup_tlr);
					//gridObj.selectRow(0,false);
					//gridObj.selectCell(0,2,false,false,true);
				}
				else
				{
					
				//var noofrow=gridObj.getRowsNum();
					//alert("33");
					//alert(gridObj.getRowIndex(noofrow));
				//var noofcol=gridObj.getColumnCount();
					//alert(parseInt(noofrow)-1)
				//var temp55=parseInt(noofrow)-1;
	//				alert(temp55);
				//gridObj.selectCell(parseInt(temp55),2,false,false,true);
					//gridObj.selectCell(gridObj.getRowIndex(noofrow),2,false,false,true);
					gridObj.selectRow(0,false);
					gridObj.selectCell(0,2,false,false,true);
				}
			}
			else
			document.getElementById("ugh_parentgrp").focus();
		}
	}
	else if(((Ctrl.id).toUpperCase()) == "UGH_PARENTGRP" && (document.getElementById("ugh_parentgrp").value == "" || document.getElementById("ugh_parentgrp").value == "null") && saveFlag!=1 && key!="F9" && validFieldFlag==0)
	{
		document.getElementById("ugh_parentgrptitle").value = "";
		addOneRow(gridObj,"");
		copyFromValueAtAddRow(usergroup_tlr);
	}
		/*var focusgridobj;
		focusgridobj=document.getElementById("usergroup_tlr")
		focusgridobj.focus();
		usergroup_tlr.selectRow(x-1,false,false);*/
		//usergroup_tlr.editCell();
		//usergroup_tlr.selectCell(x-1,0,false,false,true)
	}
}

function execute(res)
{
	//alert("fieldobj "+fieldobj.id);
	//window.status=res;
    var xmlnm=trim(res)+"#";
	var xmlnm = xmlnm.split("#");// substr(1,trim(xmlnm).length);
	getResultData=xmlnm[1];
	try
	{
		cellIndex=gridObj.getSelectedCellIndex();
	}
	catch(e){}
	if (res.toUpperCase().indexOf("EXCEPTION")!=-1)//'FETCHVALUES') != -1)
	{
		if (fieldobj.id != "ugh_grpcode" && Flag!=2)
		{
			valStr="";
			showAlert("3006^","","",1);
			//if(cellIndex!="")
			//{
				//alert(gridObj.getSelectedId()+"--- "+cellIndex);
				//var kk=gridObj.cells(gridObj.getSelectedId(),cellIndex);
				//kk.focus();
				//gridObj.selectCell(gridObj.getSelectedId(),cellIndex,false,false,edit);
				//alert(22);
				//kk.editCell();
			//}

			//else
			//{
			if(fieldobj.id == "ugh_parentgrp" && Flag==1)
			{	
				document.getElementById("ugh_parentgrptitle").value = "";
				fieldobj.focus();
			}
			else if(Flag==2)
			{
				delFlag=1;
				gdel_row_flg=0;
				gridObj.selectCell(gridObj.getRowIndex(rowIdd),1,false,false,true);
			}
			validFlag=1;
			window.status=validFlag;
			return false;
/*			else if(cellIndex!="" && Flag==2)
				gridObj.selectCell(gridObj.getSelectedId(),cellIndex,false,false,edit);*/

			//alert(333);
			//gridObj.cellIndex
			//}
			//document.getElementById("ugh_parentgrp").focus();
		}
		else
			valStr="";
		return ;
	}
	
	if (xmlnm[1].indexOf(bean[0])!= -1)	
	{
		SetVal(FormObj,xmlnm[1],null);
		exeQryFlag=1;
		fieldobj.disabled=true;
		document.getElementById("ugh_type").disabled=true;
		document.getElementById("ugh_parentgrp").focus();
		/*if(document.getElementById("ugh_title").value!="")
		{
		document.getElementById("ugh_title").disabled=true;
		document.getElementById("ugh_parentgrp").focus();
		}*/
	}
	else if (xmlnm[1].indexOf(bean[1])!= -1)	
	{
		SetVal(FormObj,xmlnm[1],usergroup_tlr);									// XmlFile	- created at server side for grid
	}
	else if (document.getElementById("ugh_grpcode").value !="" && xmlnm[1].indexOf(trim(document.getElementById("ugh_grpcode").value))!= -1 && Flag!=2)	
	{
		valStr=xmlnm[1];
		if(valStr!="" && valStr!="null")
		{
			valStr="";
			Ctrl=fieldobj;
			fl=1;
			document.getElementById("ugh_title").value="";
			document.getElementById("ugh_parentgrp").value="";
			window.status="valStr"+valStr+"exeQryFlag"+exeQryFlag;
			showAlert("4018^","","",1);
			fieldobj.focus();
		}
		else
		fl=0;
	}
	else if (document.getElementById("ugh_parentgrp").value !="" && xmlnm[1].indexOf(trim(document.getElementById("ugh_parentgrp").value))!= -1 && Flag!=2 )	//(cellIndex=="" || cellIndex==-1)
	{
		valStr=xmlnm[1].split("~");
		document.getElementById("ugh_parentgrptitle").value=valStr[1];
		if(document.getElementById("ugh_parentgrptitle").value!="")
		{
		document.getElementById("ugh_parentgrptitle").disabled=true;
		}
	}
	else if (cellIndex==2 && Flag==2)	
	{
		window.status=888;
		valStr=xmlnm[1].split("~");
		gridObj.cells(gridObj.getSelectedId(),3).setValue(valStr[1]);
	}
	else
	{	
	valStr=xmlnm[1];
	}
	
}

function callcurobj(curobj)
{
	tempobj=curobj;
	if((curobj.id)!=(fieldobj.id) && validFlag==1)
	{
		//window.status="fieldobj "+fieldobj.id+" curobj "+curobj.id;
		validFieldFlag=1;
		fieldobj.focus();
//		fieldobj.select();
	}
	else
		validFieldFlag=0;
  
}

//validation for Save Button
function save_fun()
{
 	var j;
	Flag=0;
	saveFlag=1;
	var validformflag=0;
	var noOfFld=0;
	while(BeanArray[''+"0"+'*'+noOfFld])
	{	
		noOfFld=noOfFld+1;
	}
	for(j=0;j<noOfFld-5;j++)
	{	
		validFlag=0;
		var index=""
		//index="0"+"*"+j+"";
		//alert("BeanArray[index]"+BeanArray[index]);
		var ob=document.getElementById(BeanArray[''+0+'*'+j]);
		ob.disable=false;
		callValidate(ob);
		if(validFlag!=0)
		{
			ob.focus();
			validformflag=1;
			break;
		}
	}
	if(validformflag==0)
	{	
		var sv_flg = total_grid_validate(usergroup_tlr,GridBean["0"+"*"+"0"+"*"+"0"]);
		if(sv_flg)
		{
			if(showAlert("1501^","","",2))
			{
				generate_grid_data(usergroup_tlr);
				//alert(" exeQryFlag save_fun "+exeQryFlag);
				enableAll(FormObj);	
				var valInitial=document.getElementById("ugh_grpcode").value;
				showAlert("1502^"," "+valInitial,"",1);
				location.replace("usergroup_hdr_gen_frm.jsp");
			}
		}
	}
}

function extra_cell_validation_insave(gridObj,rowno,colno,colnm,colval,saverowno)
{
//	alert(colno);
	if(colno==2)
	{
		Flag=2;
		var colNoStr="2~";
		var rowValueStr=colval+"~";
		var curRowNo=saverowno;
		window.status=curRowNo+" curRowNo";
		if(duplicateChecking(gridObj,colNoStr,rowValueStr,curRowNo))
			return false;
/*		else if(colval!="")
		{
			executeQuery(colval,BeanArray[1],"ugt_userinitials","jsplib//loadData.jsp","n","GEN");	
			window.status=getResultData+"--"+gridObj.getSelectedId();
			if(getResultData.toUpperCase().indexOf("EXCEPTION")!=-1)
			{
			showAlert("3006^","","",1);
			//gdel_row_flg=0;
			//gridObj.selectCell(gridObj.getRowIndex(rowId),1,false,false,true);
			gridObj.selectCell(gridObj.getRowIndex(gridObj.getSelectedId()),1,false,false,true);
			return false;
			}
			return true;
		}
*/		
		return true;
	}
	return true;
}

function myKeyListener(e,key)
{
	var rowId=usergroup_tlr.getSelectedId();
	var rowIndex=usergroup_tlr.getRowIndex(rowId);
	var noOfRow=usergroup_tlr.getRowsNum();
	var noOfCol=usergroup_tlr.getColumnCount();
	valStr ="";
	//if(document.getElementById('ugh_grpcode')== curobj.id)
	//Str = document.getElementById('ugh_grpcode').value;
	//alert(Str);
	//return Str;
//	alert(key);
//	alert(usergroup_tlr.getSelectedCellIndex()%4+" usergroup_tlr.getSelectedCellIndex() "+usergroup_tlr.getSelectedCellIndex());
	if('ugh_grpcode' == e)
		valStr = document.getElementById('ugh_type').value;
	else if('ugh_parentgrp'== e  )
	{
		//valStr = document.getElementById('ugh_type').value+"~"+;document.getElementById('ugh_grpcode').value;
		valStr = document.getElementById('ugh_type').value+"~"+ document.getElementById('ugh_grpcode').value;
	}
	//alert(usergroup_tlr.getSelectedCellIndex())
	if (key == "TAB")
	{
		if (usergroup_tlr.getSelectedCellIndex()== (noOfCol-3) && rowIndex==(noOfRow-1))
		{
			addOneRow(usergroup_tlr,"");
			copyFromValueAtAddRow(usergroup_tlr);
		}
		else if(usergroup_tlr.getSelectedCellIndex()== (noOfCol-3))
		{
			goToNextRow(usergroup_tlr);
			rowId=usergroup_tlr.getSelectedId();
			rowIndex=usergroup_tlr.getRowIndex(rowId);
			usergroup_tlr.selectCell(rowIndex,2,false,false,true);
		}
	}
	else if(usergroup_tlr.getSelectedCellIndex()==2 && key == "F9")
	{
		valStr = document.getElementById('ugh_type').value+"~"+ document.getElementById('ugh_grpcode').value;
	}
	return valStr;
}

function extra_cell_validation(gridObj,rowno,colno,colnm,colval)
{
//	alert(colno);
	if(colno==2)
	{
		Flag=2;
		var colNoStr="2~";
		var rowValueStr=colval+"~";
		var curRowNo=gridObj.getRowIndex(gridObj.getSelectedId());
		window.status=curRowNo+" curRowNo";
		if(duplicateChecking(gridObj,colNoStr,rowValueStr,curRowNo))
			return false;
		else if(colval!="")
		{
			executeQuery(colval,BeanArray[1],"ugt_userinitials","jsplib//loadData.jsp","n","GEN");	
			window.status=getResultData+"--"+gridObj.getSelectedId();
			if(getResultData.toUpperCase().indexOf("EXCEPTION")!=-1)
			{
			showAlert("3006^","","",1);
			//gdel_row_flg=0;
			//gridObj.selectCell(gridObj.getRowIndex(rowId),1,false,false,true);
			gridObj.selectCell(gridObj.getRowIndex(gridObj.getSelectedId()),1,false,false,true);
			return true;
			}
			return true;
		}
		return true;
	}
	return true;
}

function preValidation(gridObj,rowno,colno,colnm,colval)
{
	var rownumber=gridObj.getRowIndex(gridObj.getSelectedId());
	/*if(document.getElementById("ugh_parentgrp").value!="" &&  rownumber==0 && colno==2 && colval==""  && gdel_row_flg!=1 )
	{
		
	}*/
	window.status="++"+rownumber+"++"+gridObj.getRowsNum()
	if(colno==2 && colval==""  && (rownumber+1)==gridObj.getRowsNum() && gdel_row_flg!=1 ) // && rowno !=1   
	{
		//gridObj.deleteRow(gridObj.getSelectedId(),colno);
		//document.getElementById("Save").focus();
		//return true;
		//return true;
		//return true;
		if(showAlert("3502^","","",2))
		{
			gridObj.deleteSelectedItem();		
			(document.getElementById("Save")).focus();
			gdel_row_flg = 0;
		}
		else
		{
			gdel_row_flg = 1;
			return true;
		}
	}
	else 
	{
		gdel_row_flg=0;
		return true;
	}
}

function doOnRowSelected(gridObj)
{
	rowIdd=gridObj.getSelectedId();
}