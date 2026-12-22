// JavaScript Document
var FormXml = "";
var BeanArray = "";						// complete table, fields, properties
var GridBean = "";						// grid ids & grid lables					
var LabelBean = ""						// form lable of the lablesfields
var FormObj = "";
var XmlFile = "" ;
var Flag = 0;
var curobj="";
var exeQryFlag=0;
var fieldobj="";
var validFlag = 0;
var valStr;
var e;
var baseFlg=0;
var xmlFileArray =new Array();
var tempobj="";
var ff=0;
var cntlenunit=0;
function toCallInitialSetting()
{  	
	FormXml = "";
	BeanArray = "";						// complete table, fields, properties
	GridBean = "";						// grid ids & grid lables					
	LabelBean = ""						// form lable of the lablesfields
	FormObj = "";
	XmlFile = "" ;
	baseFlg=0;
	Flag = 0;
	exeQryFlag=0;
	curobj="";
	tempobj="";
	fieldobj="";
	validFlag = 0;
	valStr="";
	FormObj = document.getElementById('uom_prm_gen_frm');						// to set the form object to call set val
	XmlFile = "../../config/GEN/uom_prm_gen_frm.xml";
	dictFile = "../../config/english_DICT.xml";	
	BeanArray = createFormBean("",XmlFile,"T");
	LabelBean = createFormBean(dictFile,XmlFile,"L");
	create_hidden_fields(XmlFile);
	document.getElementById('uom_unitofdescr').disabled=true;
	curobj=document.getElementById('uom_shrtunit');
	fieldobj = document.getElementById('uom_shrtunit');
	fieldobj.focus();
	doOnLoad();
	document.getElementById('entrystatus').value = 'A';
	copyFromValueHeader(BeanArray[0]);
}

function doOnLoad()
{	
	setFormTitle('Unit Of Measurement');
	gridButtonVisible(false);
	//toCallInitialSetting();
}

function myKeyListener(e,key)
{
	if('uom_shrtunit' == e)
		valStr = document.getElementById('uom_shrtunit').value;
	return valStr;
}
function callCurrentObject(curobj)
{
	tempobj=curobj;
	window.status="--"+fieldobj.id+"**"+curobj.id+"//"+ validFlag;
	if((curobj.id)!=(fieldobj.id) && validFlag !=0)
	{
		validFieldFlag=1;
		fieldobj.focus();
	}
	else
	validFieldFlag=0;
	/*if(curObj.id == 'uom_shrtunit')
	{
		executeQuery("",BeanArray[0],"uom_shrtunit","jsplib//loadData.jsp","n","GEN");	//executeQuery(valstr,tbnm1,fldName,jspName)
		getResult = getResult.substring(getResult.indexOf("#")+1,getResult.length);
		getResult = getResult.split("#");
	}*/
	if(curobj.id == 'uom_isbase' && document.getElementById("uom_unitof").value!="")
	{
		valueStr=document.getElementById('uom_unitof').value;
		Flag=2;
		baseFlg=1;
		executeQuery(valueStr,BeanArray[0],"uom_isbase","jsplib//loadData.jsp","n","GEN");
	}
	if(curobj.id == 'uom_convfact' )
	{
		if(document.getElementById("uom_isbase").value == 'Y')
		{
			document.getElementById('uom_convfact').value = 1;
			document.getElementById('uom_convfact').disabled = true;
		}
		else 
		{
			document.getElementById('uom_convfact').disabled = false;
		}
	}
}

function callValidate(Ctrl)
{
	fieldobj=Ctrl;
	validFlag=0;
	trimCtrlvalue=trim(Ctrl.value);
	var valid=validate(Ctrl.id,trimCtrlvalue);
	if(Ctrl.id=="uom_convfact" && trimCtrlvalue!="" && !valid)
	{
		document.getElementById('uom_convfact').focus();
		validFieldFlag=1;
		validFlag=1;
	}
	if(!valid)
	{
		validFlag = 1;
		validFieldFlag=1;	
		Ctrl.focus();
		window.status=validFlag+"--"+fieldobj.id;
	}
	if(fieldobj.id=='uom_unitof' && validFlag==1)// && fldobj.id !=curobj.id)
	{
		validFieldFlag=1;
		fieldobj.focus();
		
		//validFlag=0;
	}
	if(fieldobj.id=='uom_convfact' && validFlag==1)// && fldobj.id !=curobj.id)
	{	
		
		validFieldFlag=1;
		fieldobj.focus();
		//validFlag=0;
	}
	if(validFlag==0)
	{
	if((Ctrl.id).toLowerCase() == "uom_shrtunit" &&  trimCtrlvalue!=""  &&  exeQryFlag==0)
	{
		//if(exeQryFlag == 0)
		valueStr=trimCtrlvalue;
		executeQuery(valueStr,BeanArray[0],"nill","jsplib//loadData.jsp","n","GEN");
		valueStr=document.getElementById('uom_unitof').value;
		Flag=1;
		executeQuery(valueStr,BeanArray[0],"uom_unitof","jsplib//loadData.jsp","n","GEN");
		valueStr=document.getElementById('uom_unitof').value;
		Flag=3;
		baseFlg=0;
		executeQuery(valueStr,BeanArray[0],"uom_itsbase","jsplib//loadData.jsp","n","GEN");
	}
	/*else if((Ctrl.id).toLowerCase() == "uom_unitof" &&  trimCtrlvalue!="")
	{
		
	}*/
	
	else if((Ctrl.id).toLowerCase() == "uom_unitof" &&  trimCtrlvalue!="" )
	{
		//------------20-9-2010
		if(document.getElementById("uom_unitof").value == 'AREA')
		{
			document.getElementById('uom_corrlenunit').disabled = false;
			BeanArray[''+0+'*'+8+'*'+10]='y';
			document.getElementById(lbl_bean[8]).innerHTML=lbl_bean[8+"*"+8]+"*"+"[F9]";
		}
		else
		{
			document.getElementById('uom_corrlenunit').disabled = true;
			BeanArray[''+0+'*'+8+'*'+10]='n';
			document.getElementById(lbl_bean[8]).innerHTML=lbl_bean[8+"*"+8]+"[F9]";
		}
		//----------------------
		//if(exeQryFlag == 0)
		valueStr=trimCtrlvalue;
		Flag=1;
		executeQuery(valueStr,BeanArray[0],"uom_unitof","jsplib//loadData.jsp","n","GEN");
		Flag=3;
		baseFlg=0;
		executeQuery(valueStr,BeanArray[0],"uom_itsbase","jsplib//loadData.jsp","n","GEN");
			
	}
	/*else if((Ctrl.id).toLowerCase() == "uom_unitof" &&  trimCtrlvalue=="" )
	{
		document.getElementById("uom_unitof").focus();
		//if(exeQryFlag == 0)
	}*/
	else if((Ctrl.id).toLowerCase() == "uom_isbase" &&  trimCtrlvalue!="")
	{
		if(document.getElementById("uom_isbase").value == 'Y' && ff!=1)
		{
			document.getElementById('uom_convfact').value = 1;
			document.getElementById('uom_convfact').disabled = true;
		}
		else
		{
			document.getElementById('uom_convfact').disabled = false;
			document.getElementById('uom_convfact').focus();
		}
	}
	else if((Ctrl.id).toLowerCase() == "uom_convfact" &&  trimCtrlvalue!="")
	{
		if(trimCtrlvalue<=0)
		{
			showAlert("506^","","",1);
			document.getElementById('uom_convfact').focus();
		}
	}
	
	else if(Ctrl.id == "uom_corrlenunit" &&  trimCtrlvalue!="" )
	{		
		valueStr=trimCtrlvalue;
		cntlenunit=1;
		executeQuery(valueStr,"uom_prm_gen","uom_corrlenunit","jsplib//loadData.jsp","n","GEN");
		cntlenunit=2;
	}
	
	}
}

function execute (res)
{
	//alert(res);
	var xmlnm=trim(res)+"#";
	var xmlnm = xmlnm.split("#");// 
	//xmlnm[1]=xmlnm[1].substring(1,xmlnm.indexOf("\n"));
	valStr=xmlnm[1];
	if(valStr.indexOf("\n")!=-1)
	valStr=valStr.substring(0,valStr.indexOf("\n")-1);
	//valStr=xmlnm[1].split(",");
	//--------20-9-2010
	if(document.getElementById("uom_corrlenunit").value!="" && cntlenunit==1)
	{
			cntlenunit=2;
			//valStr=xmlnm[1].split("~");
			//alert(valStr);
			if((xmlnm[1].split("~"))<=0)
			{
				validFieldFlag=1;
				validFlag=1;
				showAlert("3006^","","",1);
				document.getElementById("uom_corrlenunit").focus();
				return false;
			}
	}	
	
	if (res.toUpperCase().indexOf("EXCEPTION")!=-1)//'FETCHVALUES') != -1)
	{	
	
		if (fieldobj.id != "uom_shrtunit" && fieldobj.id != "uom_isbase" && fieldobj.id != "uom_convfact" &&  Flag!=3 && baseFlg==0)
		{
			valStr="";
			validFieldFlag=1;
			validFlag=1;
			showAlert("3006^","","",1);
			return;
			if (fieldobj.id == "uom_unitof" && fieldobj.value=="")
			{
			document.getElementById("uom_unitof").focus();
			document.getElementById("uom_unitof").value="";	
			}
			fieldobj.focus();
		}
		if (fieldobj.id == "uom_unitof" && fieldobj.value=="")
		{
		//document.getElementById("uom_unitof").value="";			
		document.getElementById("uom_unitof").focus();
		valStr="";
		}
		if (fieldobj.id == "uom_corrlenunit" && fieldobj.value=="")
		{
		//document.getElementById("uom_unitof").value="";			
		document.getElementById("uom_corrlenunit").focus();
		valStr="";
		}
		if (fieldobj.id == "uom_shrtunit")
		valStr="";
		return;
	}
	if (xmlnm[1].indexOf(bean[0])!= -1)	
	{
		exeQryFlag=1;
		SetVal(FormObj,xmlnm[1],null);
		if((document.getElementById("uom_systemuom").value).toUpperCase()=="YES")
		{
			document.getElementById("uom_shrtunit").disabled = true;
			document.getElementById("uom_longunit").disabled = true;
			document.getElementById("uom_descr").disabled = true;
			document.getElementById("uom_unitof").disabled = true;
			document.getElementById("uom_unitofdescr").disabled = true;
			document.getElementById("uom_isbase").disabled = true;
			document.getElementById("uom_convfact").disabled = true;
			document.getElementById("uom_systemuom").disabled = true;
		}
		fieldobj.disabled=true;
		if((document.getElementById("uom_systemuom").value).toUpperCase()!="YES")
		{
			document.getElementById("uom_longunit").focus();
		}
		xmlFileArray[0]=xmlnm[1];
	}
	else if (document.getElementById("uom_unitof").value !="" && xmlnm[1].indexOf(trim(document.getElementById("uom_unitof").value))!= -1 && Flag==1)	
	{
		valStr=xmlnm[1].split("~");
		document.getElementById("uom_unitofdescr").value=valStr[1];
		//document.getElementById("uom_unitofdescr").disabled = false;
		//document.getElementById("uom_isbase").focus();
		//valStr="";
	}	
	else if(Flag==2)
	{
		var temp=trim(document.getElementById('uom_shrtunit').value);
		valStr=trim(valStr);
		if(valStr!="" && valStr!="null" && valStr!=temp)
		{
			document.getElementById("uom_isbase").value = 'N';
			document.getElementById("uom_isbase").disabled = true;
			document.getElementById("uom_convfact").disabled = false;
			document.getElementById("uom_convfact").focus();
			ff=1;
		}
		else
		{
			document.getElementById("uom_isbase").focus();
		}
		Flag=1;
	}
	else if(Flag==3)
	{
		valStr=xmlnm[1].split("~");
		document.getElementById("uom_itsbase").value =valStr[0];
	}
	
}


/*function validateFromList(fldCtrl,valStr,validateList)
{
	executeQuery(valStr,BeanArray[0],fldCtrl[0].id,"jsplib//loadData.jsp","n","GEN");	//executeQuery(valstr,tbnm1,fldName,jspName)
	if(getResultData.indexOf("Exception")!=-1 && validateList =="y")
	{
		show_lov();
		fldCtrl[0].focus();
	}
  	else
	{
		getResultData=getResultData.split("~");
		for(var i=0;i<fldCtrl.length;i++)
		{
		  fldCtrl[i].value=getResultData[i];
		}
	}
}*/

function save_fun()
{
 	var j;
	var validformflag=0;
	var noOfFld=0;
	while(BeanArray[''+"0"+'*'+noOfFld])
	{	
		noOfFld=noOfFld+1;
	}
	for(j=0;j<noOfFld-5;j++)
	{	
		validFlag=0;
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
		if(showAlert("1501^","","",2))
		{
			//alert(" exeQryFlag save_fun "+exeQryFlag);
			enableAll(FormObj);	
			var valInitial=document.getElementById("uom_shrtunit").value;
			showAlert("1502^ "," "+valInitial,"",1);
			deleteXml(xmlFileArray);
			location.replace('uom_prm_gen_frm.jsp');
		}
	}
}

