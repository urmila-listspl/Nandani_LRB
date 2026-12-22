// JavaScript Document
var	FormObj = "";						// to set the form object to call set val
var	XmlFile = "";
var	dictFile = "";	
var	BeanArray = "";
var	GridBean = "";
var	LabelBean ="";
var	gridbox = "";
var getResultData; 
var fieldObj;
var Flag=-1;
function doOnLoad()
{
	FormObj = document.getElementById('officer_authorization_gen');						// to set the form object to call set val
	XmlFile = "../../config/GEN/officer_authorization_gen.xml";
	dictFile = "../../config/english_DICT.xml";	
	BeanArray = createFormBean("",XmlFile,"T");
	GridBean = createFormBean("",XmlFile,"G");
	LabelBean = createFormBean(dictFile,XmlFile,"L");
	
	gridbox = new dhtmlXGridObject('gridbox');
	gridbox.setImagePath("../../images/");
	gridbox.setHeader(GridBean["0*0"]);
	gridbox.setInitWidths("100,180,100,180,100,180,100,180,100,100,100,100,100,100,100,100,100,100,100,100,0,0");
	gridbox.setColAlign("left,left,left,left,left,left,left,left,left,right,right,right,left,right,left,left,left,left,left,left,left,left");
	gridbox.setColTypes("ro,ro,ro,ro,ro,ro,ro,ro,ro,ro,ro,ro,ro,ro,ro,ro,ro,ro,ro,ed,ed,ed");
	gridbox.setOnEditCellHandler(doOnCellEdit);
	gridbox.setOnEnterPressedHandler(doOnEnter);
	//gridbox1.setOnRowSelectHandler(doOnRowSelected);
	gridbox.init();
	fieldObj = document.getElementById('pcode');
	setFormTitle('Officer Authorization');
	document.forms[0].Save.style.display = 'none';
	executeQuery(document.getElementById('mcode').value,BeanArray[0],"mcode","jsplib/loadData.jsp","n","GEN");
	if(getResultData!="")
	   document.getElementById('mname').value=getResultData;
	fieldObj.focus();
}
function callCurrentObject(curObj)
{
     getcurfld(curObj);
     if(((curObj.id) != (fieldObj.id)) && (validFlag != 0))
     {
          validFieldFlag=1;
		  fieldObj.focus();
		  fieldObj.select();
     }
	 else
	 {
		  validFieldFlag=0;
	 }
}
function callValidate(Ctrl)
{
	fieldObj = Ctrl;
	validFlag = 0;
	var valid =validate(Ctrl.id,Ctrl.value);
	if(!valid)
	{
		validFlag=1;
		validFieldFlag=1;
		fieldObj.focus();
		return;
	}
	else
	{
		if(Ctrl.id.toLowerCase() == "mcode" && Ctrl.value!="" )
		{
			executeQuery(Ctrl.value,BeanArray[0],"mcode","jsplib/loadData.jsp","n","GEN");
				if(getResultData!="")
				   document.getElementById('mname').value=getResultData;
				else
				  return;
		}
		if(Ctrl.id.toLowerCase() == "pcode" && Ctrl.value!="" )
		{
			executeQuery(document.getElementById('mcode').value+"~"+Ctrl.value,BeanArray[0],"pcode","jsplib/loadData.jsp","n","GEN");
				if(getResultData!="")
				   document.getElementById('pname').value=getResultData;
				else
				  return;
		}
		if(Ctrl.id.toLowerCase() == "ocode" && Ctrl.value!="" )
		{
			executeQuery(Ctrl.value,BeanArray[0],"ocode","jsplib/loadData.jsp","n","GEN");
				if(getResultData!="")
				   document.getElementById('oname').value=getResultData;
				else
				  return;
		}
		if(Ctrl.id.toLowerCase() == "ucode" && Ctrl.value!="" )
		{
			executeQuery(Ctrl.value,BeanArray[0],"ucode","jsplib/loadData.jsp","n","GEN");
				if(getResultData!="")
				   document.getElementById('uname').value=getResultData;
				else
				  return;
		}
		if(Ctrl.id.toLowerCase() == "rtime" && Ctrl.value!="" )
		{
			
		}
	}
}
function load_date()
{
	if(!isNaN(parseInt(document.getElementById('rtime').value)))
		show(document.getElementById('rtime').value*1000);
	else
	{
	   var valstr=document.getElementById('mcode').value+"~"+document.getElementById('pcode').value+"~"+document.getElementById('ocode').value+"~"+document.getElementById('ucode').value;
	   executeQuery(valstr,BeanArray[1],"nill","jsplib/loadData.jsp","n","GEN");
	   if(getResultData=="")
	     showAlert("3006^","","",1);
	}
}
function show(t)
{
	//alert(1);
	var valstr=document.getElementById('mcode').value+"~"+document.getElementById('pcode').value+"~"+document.getElementById('ocode').value+"~"+document.getElementById('ucode').value;
	executeQuery(valstr,BeanArray[1],"nill","jsplib/loadData.jsp","n","GEN");
	mytimeout=window.setTimeout("show("+t+")",t);
}
function execute(res)
{
	//alert(' res - '+res);
	//exe_str=res;
	var xmlnm=trim(res)+"#";
	getResult = trim(res);
	var xmlnm = xmlnm.split("#");// 
	getResultData = xmlnm[1];
	if((xmlnm[1].toUpperCase()).indexOf("EXCEPTION")!=-1 || (Flag==0 && res.toUpperCase().indexOf("EXCEPTION")!=-1))
		{
			if(Flag==1 || Flag==2 )
			  {  
				 getResultData="";
				 return;
			  }
			//if(Flag!=9 && Flag!=11 && Flag!=12)
			{
				valStr ="";
				getResultData="";
				validFlag=1;
				validFieldFlag=1;
			    showAlert("3006^","","",1);
			    return false;
			}
		}
	if(xmlnm[1].indexOf(bean[1])!= -1)	
	{
		SetVal(FormObj,xmlnm[1],gridbox);
	}
}
function myKeyListener(e,key)
{
	if(e=='pcode' && key=="F9")
	{
		return(document.getElementById("mcode").value);
	}
	if(e=='ocode' && key=="F9")
	{
		//return(document.getElementById("code").value);
	}
	return "";
}
function doOnEnter(id)
{	
	var module=gridbox.cells(id,getColumnNo(gridbox,"mcode")).getValue();
	var progcode=gridbox.cells(id,getColumnNo(gridbox,"pcode")).getValue();
	
	var sysyr=gridbox.cells(id,getColumnNo(gridbox,"t_year")).getValue();
	var sysno=gridbox.cells(id,getColumnNo(gridbox,"t_no")).getValue();
	if(module=="MIM")
	{
		//var version=gridbox.cells(id,getColumnNo(gridbox,"version")).getValue();
		var backlog=gridbox.cells(id,getColumnNo(gridbox,"ost_backlog")).getValue();
	}
	else if(module=="AFI")
	{
		var vtype=gridbox.cells(id,getColumnNo(gridbox,"vtype")).getValue();
		var user_date=gridbox.cells(id,getColumnNo(gridbox,"user_date")).getValue();
		var user_frqno=gridbox.cells(id,getColumnNo(gridbox,"user_frqno")).getValue();
		var user_manno=gridbox.cells(id,getColumnNo(gridbox,"user_manno")).getValue();
		var orgid=gridbox.cells(id,getColumnNo(gridbox,"ocode")).getValue();
	}
	var valstr=module+"~"+progcode+"~";
	executeQuery(valstr,BeanArray[0],"mname","jsplib/loadData.jsp","n","GEN");
	if(getResultData!="")
	{
		//var progmArray = new Object();
		var  fileName = baseurl.substring(0,baseurl.indexOf("ERP")+3);
		fileName = fileName+"/"+module+"/jspservlet/"+getResultData;
		if(module=="MIM")
		{
			/*progmArray.sysyr=sysyr;
			progmArray.sysno=sysno;*/
			fileName=fileName+"?p_back="+backlog+"&sysyr="+sysyr+"&sysno="+sysno;
		}
		else if(module=="AFI")
		{
			/*if(user_manno=="" || user_manno==null)
				var entno=sysyr+"-"+user_frqno+"-"+user_date+"-"+sysno;
			else
				var entno=user_manno;
				
			var parameterValue="PRM_ORGID~"+orgid+"#PRM_VCHTYPE~"+vtype+"#PRM_ENTRYNO~"+entno;
			progmArray.parameterValue=parameterValue;*/
			fileName=fileName+"?sysyr="+sysyr+"&sysno="+sysno+"&orgid="+orgid+"&vtype="+vtype+"&user_frqno="+user_frqno+"&user_date="+user_date+"&user_manno="+user_manno;
		}
		//var retval = window.showModalDialog(fileName,progmArray,"dialogHeight:60; dialogWidth: 65; dialogTop: 0; dialogLeft: 0; edge: Sunken; center: Yes; resizable: Yes; status: No; scroll:Yes;");
		window.open(fileName,"mywindow","dependent=yes,resizable=yes,scrollbars=yes,height=700,width=1000,top=0,left=0");
	}
	
}