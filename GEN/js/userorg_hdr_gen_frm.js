// JavaScript Document
var i;
var str="";
var userorg_tl2 = null;

var FormXml = "";
var fldobj="";

var BeanArray = "";						// complete table, fields, properties
var GridBean = "";						// grid ids & grid lables					
var LabelBean = "";						// form lable of the lablesfields

var FormObj = "";
var XmlFile = "" ;
var dictFile= "";
var Flag = 0;

var validflag=0;
var valid=false;
var trimval="";

	function doOnLoad()
	{
		 i=0;
		 str="";
		 userorg_tl2 = null;
		
		FormXml = "";
		fldobj="";
		
		BeanArray = "";						// complete table, fields, properties
		GridBean = "";						// grid ids & grid lables					
		LabelBean = "";						// form lable of the lablesfields
		
		FormObj = "";
		XmlFile = "" ;
		dictFile= "";
		Flag = 0;
		validflag=0;
		valid=false;
		trimval="";
		
		FormObj = document.getElementById('userorg_hdr_gen_frm');						// to set the form object to call set val
		XmlFile = "../../config/GEN/userorg_hdr_gen_frm.xml";
		dictFile = "../../config/english_DICT.xml";	
		BeanArray = createFormBean("",XmlFile,"T");
		GridBean = createFormBean("",XmlFile,"G");
		LabelBean = createFormBean(dictFile,XmlFile,"L");
			
        baseurl=document.URL;
    	var p = baseurl.lastIndexOf("/");
	    baseurl = baseurl.substr(0,p+1);  
    	frm=document.forms;
		fname=frm[0].id;
		//alert("in doonload");
		
		userorg_tl2 = new dhtmlXGridObject('userorg_tl2');
		userorg_tl2.setImagePath("../../images/");
		userorg_tl2.setHeader(GridBean["0*0"]);
		//mygrid.attachHeader("#rspan,#rspan,Qty,Remark,Qty, Remark");
				
		userorg_tl2.setInitWidths("0,0,0,100,200,100,0,0")
		userorg_tl2.setColAlign("left,left,left,left,left,left,left,left")
		userorg_tl2.setColTypes("ro,ro,ro,ro,ro,ch,ro,ro");
		//mygrid.setColSorting("str,str,int,str,int,str")
		userorg_tl2.setColumnColor("white,white,white,white,white,white,#B1C3BE,#B1C3BE")
		//userorg_tl2.setSkin("gray");
		userorg_tl2.setOnEditCellHandler(doOnCellEdit);
		userorg_tl2.init();
		//mygrid.loadXML("../grid_ex.xml");
		setFormTitle("User Organisation Entry");
		fldobj=document.getElementById("uoh_type");
		fldobj.focus();
		/*for(i=0;i<50;i++)
		{
			userorg_tl2.addRow(++i,str,i-1);
		}*/
        	document.forms[0].Delete_Row.style.display = '';
		document.forms[0].First.style.display = '';
		document.forms[0].Previous.style.display = '';
		document.forms[0].Next.style.display = '';
		document.forms[0].Last.style.display = '';

		
	}
	function callValidate(Ctrl)
	{
		//var nnameobj=document.getElementById("ntp_description");
		//var snameobj=document.getElementById("stp_description");
		fldobj=Ctrl;
		validflag=0;
		trimval=trim(Ctrl.value);
		valid=validate(Ctrl.id,trimval);
	//alert("valid "+ valid+ " fldobj "+ fldobj.id+" validflag "+ validflag+ "Ctrl.id -"+  Ctrl.id + "Ctrl.value "+Ctrl.value);
		if(!valid)
		{
			validflag=1;
		}
		if (Ctrl.id == "uotc_company")
		{
			//grdFlg=1;
			//valstr=Ctrl.value;
			if (trimval!="")  
			{
				executeQuery(trimval,BeanArray[1],"nill","jsplib//loadData.jsp","n","GEN");	//executeQuery(valstr,tbnm1,fldName,jspName)
				valstr=" ~ ~"+document.getElementById("uoh_type").value+"~"+document.getElementById("uoh_orgcode").value+"~";
				valstr=valstr+document.getElementById("uotc_company").value;
				executeQuery(valstr,BeanArray[2],"nill","jsplib//loadData.jsp","n","GEN");
//				executeQuery(valStr,BeanArray[0],"nill","jsplib//loadData.jsp","n","GEN");	//executeQuery(valstr,tbnm1,fldName,jspName)
			}
			//exeQryFlag=2;
		}
		else if (Ctrl.id == "uoh_orgcode" && valid)
		{
			//grdFlg=1;
			valstr=document.getElementById("uoh_type").value+"~"+trimval;
			if (trimval!="")  
			{
				//if(snameobj.value=="")
				//executeQuery(Ctrl.value,BeanArray[0],Ctrl.id,"jsplib//loadData.jsp","n","GEN");	//executeQuery(valstr,tbnm1,fldName,jspName)
				executeQuery(valstr,BeanArray[0],"nill","jsplib//loadData.jsp","n","GEN");	//executeQuery(valstr,tbnm1,fldName,jspName)
				//executeQuery(valstr,BeanArray[1],"nill","jsplib//loadData.jsp","n","GEN");	
				valstr=document.getElementById("uoh_type").value+"~"+trimval+"~ ~ ~ ~";
				executeQuery(valstr,BeanArray[2],"nill","jsplib//loadData.jsp","n","GEN");	
			}
			//exeQryFlag=2;
		}
		
		
	}
	function allPlant(Ctrl)
	{
		if(Ctrl.id=="uotc_allplants")
		{
			for(i=0;i<userorg_tl2.getRowsNum();i++)
				{
					if (Ctrl.value=="N")
						userorg_tl2.cells(userorg_tl2.getRowId(i),5).setChecked(false);
					else if (Ctrl.value=="Y")
						userorg_tl2.cells(userorg_tl2.getRowId(i),5).setChecked(true);
				}
		}
	}
		
	function execute (res)
	{
		alert("res:"+res);
		var xmlnm=trim(res)+"#";
		var xmlnm = xmlnm.split("#");// substr(1,trim(xmlnm).length);
		if (res.toUpperCase().indexOf("FETCHVALUES") != -1 )
		{
			//valStr="";
			showAlert("3006^","","",1);
			fldobj.focus();
			return (false);
		}
		else if (xmlnm[1].indexOf(BeanArray[0])!= -1)	
		{
			SetVal(FormObj,xmlnm[1],null);									// XmlFile	- created at server side for grid
		}
		else if (xmlnm[1].indexOf(BeanArray[1])!= -1)	
		{
			SetVal(FormObj,xmlnm[1],null);									// XmlFile	- created at server side for grid
			//SetVal(FormObj,xmlnm[1],userorg_tl2);				
		}
		else if (xmlnm[1].indexOf(BeanArray[2])!= -1)	
		{
			SetVal(FormObj,xmlnm[1],userorg_tl2);									// XmlFile	- created at server side for grid
		}
		/*else if (xmlnm[1].indexOf(document.getElementById("uotc_company").value)!=-1 && document.getElementById("uotc_company").value!="")
	   	 {
			  for(i=0;i<(xmlnm.length-2);i++)
			  {
				  var comVal=trim(xmlnm[i+1]).split("~");
				 document.getElementById("com_name").value = comVal[1];
				 userorg_tl2.addRow(++i,"",--i);
				 //alert(comVal[2]+"--"+comVal[3]+"---"+comVal[4]);
				 userorg_tl2.cells2(userorg_tl2.getRowId(i),3).setValue(comVal[2]);
				// alert("11111");
				 userorg_tl2.cells2(userorg_tl2.getRowId(i),4).setValue(comVal[3]);
				 userorg_tl2.cells2(userorg_tl2.getRowId(i),5).setValue(comVal[4]);
			 }
		 }*/
		/*else if (xmlnm[1].indexOf(document.getElementById("ctp_statecode").value)!=-1)
	   	 {
			 var scodeVal=trim(res).split("~");
			 document.getElementById("stp_description").value = scodeVal[1];
		 }*/
		/* else if(grdFlg == 1)
		{
			//alert(gridObj);
			var rowId=gridObj.getRowId(0);
			gridObj.cells(rowId,3).setValue(xmlnm[1]);
			//alert(" valStr ------------- " + valStr);
		}*/
		
	}
	function getcurobj(curobj)
	{
	window.status="curobj.id: "+curobj.id+" fldobj.id: "+fldobj.id+" validflag: "+validflag;
//	getcurfld(curobj);
		//var passObj=document.getElementById("usm_password");
		//var repassObj=document.getElementById("reenterpass");
		if((curobj.id)!=(fldobj.id) && validflag==1 )
		{
			fldobj.focus();
		}
	}
function nextRow_fun()
{
	goToNextRow(city_prm);
}
function previousRow_fun()
{
	goToPreviousRow(city_prm);
}

function lastRow_fun()
{
	goToLastRow(city_prm);
}
function firstRow_fun()
{
	goToFirstRow(city_prm);
}
function insertBefore_fun()
{
	insertBeforeRow(city_prm);
}
function deleteRow_fun()
{
	deleteRow(city_prm);
}
function  resetForm_fun()
{
	var objArray= new Array();
	objArray[0]=FormObj;
	objArray[1]=userorg_tl2;
	resetForm(objArray);
}
function extra_cell_validation(gridobj,rowno,colno,colnm,colval)
{
	return true;
}
function myKeyListener(e,key)
{
	valStr="";
	return valStr;   	
}
function myDoOnCellEdit(stage,rowId,cellInd)
{
	return;
}
