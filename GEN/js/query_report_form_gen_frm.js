// JavaScript Document
var grdflg=0;
var BeanArray = "";						// complete table, fields, properties
var GridBean = "";						// grid ids & grid lables
var LabelBean = "";						// form lable of the lablesfields
var FormObj = "";
var XmlFile = "" ;
var	XmlFile1 = "";
var	dictFile1 = "";	
var	BeanArray1 ="";
var	GridBean1;
var gridbox="";
var gridbox1="";
var Flag = -1;
var fieldObj;
var validFlag = 0;
var getResultData;
var getResult;
var col_sum="";
var col_avg="";
var col_count1="";
var col_min="";
var col_max="";
var val="";
var BeanArray2;
var LabelArray2;
var GridBean2;
var valStr="";
var fldStr="";
var disfldStr="";
var val_cropenBal=0;
var val_dropenBal=0;
var fldCnt = 0;
var val_parameterValue="";
var val_qrdf_linkedqry="";
var linkQryDataArray="";
var todate="";
var flagenter=0;
var flag_copy=0;
var allfldstr="";
var strRowId="";
function onTabInt()
{
	
}
function doOnLoad()
{
    document.getElementById("Run_Report_Pdf").style.display='none';
	document.getElementById("Run_Report_Excel").style.display='';
	flagenter=0;
	strRowId="";
	val_parameterValue="";
	linkQryDataArray = window.dialogArguments;
//	alert("linkQryDataArray:"+linkQryDataArray);
	if (linkQryDataArray)
	{
		
		val_qrdf_linkedqry=linkQryDataArray.qrdf_linkedqry;
		document.getElementById("qrdf_prgid").value=val_qrdf_linkedqry;
		val_parameterValue=linkQryDataArray.parameterValue;
	}

	val="";
	FormObj = document.getElementById('query_report_form_gen_frm');		// to set the form object to call set val
	XmlFile = "../../config/GEN/query_report_form_gen_frm.xml";
	dictFile = "../../config/english_DICT.xml";	
	BeanArray = createFormBean("",XmlFile,"T");
	GridBean = createFormBean("",XmlFile,"G");
	LabelBean = createFormBean(dictFile,XmlFile,"L");
//	    alert("BeanArray[0] "+BeanArray[0]);
 	fieldObj = document.getElementById('qrdf_prgid');
	//create_hidden_fields(XmlFile);
	setFormTitle('Query/Report Form');
	document.forms[0].Save.style.display='none';
	fetchFromMenu();

	if(document.getElementById("qrdf_param").value=='Q')
	 { 
//	   document.getElementById("frm_name").value="Query Form";
//	   document.getElementById("lbl_qrdf_prgid").innerHTML="Query ID";
	   document.getElementById("fetch_query").value="Fetch Query";
	 }
	else
	 {
//	   document.getElementById("frm_name").value="Report Form"; 
//	   document.getElementById("lbl_qrdf_prgid").innerHTML="Report ID";
	   document.getElementById("fetch_query").value="Show Report";
	 }
	//queryCode="bin_card_qry";
	executeQuery(document.getElementById('ENTRYDATE').value,'query_report_form_afi_dummy','todate',"jsplib/loadData.jsp","n","GEN");
	todate=getResultData;
	var ValueStr="";
	try
	{
		fieldObj.focus();
	}catch(e){}
}
function fetchFromMenu()
{
	var paraStr= location.search.substring(1);
	if(paraStr!="")
	{
		var paraList=paraStr.split("&");
		for(var pcnt=0;pcnt<paraList.length;pcnt++)
		{
			var queryStr=paraList[pcnt].split("=");
			var itemName=trim(queryStr[0]);
			var itemValue=queryStr[1];
			if(itemName=="qrdf_prgid")
			{
				document.getElementById(itemName).value=itemValue;
			}
			if(itemName=="qrdf_desc")
			{
				document.getElementById(itemName).value=itemValue;
				itemName=document.forms[0].frm_name;
				itemName.value=itemValue;
			}
			else if(itemName=="qrdf_param")
			{
				document.getElementById(itemName).value=itemValue;
			}
		}
		var itemName=document.getElementById("qrdf_prgid");
		callValidate(itemName);
		document.getElementById("qrdf_prgid").style.display='none';
		document.getElementById("qrdf_desc").style.display='none';
	}	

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
	
	//alert(Ctrl);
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
	//	alert(Ctrl.id);
		if(Ctrl.id.toLowerCase() == "qrdf_prgid" && Ctrl.value!="")
		{
		//	alert("1");
			if(document.getElementById("qrdf_param").value=='Q')
			{
				executeQuery("2~"+Ctrl.value+"~"+document.getElementById("module_name").value,BeanArray[0],"qrdf_prgid","jsplib/loadData.jsp","n","GEN");
			}
			else
			{
				executeQuery("1~"+Ctrl.value+"~"+document.getElementById("module_name").value,BeanArray[0],"qrdf_prgid","jsplib/loadData.jsp","n","GEN");
			}
			
			//alert(getResultData);
			if(getResultData!="")
			{
				//alert(getResultData);
				var tmp = getResultData.split("~");
				document.getElementById("qrdf_desc").value=tmp[0];
				document.getElementById("qrdf_dbprocwithprm").value=tmp[1];
				//alert(document.getElementById("qrdf_dbprocwithprm").value);
				document.getElementById('qrdf_prgid').disabled=true;
		
				if(document.getElementById("qrdf_param").value=='Q')
				{
					XmlFile1 = "../../QUERY/"+document.getElementById("module_name").value+"/"+trim(document.getElementById("qrdf_prgid").value)+".xml";
				}
				else if(document.getElementById("qrdf_param").value=='R')
				{
					XmlFile1 = "../../REPORT/"+document.getElementById("module_name").value+"/"+trim(document.getElementById("qrdf_prgid").value)+".xml";	
				}
				dictFile1 = "../../config/english_DICT.xml";
			//	alert(XmlFile1);
				BeanArray2 = createFormBean("",XmlFile1,"T");
				LabelArray2 = createFormBean("",XmlFile1,"L");
				GridBean2 = createFormBean("",XmlFile1,"G");
				//alert(trim(getResultData)!='0');
				fldCnt=0;
				var val_parameterValue1=val_parameterValue.split("~");
				if (BeanArray2[0]=="parameter_mst" && BeanArray2["0"+"*"+fldCnt])
				{
					var newObj = document.all("parameter_mst1").insertRow();
					var cellObj = newObj.insertCell();
					//cellObj.innerHTML = "<label id='hdr_prmId'><b>Parameter Id</b></label>"
					//cellObj = newObj.insertCell();
					cellObj.innerHTML = "<label id='hdr_prmNm'><b>Prompt</b></label>"
					cellObj = newObj.insertCell();
					//cellObj.innerHTML = "<label id='hdr_prmType'><b>Data Type</b></label>"
					//cellObj = newObj.insertCell();
					cellObj.innerHTML = "<label id='hdr_prmValue'><b>Value</b></label>"
					//cellObj = newObj.insertCell();
					//cellObj.innerHTML = "<label id='hdr_prmType'><b>Pass To Another Query</b></label>"
					while(BeanArray2["0"+"*"+fldCnt])
					{
						var prmVal = BeanArray2["0"+"*"+fldCnt];
						var prmId = prmVal.substring(0,prmVal.lastIndexOf("_value"));
						var df="";
						if(BeanArray2["0"+"*"+fldCnt+"*"+"12"]=='`')
							df="";
						else
						{
							df=BeanArray2["0"+"*"+fldCnt+"*"+"12"];
						}
						var enabledProperty=BeanArray2["0"+"*"+fldCnt+"*"+"6"].toUpperCase();
						if(prmId!="")
						{
							//alert(enabledProperty);
						    if (enabledProperty=='Y')
						    {
								var newObj = document.all("parameter_mst1").insertRow();
								var cellObj = newObj.insertCell();
								//cellObj.innerHTML = "<input type='text' id='t"+fldCnt+"' name='t"+fldCnt+"' class='largecodechar_property' value='"+prmId+"' disabled>";
								//cellObj = newObj.insertCell();
								cellObj.innerHTML = "<input type='text' id='t"+fldCnt+"' name='t"+fldCnt+"' class='nmordesc_property' value='"+BeanArray2["0"+"*"+fldCnt+"*"+"1"]+"' disabled>";
								//alert(BeanArray2["0"+"*"+fldCnt+"*"+"1"]);
								cellObj = newObj.insertCell();
								//cellObj.innerHTML = "<input type='text' id='t"+fldCnt+"' name='t"+fldCnt+"'  class='largecodechar_property'  value='"+BeanArray2["0"+"*"+fldCnt+"*"+"3"]+"' disabled>";
								//cellObj = newObj.insertCell();
								if (val_parameterValue1[fldCnt])
								{
								  df=val_parameterValue1[fldCnt];
								  var fldnm=BeanArray2["0"+"*"+fldCnt];//.replace('_value','');
								  cellObj.innerHTML = "<input type='text' id="+BeanArray2["0"+"*"+fldCnt]+" name="+BeanArray2["0"+"*"+fldCnt]+" class='largecodechar_property' value='"+df+"' onBlur='callValidate(this)' onFocus='callCurrentObject(this)' readonly ='true'>";
								}
								else
								{
							try
							{
								if ((df.toUpperCase())=='ENTRYDATE')
								    df = document.getElementById('ENTRYDATE').value;
							    else if ((df.toUpperCase())=='ENTRYDATE-8')
								    df = todate;
							}
							catch(e)
							{
//									valStr=document.getElementById("entrydate").value;
//									executeQuery(valStr,BeanArray2["0"+"*"+fldCnt],"jsplib/loadData.jsp","n","GEN");
//getResultData="999";
//									if (getResultData!="")
//									{
//										df=getResultData;
//									}
							}
									cellObj.innerHTML = "<input type='text' id="+BeanArray2["0"+"*"+fldCnt]+" name="+BeanArray2["0"+"*"+fldCnt]+" class='largecodechar_property' value='"+df+"' onBlur='callValidate(this)' onFocus='callCurrentObject(this)'>";
								}
								//cellObj = newObj.insertCell();
								//cellObj.innerHTML = "<input type='text' id='t"+fldCnt+"' name='t"+fldCnt+"' class='nmordesc_property' disabled>";
								//SetVal(FormObj, getResultData, 'null')
								fldStr=fldStr+BeanArray2["0"+"*"+fldCnt]+",";
								allfldstr=allfldstr+BeanArray2["0"+"*"+fldCnt]+",";
								try
								{
								   var valueStr=(document.getElementById(BeanArray2[""+0+"*"+fldCnt+"*"+"22"])).value;
								   if (valueStr)
								   {
								   	document.getElementById(BeanArray2[""+0+"*"+fldCnt]).value=valueStr;
								   }
								}
								catch(e){}
							}
						     else
						     {
								df=val_parameterValue1[fldCnt];
								cellObj = newObj.insertCell();
								cellObj.innerHTML = "<input type='hidden' id="+BeanArray2["0"+"*"+fldCnt]+" name="+BeanArray2["0"+"*"+fldCnt]+"  value='"+df+"' >";
						         	disfldStr=disfldStr+BeanArray2["0"+"*"+fldCnt]+',';
								allfldstr=allfldstr+BeanArray2["0"+"*"+fldCnt]+",";
								try
								{
								   var valueStr=(document.getElementById(BeanArray2[""+0+"*"+fldCnt+"*"+"22"])).value; 
								   if (valueStr)
								   {
								   	document.getElementById(BeanArray2[""+0+"*"+fldCnt]).value=valueStr;
								   }
								}
								catch(e){}
						     }
						     fldCnt++;
						}
						else
						{
							break;
						}
					}
//				        if (disfldStr!="")
				        {
//				           defexecute(BeanArray);
					   copyFromValueHeader(BeanArray[0]);
					}
					//alert("linkQryDataArray "+linkQryDataArray);
					if (linkQryDataArray)
					{
						call_QueryorReport();
					}
					try
					{
					document.getElementById(BeanArray2["0"+"*"+0]).focus();
					}catch(e){}
				}
			}
		}
		else if (Ctrl.value!="")
		{
			var fieldArray=fldStr.split(",");
			valStr="";
			for(var fldCnt=0;fldCnt<(fieldArray.length-1);fldCnt++)
			{  
				valStr=valStr+document.getElementById(fieldArray[fldCnt]).value+"~";
			}
			queryCode=document.getElementById('qrdf_prgid').value;
			var fldcnt=0;
			while(BeanArray[""+0+"*"+fldcnt])
			{
				if (BeanArray[""+0+"*"+fldcnt]==Ctrl.id)
				{
				     break;
				}
				fldcnt=fldcnt+1;
			}
			if (BeanArray[0+"*"+fldcnt+"*"+19].toLowerCase()=='y')
			{
				if(document.getElementById("qrdf_param").value=='Q')
				{
					executeQuery(valStr,BeanArray[0],Ctrl.id,"jsplib/loadData.jsp","n","QUERY");
				}
				else
				{
					executeQuery(valStr,BeanArray[0],Ctrl.id,"jsplib/loadData.jsp","n","REPORT");
				}
/*				if (getResultData!="")
				{
				    Ctrl.readOnly = true;
				}*/
			}
/*			else
			{
				Ctrl.readOnly = true;
			}*/
		}
	}
}

function execute(res)
{
	var xmlnm=trim(res)+"#";
	getResult = trim(res);
	var xmlnm = xmlnm.split("#");
	getResultData = xmlnm[1];
	if((xmlnm[1].toUpperCase()).indexOf("EXCEPTION")!=-1)
	{
		valStr ="";
		getResultData="";
		getResult="";
		validFlag=1;
		validFieldFlag=1;
		if (flagenter==0)
		{
		   showAlert("3006^","","",1);
		}
		if (fieldObj)
		{
			fieldObj.focus();
		}
		return false;
	}
	else if(xmlnm[1].indexOf(document.getElementById("qrdf_prgid").value)!= -1)	
	{
		//alert(xmlnm[1]);
		SetVal("",xmlnm[1],gridbox1);
	}
}
function myKeyListener(e,key)
{
	if(e=='qrdf_prgid' && key=="F9")
	{
		if(document.getElementById("qrdf_param").value=='Q')
		{
		  valStr="2~"+document.getElementById("module_name").value;
		}
		else if(document.getElementById("qrdf_param").value=='R')
		  valStr="1~"+document.getElementById("module_name").value;
	}
	else
	{
	  //var fldStr1=fldStr.substring(0,fldStr.length);
	  var fieldArray=fldStr.split(",");
	  valStr="";
	  //alert(fieldArray);
	//  alert(fieldArray[fldCnt])
	  for(var fldCnt=0;fldCnt<(fieldArray.length-1);fldCnt++)
	  {  
	  	valStr=valStr+document.getElementById(fieldArray[fldCnt]).value+"~";
	  }
	}
	return valStr;
}

function doOnEnter(id)
{	
    if (strRowId.indexOf(id+",")==-1)
	{
		flagenter=1;
		var linkQryParaList="";
		var passParaListFrmPara="";
		var passParaListFrmCol="";
			
		FormObj = document.getElementById('query_report_form_gen_frm');		// to set the form object to call set val
		XmlFile = "../../config/GEN/query_report_form_gen_frm.xml";
		dictFile = "../../config/english_DICT.xml";	
		BeanArray = createFormBean("",XmlFile,"T");
		GridBean = createFormBean("",XmlFile,"G");
		LabelBean = createFormBean(dictFile,XmlFile,"L");
				
		valStr=document.getElementById("module_name").value+"~"+document.getElementById("qrdf_prgid").value+"~";
		executeQuery(valStr,BeanArray[0],"qrdf_linkedqry","jsplib/loadData.jsp","n","GEN");	
		if (getResult!="")
		{
			passParaListFrmPara=getResult;
			//alert(passParaListFrmPara+"---passParaListFrmPara");
			passParaListFrmPara=passParaListFrmPara.split("#");
		}
		executeQuery(valStr,BeanArray[0],"qrdf_dbprocwithprm","jsplib/loadData.jsp","n","GEN");	
		if (getResult!="")
		{
			passParaListFrmCol=getResult;
			//alert(passParaListFrmCol+"---passParaListFrmCol");
			passParaListFrmCol=passParaListFrmCol.split("#");
		}
		valStr="";
		if(document.getElementById("qrdf_param").value=='Q')
		{
			XmlFile1 = "../../QUERY/"+document.getElementById("module_name").value+"/"+trim(document.getElementById("qrdf_prgid").value)+".xml";
		}
		else if(document.getElementById("qrdf_param").value=='R')
		{
			XmlFile1 = "../../REPORT/"+document.getElementById("module_name").value+"/"+trim(document.getElementById("qrdf_prgid").value)+".xml";	
		}
		dictFile1 = "../../config/english_DICT.xml";
		BeanArray2 = createFormBean("",XmlFile1,"T");
		LabelArray2 = createFormBean("",XmlFile1,"L");
		GridBean2 = createFormBean("",XmlFile1,"G");
		for(var i=2;i<BeanArray2.length;i++)
		{
			valStr="";
			var selectqry=BeanArray2[i+'*'+1+'*'+12];
			var selcellcolnm="";
	//		alert("selectqry:"+selectqry);
			if(selectqry!="`")
			{
				for(var j=1;j<passParaListFrmPara.length;j++)
				{
					var passParaListFrmPara1=passParaListFrmPara[j].split("~");
					if(selectqry.indexOf(passParaListFrmPara1[1])!=-1)
					{
						//param[k]=passParaListFrmPara[0];
						valStr=valStr+document.getElementById(passParaListFrmPara1[0]+"_value").value+"~";
					}		
				}
				for(var j=1;j<passParaListFrmCol.length;j++)
				{
					var passParaListFrmCol1=passParaListFrmCol[j].split("~");
					if(selectqry.indexOf(passParaListFrmCol1[1])!=-1)
					{
						if(gridbox1.getSelectedCellIndex()==getColumnNo(gridbox1,passParaListFrmCol1[0]))
						{
							valStr=valStr+gridbox1.cells(gridbox1.getSelectedId(),getColumnNo(gridbox1,passParaListFrmCol1[0])).getValue()+"~";
							selcellcolnm=passParaListFrmCol1[1];
						}
					}		
				}
				for(var j=1;j<passParaListFrmCol.length;j++)
				{
					var passParaListFrmCol1=passParaListFrmCol[j].split("~");
					if(selectqry.indexOf(passParaListFrmCol1[1])!=-1 && selcellcolnm!=passParaListFrmCol1[1])
					{
						valStr=valStr+gridbox1.cells(gridbox1.getSelectedId(),getColumnNo(gridbox1,passParaListFrmCol1[0])).getValue()+"~";
					}		
				}
				//alert("1 valStr:"+valStr);
				executeQuery(valStr,BeanArray2[i],"qlnq_selectquery","jsplib/loadData.jsp","n","QUERY");
				//alert("getResultData:"+getResultData);
				if (getResultData!="")
				{
					var fromresult=BeanArray2[i+'*'+2+'*'+12];
					var toresult=BeanArray2[i+'*'+3+'*'+12];
					//alert(fromresult+"---"+toresult);
					if(fromresult!="" && toresult=="")
					{
						if(getResultData>=fromresult)
						{
							document.getElementById("qrdf_linkedqry").value=BeanArray2[i+'*'+4+'*'+12];
							break;
						}
						else
							continue;
					}
					else if(fromresult=="" && toresult!="")
					{
						if(getResultData<=toresult)
						{
							document.getElementById("qrdf_linkedqry").value=BeanArray2[i+'*'+4+'*'+12];
							break;
						}
						else
							continue;
					}
					else if(fromresult!="" && toresult!="")
					{
						if(getResultData>=fromresult && getResultData<=toresult)
						{
							document.getElementById("qrdf_linkedqry").value=BeanArray2[i+'*'+4+'*'+12];
							break;
						}
						else
							continue;
					}
				}
			}
			else
				document.getElementById("qrdf_linkedqry").value=BeanArray2[i+'*'+4+'*'+12];
		}
		//alert("qrdf_linkedqry"+document.getElementById("qrdf_linkedqry").value);
		var valStr1=document.getElementById("module_name").value+"~"+document.getElementById("qrdf_linkedqry").value;
		executeQuery(valStr1,'query_report_form_afi_dummy',"formname","jsplib/loadData.jsp","n","GEN");	
		var forq=getResultData;
		//alert(document.getElementById("qrdf_linkedqry").value);
		if (document.getElementById("qrdf_linkedqry").value!="" )
		{
			var selcellcolnm_val="";
			if(forq=='Q')
			{
				FormObj = document.getElementById('query_report_form_gen_frm');		// to set the form object to call set val
				XmlFile = "../../config/GEN/query_report_form_gen_frm.xml";
				dictFile = "../../config/english_DICT.xml";	
				BeanArray = createFormBean("",XmlFile,"T");
				GridBean = createFormBean("",XmlFile,"G");
				LabelBean = createFormBean(dictFile,XmlFile,"L");
	
				valStr=document.getElementById("module_name").value+"~"+document.getElementById("qrdf_linkedqry").value+"~";
				executeQuery(valStr,BeanArray[0],"qrdf_param","jsplib/loadData.jsp","n","GEN");	
				if (getResult!="")
				{
					linkQryParaList=getResult;
					//alert(linkQryParaList+"---linkQryParaList");
				}
				if(document.getElementById("qrdf_param").value=='Q')
				{
					XmlFile1 = "../../QUERY/"+document.getElementById("module_name").value+"/"+trim(document.getElementById("qrdf_prgid").value)+".xml";
				}
				else if(document.getElementById("qrdf_param").value=='R')
				{
					XmlFile1 = "../../REPORT/"+document.getElementById("module_name").value+"/"+trim(document.getElementById("qrdf_prgid").value)+".xml";	
				}
				dictFile1 = "../../config/english_DICT.xml";
				BeanArray2 = createFormBean("",XmlFile1,"T");
				LabelArray2 = createFormBean("",XmlFile1,"L");
				GridBean2 = createFormBean("",XmlFile1,"G");
				
				var fieldArray=linkQryParaList.split("#");
				valStr="";
				//alert("fieldArray.length"+fieldArray.length);
				var selcellcolnm="";
				for(var fldCnt=1;fldCnt<(fieldArray.length);fldCnt++)
				{ 
					selcellcolnm_val=selcellcolnm_val+fieldArray[fldCnt]+"~";
				}
				for(var fldCnt=1;fldCnt<(fieldArray.length);fldCnt++)
				{ 
					for(var pralist=1;pralist<(passParaListFrmPara.length);pralist++)
					{  
						var paranm = passParaListFrmPara[pralist].split("~");
	
						if (fieldArray[fldCnt]==paranm[1])
						{
							var fieldValue=document.getElementById(paranm[0]+"_value").value;
							//alert("1--"+fieldArray[fldCnt]+"---"+paranm[1]+'==='+fieldValue);
							selcellcolnm_val=selcellcolnm_val.replace(paranm[1],fieldValue);
							valStr=valStr+fieldValue+"~";
							break;
						}
					}
					//alert("111valStr"+valStr);
					for(var collist=1;collist<(passParaListFrmCol.length);collist++)
					{  
						var colnm = passParaListFrmCol[collist].split("~");
						//alert("2--"+fieldArray[fldCnt]+"---"+colnm[1]+"---"+colnm[0]);
						if (fieldArray[fldCnt]==colnm[1])
						{
							//alert(gridbox1.getSelectedCellIndex()+"---"+getColumnNo(gridbox1,colnm[0]));
							if(gridbox1.getSelectedCellIndex()==getColumnNo(gridbox1,colnm[0]))
							{
								var fieldValue=gridbox1.cells(gridbox1.getSelectedId(),getColumnNo(gridbox1,colnm[0])).getValue();
								valStr=valStr+fieldValue+"~";
								selcellcolnm=colnm[1];
								selcellcolnm_val=selcellcolnm_val.replace(colnm[1],fieldValue);
								break;
							}
						}
					}
				}
				for(var fldCnt=1;fldCnt<(fieldArray.length);fldCnt++)
				{
					for(var collist=1;collist<(passParaListFrmCol.length);collist++)
					{  
						var colnm = passParaListFrmCol[collist].split("~");
						//alert(fieldArray[fldCnt]+"---"+colnm[1] +"---"+selcellcolnm)
						if (fieldArray[fldCnt]==colnm[1] && selcellcolnm!=colnm[1] )
						{
							var fieldValue=gridbox1.cells(gridbox1.getSelectedId(),getColumnNo(gridbox1,colnm[0])).getValue();
							//alert("fieldValue"+fieldValue);
							valStr=valStr+fieldValue+"~";
							selcellcolnm_val=selcellcolnm_val.replace(colnm[1],fieldValue);
						}
					}
				}
				valStr=selcellcolnm_val;
		}
		else if(forq=='F')
		{
			valStr="";
			//alert("valStr:"+valStr);
			for(var pralist=1;pralist<(passParaListFrmPara.length);pralist++)
			{  
				var paranm = passParaListFrmPara[pralist].split("~");
				//alert("paranm[1]"+paranm[1]);
				var fieldValue=document.getElementById(paranm[0]+"_value").value;
				valStr=valStr+paranm[1]+"~"+fieldValue+"#";
			}
			//alert("1 valStr:"+valStr);
			for(var collist=1;collist<(passParaListFrmCol.length);collist++)
			{  
				var colnm = passParaListFrmCol[collist].split("~");
				//alert("colnm[1]"+colnm[1]);
				if(gridbox1.getSelectedCellIndex()==getColumnNo(gridbox1,colnm[0]))
				{
					var fieldValue=gridbox1.cells(gridbox1.getSelectedId(),getColumnNo(gridbox1,colnm[0])).getValue();
					valStr=valStr+colnm[1]+"~"+fieldValue+"#";
					selcellcolnm=colnm[1];
					break;
				}
			}
			//alert("2 valStr:"+valStr);
			for(var collist=1;collist<(passParaListFrmCol.length);collist++)
			{  
				var colnm = passParaListFrmCol[collist].split("~");
				//alert(colnm[1] +"---"+selcellcolnm)
				if (selcellcolnm!=colnm[1] )
				{
					var fieldValue=gridbox1.cells(gridbox1.getSelectedId(),getColumnNo(gridbox1,colnm[0])).getValue();
					valStr=valStr+colnm[1]+"~"+fieldValue+"#";
				}
			}
		}
		dictFile1 = "../../config/english_DICT.xml";
		BeanArray2 = createFormBean("",XmlFile1,"T");
		LabelArray2 = createFormBean("",XmlFile1,"L");
		GridBean2 = createFormBean("",XmlFile1,"G");
		if (forq!="")
		{
			showLinkQry(valStr,forq);
		}
	 }
   }
}

function doOnRowSelected(id)
{
 gridObject=gridbox1;
}

function extra_cell_validation(gridobj,rowno,colno,colnm,colval)
{
	return true;
}
function preValidation(gridobj,rowno,colno,colnm,colval)
{
	return true;
}
function call_QueryorReport()
{
	//alert("1");
	grdflg=0;
	if (disfldStr!="")
   {
	fieldQryOfDis();
   }
   if(document.getElementById("qrdf_param").value=='Q')
   {
   	var proc=callProc();
		//alert(url);
  	url=document.URL.substring(0,(document.URL.lastIndexOf(projectName)+projectNameLength))+"/jsplib/loadReport.jsp?rptOrQry=Q&reportCode="+document.getElementById("qrdf_prgid").value+"&reptfrm=E"+val+"&proc="+proc+"&module="+document.getElementById("module_name").value;

	if (window.XMLHttpRequest)
	{
		req = new XMLHttpRequest();
		req.onreadystatechange = processReqChangeQry;
		req.open("GET", url, true);
		req.send(null);
	}
	// branch for IE/Windows ActiveX version
	else if (window.ActiveXObject)
	{
		req = new ActiveXObject("Microsoft.XMLHTTP");
		if (req)
		{
			req.onreadystatechange = processReqChangeQry;
			req.open("GET", url, false);
			req.send(null);
		}
	}  
	generate_grid();
   }
   else
   {
         generate_report();
   }
   //document.getElementById("fetch_query").disabled='false';
}
function processReqChangeQry()
{
	if (req.readyState == 4)
	{
		// only if "OK"
		if (req.status == 200)
		{
			var res = req.responseText;
		}
	}

}
function generate_grid()
{
	//gridbox.setColTypes("ro,ro,ro,ro,ro,ro,ro");
	flagenter=1;
	var barurl=document.URL.substring(0,(document.URL.lastIndexOf(projectName)+projectNameLength));
	if(document.getElementById("qrdf_param").value=='Q')
	   	XmlFile1 = "../../QUERY/"+document.getElementById("module_name").value+"/"+document.getElementById("qrdf_prgid").value+".xml";
	else
		XmlFile1 = "../../REPORT/"+document.getElementById("module_name").value+"/"+document.getElementById("qrdf_prgid").value+".xml";
	dictFile1 = "../../config/english_DICT.xml";	
	BeanArray1 = createFormBean("",XmlFile1,"T");
	GridBean1 = createFormBean("",XmlFile1,"G");
	var j=0;
	var grid_width="";
	var grid_allign="";
	var grid_coltype="";
	var colwidthCnt=0; 
	col_sum="";
	col_count1="";
	col_avg="";
	col_min="";
	col_max="";
	var val='';
if (grdflg==0)
{
	grdflg=1;
	while(BeanArray1['1*'+j])
	  	{
			if (!isNaN(parseInt(BeanArray1['1*'+j+'*7'])))
			{
			    	grid_width=grid_width+''+BeanArray1['1*'+j+'*7']+',';
	   			colwidthCnt=parseInt(colwidthCnt)+parseInt(BeanArray1['1*'+j+'*7']);
			}
			else if (isNaN(parseInt(BeanArray1['1*'+j+'*7'])))
			{
			    	grid_width=grid_width+'0'+',';
	   			colwidthCnt=parseInt(colwidthCnt)+parseInt(0);
			}
			if(BeanArray1['1*'+j+'*4'].toLowerCase()=='l')
			    grid_allign=grid_allign+'left'+',';
			else if(BeanArray1['1*'+j+'*4'].toLowerCase()=='r')
			    grid_allign=grid_allign+'right'+',';	 
			else
				grid_allign=grid_allign+'center'+',';	
			if (grid_coltype=="")
	  			grid_coltype=grid_coltype+'ro,';
	  		else
	  			grid_coltype=grid_coltype+'ro,';
	  		//alert(BeanArray1['1*'+j+'*15']);
			if(BeanArray1['1*'+j+'*15'].toLowerCase().indexOf("sum")!=-1)
				col_sum=col_sum+BeanArray1['1*'+j]+",";
			if(BeanArray1['1*'+j+'*15'].toLowerCase().indexOf("avg")!=-1)
				col_avg=col_avg+BeanArray1['1*'+j]+",";
			if(BeanArray1['1*'+j+'*15'].toLowerCase().indexOf("count")!=-1)
				col_count1=col_count1+BeanArray1['1*'+j]+",";
			if(BeanArray1['1*'+j+'*15'].toLowerCase().indexOf("min")!=-1)
				col_min=col_min+BeanArray1['1*'+j]+",";
			if(BeanArray1['1*'+j+'*15'].toLowerCase().indexOf("max")!=-1)
				col_max=col_max+BeanArray1['1*'+j]+",";
			
			j = (j*1)+1;
	  	}
	//alert(col_sum+"----"+col_avg+"----"+col_count1);
	grid_width=grid_width.substring(0,grid_width.length-1);
	grid_width=grid_width.substring(0,grid_width.lastIndexOf(','));
	grid_width=grid_width.substring(0,grid_width.lastIndexOf(','));
	grid_width=grid_width+',0,0';
	grid_allign=grid_allign.substring(0,grid_allign.length-1);
   	grid_coltype=grid_coltype.substring(0,grid_coltype.length-1);
	//document.getElementById(gridbox1).Width(colwidthCnt);
	var newobj = document.all("tab_qry").insertRow();
	var objCell = newobj.insertCell();
	if(colwidthCnt < 950)
	  objCell.innerHTML = "<div id="+'"gridbox1"'+'" width="'+colwidthCnt+'"'+'height="430" allign="center"  bordercolor="#CCCCCC"></div>';
	else
	  objCell.innerHTML = "<div id="+'"gridbox1"'+'" width="'+940+'"'+'height="430" allign="center"  bordercolor="#CCCCCC"></div>';	
	gridbox1 = new dhtmlXGridObject('gridbox1');
	gridbox1.setImagePath("../../jslib/dhtmlxSuite_v412_pro/codebase/imgs/");
	//alert(GridBean1["0*0"]);
	var coltitle = GridBean1["0*0"];
//	alert(GridBean1["0*0"]);
	coltitle=coltitle.replace(document.getElementById('qrdf_prgid').value,'Table Name');
	gridbox1.setHeader(coltitle);
	gridbox1.setInitWidths(grid_width);
	gridbox1.setColAlign(grid_allign);
	//alert(grid_coltype);
	gridbox1.setColTypes(grid_coltype);
//	gridbox1.setOnEnterPressedHandler(doOnEnter);
//	gridbox1.setOnRowSelectHandler(doOnRowSelected);
	gridbox1.attachEvent("onEditCell",doOnCellEdit);
	gridbox1.attachEvent("onRowSelect",doOnRowSelected);
	gridbox1.setSkin("dhx_skyblue");
	var attatchHeaderStr="";
	var colhed=coltitle.split(",");
	var sortstr="";
	for(var hdr=0;hdr<colhed.length;hdr++)
	{
		if(hdr==0)
		{
			attatchHeaderStr="#text_filter";
			sortstr = "str";
		}
		else
		{
			attatchHeaderStr=attatchHeaderStr+",#text_filter";
			sortstr =sortstr+ ",str";
		}
	}
	gridbox1.attachHeader(attatchHeaderStr);
	gridbox1.setColSorting(sortstr);
	
	gridbox1.init();
	gridbox1.enableDistributedParsing(true);
	gridbox1.enablePreRendering(50); 
	gridbox1.enablePaging(true, 10, 4, "pagingArea");
	gridbox1.setPagingSkin("toolbar", "dhx_skyblue");
	gridbox1.enableSmartRendering(true,10);
}
	var fldCnt=0;
	if (BeanArray1[0]=="parameter_mst" && BeanArray1["0"+"*"+fldCnt]!="'")
	{
		while(BeanArray1["0"+"*"+fldCnt])
		{
			var prmVal = BeanArray1["0"+"*"+fldCnt];
			var dumVal="";
			try {
					dumVal= document.getElementById(BeanArray1["0"+"*"+fldCnt]).value;
					var dataType=getPropertyValue(BeanArray1["0"],prmVal,'datatype').toUpperCase();
					/*if(dataType=="DATE")
					{
						dumVal="'''||to_date('"+dumVal+"','dd/mm/yyyy')||'''";
					}*/					//if(dumVal!="")
					{
		//				alert(prmVal+"----");
						val =val+ dumVal+"~";
						//alert(val+"---val--");
					}
					fldCnt++;
				}
				catch(e)
				{
					break;
				}
		}
	}
	queryCode=document.getElementById("qrdf_prgid").value;
/*	while(val.indexOf('/')!=-1)
	 {
	    val=val.replace('/','-');
	 }*/
	if(document.getElementById("qrdf_param").value=='Q')
	{

	   if (gridbox1.getRowsNum()!=0)
	   {
			gridbox1.clearAll();
	   }
	   executeQuery(val,BeanArray1[1],"nill","jsplib/loadData.jsp","n","QUERY");
	}
	else
	{
	   executeQuery(val,BeanArray1[1],"nill","jsplib/loadData.jsp","n","REPORT");
	}
	if(getResultData=="")
	{
		return;
	}
	else
	{
	   showAlert("7004^","","",1);
	   if (gridbox1.getRowsNum()!=0)
	   {
		   grid_coltype=grid_coltype.replace("ro","ed");
		   gridbox1.setColTypes(grid_coltype);	   
		   calcOfColumns();
		   if (disfldStr!="")
		   {
			  fieldQryOfDis();
		   }
		   grid_coltype=grid_coltype.replace("ed","ro");
		   gridbox1.setColTypes(grid_coltype);
		   goToFirstRow(gridbox1);
	   }
	}
}

function calcOfColumns()
{
	//alert(col_sum+"----"+col_avg+"----"+col_count1+"----"+col_min+"----"+col_max);
		goToLastRow(gridbox1);
		rowCnt=gridbox1.getRowsNum();
		//rowId=gridbox1.getRowId(rowCnt);
		var drAmt=0;
		var crAmt=0;
		var total=0;
		if(col_sum!="")
		   {
			addOneRow(gridbox1,"","I");
			//rowCnt=rowCnt+1;
			rowId=gridbox1.getSelectedId();
			strRowId=strRowId+rowId+",";
			//gridbox1.setSelectedRow(rowCnt);
			gridbox1.setRowColor(rowId,'#B1C3BE');
			gridbox1.cells(rowId,0).setValue(" Total :");
			col_sum=col_sum.split(",");
			 for (var colCalCnt=0;colCalCnt<(col_sum.length)-1;colCalCnt++)
			   {
					 if(!(col_sum[colCalCnt]=='' || col_sum[colCalCnt]==null))
					 {
						total=0;
						for(var rowCalCnt=0;rowCalCnt<rowCnt;rowCalCnt++)
						{
							var rowId1=gridbox1.getRowId(rowCalCnt);
							var val =parseFloat(gridbox1.cells(rowId1,getColumnNo(gridbox1,col_sum[colCalCnt])).getValue()).toFixed(2);
							var calVal =parseFloat(gridbox1.cells(rowId,getColumnNo(gridbox1,col_sum[colCalCnt])).getValue()).toFixed(2);
							if(isNaN(val))
							   val=0.00;
							if (isNaN(calVal))
							   calVal=0.00;
							var calVal1= parseFloat(val) + parseFloat(calVal);
							//alert(calVal1);
							gridbox1.cells(rowId,getColumnNo(gridbox1,col_sum[colCalCnt])).setValue(parseFloat(calVal1).toFixed(2));
							total=parseFloat(calVal1).toFixed(2);
						}
					 }
				}
			var rowIndex =gridbox1.getRowIndex(rowId);
			gridbox1.selectRow(rowIndex,false);
		   }
		   if (col_avg!="")
		   {
			addOneRow(gridbox1,"","I");
			rowId=gridbox1.getSelectedId();
			strRowId=strRowId+rowId+",";
			gridbox1.setRowColor(rowId,'#B1C3BE');
			gridbox1.cells(rowId,0).setValue(" Average :");
			col_avg=col_avg.split(",");
			var val=0.00;
			for(var colCalCnt=0;colCalCnt<(col_avg.length)-1;colCalCnt++)
			  {
				 if(col_avg[colCalCnt]=='' || col_avg[colCalCnt]==null)
					continue;
				for(var rowCalCnt=0;rowCalCnt<rowCnt;rowCalCnt++)
				{
					var asd=parseFloat(gridbox1.cells(gridbox1.getRowId(rowCalCnt),getColumnNo(gridbox1,col_avg[colCalCnt])).getValue()).toFixed(2);
					if(isNaN(asd))
					  asd=0.00;
					val=parseFloat(val)+ parseFloat(asd);  
				}
				var calVal1 =(parseFloat(val).toFixed(2))/(rowCnt*1);
				gridbox1.cells(rowId,getColumnNo(gridbox1,col_avg[colCalCnt])).setValue(parseFloat(calVal1).toFixed(2));
			  }
		   }
		  if(col_count1!="")
		   {
			addOneRow(gridbox1,"","I");
			rowId=gridbox1.getSelectedId();
			strRowId=strRowId+rowId+",";
			gridbox1.setRowColor(rowId,'#B1C3BE');
			gridbox1.cells(rowId,0).setValue(" Count :");
			col_count1=trim(col_count1).split(",");
			
			for (var colCalCnt=0;colCalCnt<col_count1.length;colCalCnt++)
			   {
				 if(col_count1[colCalCnt]=='' || col_count1[colCalCnt]==null)
				 continue;
				 gridbox1.cells(rowId,getColumnNo(gridbox1,col_count1[colCalCnt])).setValue(rowCnt);
			   }
		  }
		  if(col_min!="")
		   {
			addOneRow(gridbox1,"","I");
			rowId=gridbox1.getSelectedId();
			strRowId=strRowId+rowId+",";
			gridbox1.setRowColor(rowId,'#B1C3BE');
			gridbox1.cells(rowId,0).setValue(" Minimum :");
			col_min=col_min.split(",");
			var val=0.00;
			for(var colCalCnt=0;colCalCnt<(col_min.length)-1;colCalCnt++)
			  {
				//alert(col_min[colCalCnt]);
				val=parseFloat(gridbox1.cells(gridbox1.getRowId(0),getColumnNo(gridbox1,trim(col_min[colCalCnt]))).getValue()).toFixed(2);
				
				if(col_min[colCalCnt]=='' || col_min[colCalCnt]==null)
				   continue; 
				for(var rowCalCnt=1;rowCalCnt<rowCnt;rowCalCnt++)
				{
					var asd=parseFloat(gridbox1.cells(gridbox1.getRowId(rowCalCnt),getColumnNo(gridbox1,col_min[colCalCnt])).getValue()).toFixed(2);
					if(isNaN(asd))
					  continue;
					if(parseFloat(asd) < parseFloat(val))
					  val=asd;
				}
				//alert(getColumnNo(gridbox1,col_min[colCalCnt]));
				gridbox1.cells(rowId,getColumnNo(gridbox1,col_min[colCalCnt])).setValue(parseFloat(val).toFixed(2));
			  }
		   }
		   if(col_max!="")
		   {
			addOneRow(gridbox1,"","I");
			rowId=gridbox1.getSelectedId();
			strRowId=strRowId+rowId+",";
			gridbox1.setRowColor(rowId,'#B1C3BE');
			gridbox1.cells(rowId,0).setValue(" Maximum :");
			col_max=col_max.split(",");
			var val=0.00;
			for(var colCalCnt=0;colCalCnt<(col_max.length)-1;colCalCnt++)
			  {
				val=parseFloat(gridbox1.cells(gridbox1.getRowId(0),getColumnNo(gridbox1,col_max[colCalCnt])).getValue()).toFixed(2);
				if(col_max[colCalCnt]=='' || col_max[colCalCnt]==null)
				  continue;
				for(var rowCalCnt=1;rowCalCnt<rowCnt;rowCalCnt++)
				{
					var asd=parseFloat(gridbox1.cells(gridbox1.getRowId(rowCalCnt),getColumnNo(gridbox1,col_max[colCalCnt])).getValue()).toFixed(2);
					if(isNaN(asd))
					  continue;
					if(parseFloat(asd) > parseFloat(val))
					 val=asd;
				}
				gridbox1.cells(rowId,getColumnNo(gridbox1,col_max[colCalCnt])).setValue(parseFloat(val).toFixed(2));
			  }
		   }
   return;
}

function defexecute(beanarr)
{
       var disfldStrArr=disfldStr.split(',');
       var fieldArray=allfldstr.split(",");
       valStr="";

       var valStr="";
       for(fldCnt1=0;fldCnt1<(fieldArray.length-1);fldCnt1++)
       {
	  valStr=valStr+document.getElementById(fieldArray[fldCnt]).value+"~";
       }
       for(var fldCnt=0;fldCnt<disfldStrArr.length;fldCnt++)
       {
	   if(disfldStrArr[fldCnt]!="")
	   {
		   var fldCnt1=0;
//		   var valStr="";
		   for(fldCnt1=0;fldCnt1<(fieldArray.length-1);fldCnt1++)
		   {
//			  valStr=valStr+document.getElementById(fieldArray[fldCnt]).value+"~";
			  if(fieldArray[fldCnt1]==disfldStrArr[fldCnt])
			  {
				  break;
			  }
		   }
		   if (beanarr["0"+"*"+fldCnt1+"*"+"19"].toUpperCase()=='Y')
		   {
			if(document.getElementById("qrdf_param").value=='Q')
				executeQuery(valStr,beanarr[0],disfldStrArr[fldCnt],"jsplib/loadData.jsp","n","QUERY");
			else
				executeQuery(valStr,beanarr[0],disfldStrArr[fldCnt],"jsplib/loadData.jsp","n","REPORT");
				if (getResult!="")
				{
					 var getColResultData=trim(getResult).split('#');
					 alert(getColResultData);
					 for(var cnt=1;cnt<getColResultData.length;cnt++)
					 {
						 var getNm = getColResultData[cnt].split('@');
						 try
						 {
							 document.getElementById(getNm[1]).value=getNm[0];
						 }
						 catch(e)
						 {}
					 }
				}
		   }
	     }
       }
}
function fieldQryOfDis()
{
	if(document.getElementById("qrdf_param").value=='Q')
	   	XmlFile1 = "../../QUERY/"+document.getElementById("module_name").value+"/"+document.getElementById("qrdf_prgid").value+".xml";
	else
		XmlFile1 = "../../REPORT/"+document.getElementById("module_name").value+"/"+document.getElementById("qrdf_prgid").value+".xml";
	dictFile1 = "../../config/english_DICT.xml";	
	var BeanArray4 = createFormBean("",XmlFile1,"T");
	GridBean1 = createFormBean("",XmlFile1,"G");

       var disfldStrArr=disfldStr.split(',');
       var fieldArray=allfldstr.split(",");
       valStr="";
	//   alert(fieldArray+"fieldArray.length:"+fieldArray.length);
      for(var fldCnt=0;fldCnt<(fieldArray.length-1);fldCnt++)
       {
		valStr=valStr+document.getElementById(fieldArray[fldCnt]).value+"~";
       }
       for(var fldCnt=0;fldCnt<disfldStrArr.length;fldCnt++)
       {
		   if(disfldStrArr[fldCnt]!="")
		   {
			   var fldCnt1=0;
//			   var valStr="";
			   for(fldCnt1=0;fldCnt1<(fieldArray.length-1);fldCnt1++)
			   {
//			          valStr=valStr+document.getElementById(fieldArray[fldCnt]).value+"~";
				  if(fieldArray[fldCnt1]==disfldStrArr[fldCnt])
				  {
					  break;
				  }
			   }
			   if (BeanArray4["0"+"*"+fldCnt1+"*"+"19"].toUpperCase()=='Y')
			   {
				if(document.getElementById("qrdf_param").value=='Q')
					executeQuery(valStr,BeanArray4[0],disfldStrArr[fldCnt],"jsplib/loadData.jsp","n","QUERY");
				else
					executeQuery(valStr,BeanArray4[0],disfldStrArr[fldCnt],"jsplib/loadData.jsp","n","REPORT");
					if (getResult!="")
					{
						 var getColResultData=trim(getResult).split('#');
//						 alert(getColResultData);
						 for(var cnt=1;cnt<getColResultData.length;cnt++)
						 {
							 var getNm = getColResultData[cnt].split('@');
							 try
							 {
								 document.getElementById(getNm[1]).value=getNm[0];
							 }
							 catch(e)
							 {
							 try{
							        if (cnt==1)
							        {
								    addOneRow(gridbox1,"","I");
								    rowId=gridbox1.getSelectedId();
								//alert("rowId:"+rowId);
								    opnbalrow=rowId;
								    gridbox1.setRowColor(rowId,'#B1C3BE');
								}
								 if (isNaN(parseFloat(getNm[0])))
								 {
									gridbox1.cells(rowId,getColumnNo(gridbox1,getNm[1])).setValue(getNm[0]);   
								 }
								 else
								 {
									gridbox1.cells(rowId,getColumnNo(gridbox1,getNm[1])).setValue(parseFloat(getNm[0]).toFixed(2));   
								 }
							      }
							  catch(e){}
							 }
						 }
					}
			   }
			 }
       }
	/*			goToFirstRow(gridbox1);
		var j=2;
		for(var i=0;i<gridbox1.getRowsNum();i++)
		{
			gridbox1.changeRowId(gridbox1.getRowId(i),j);
			j++;
		}
		gridbox1.addRow(1,"",0);
		goToFirstRow(gridbox1);
	*/
	valStr="";
       for(var fldCnt=0;fldCnt<(fieldArray.length-1);fldCnt++)
       {
		valStr=valStr+document.getElementById(fieldArray[fldCnt]).value+"~";
       }
	return ;
}


function generate_report()
{
   //generateReport(document.getElementById("qrdf_prgid").value,"jsplib//loadReport.jsp","GEN");
   var fldCnt=0;
   var val ="";
   var nm = "";
   var prm = "";
   var proc_name = "";
   var proc = "";
   var prm_Arg = "";
   var send_Arg = "";
	if(document.getElementById("qrdf_param").value=='Q')
	{
		XmlFile1 = "../../QUERY/"+document.getElementById("module_name").value+"/"+trim(document.getElementById("qrdf_prgid").value)+".xml";
	}
	else if(document.getElementById("qrdf_param").value=='R')
	{
		XmlFile1 = "../../REPORT/"+document.getElementById("module_name").value+"/"+trim(document.getElementById("qrdf_prgid").value)+".xml";	
	}
	dictFile1 = "../../config/english_DICT.xml";
	BeanArray2 = createFormBean("",XmlFile1,"T");
	LabelArray2 = createFormBean("",XmlFile1,"L");
	GridBean2 = createFormBean("",XmlFile1,"G");
   
	if(BeanArray2[0]=="parameter_mst")
	{
		while(BeanArray2["0"+"*"+fldCnt])
		{
			//alert(BeanArray2["0"+"*"+fldCnt]
			var prmVal = BeanArray2["0"+"*"+fldCnt];
//alert("===prmVal=="+prmVal);			
			var dumVal="";
			var fldname="";
			try {
					dumVal=document.getElementById(BeanArray2["0"+"*"+fldCnt]).value;
					fldname=BeanArray2["0"+"*"+fldCnt];
//					alert(fldname);
//alert("===dumVal=="+dumVal+"===fldname=="+fldname);			
//					if(dumVal!="")
					{
						if(fldname.lastIndexOf("_value") != -1)
							fldname=fldname.substring(0,fldname.lastIndexOf("_value"));
						val=val+"&"+fldname+"="+document.getElementById(prmVal).value;
//alert("===fldname=="+fldname+"===val=="+val);			
					}
					fldCnt++;
				}
				catch(e)
				{
					break;
				}
		}
		proc=callProc();
	}
	//alert(document.URL.substring(0,(document.URL.lastIndexOf("ERP")+3))+"/jsplib/loadReport.jsp?reportCode="+document.getElementById("qrdf_prgid").value+"&reptfrm=E"+val+"&proc="+proc);
	
  location.replace(document.URL.substring(0,(document.URL.lastIndexOf(projectName)+projectNameLength))+"/jsplib_fin/loadReport.jsp?rptOrQry=R&reportCode="+document.getElementById("qrdf_prgid").value+"&reptfrm=E"+val+"&proc="+proc+"&module="+document.getElementById("module_name").value);
//  alert("Processing Data");
//  window.open(document.URL.substring(0,(document.URL.lastIndexOf('ERP')+3))+"/REPORT/TempHtml/"+<%=session.getAttribute("path") %>);	//,width=400,height=200,alwaysRaised="yes",resizable="yes"
}


function callProc()
{
   var val ="";
   var nm = "";
   var prm = "";
   var proc_name = "";
   var proc = "nill";
   var prm_Arg = "";
   var send_Arg = "";
//   alert(document.getElementById("qrdf_dbprocwithprm").value+"===callproc");
	if(trim(document.getElementById("qrdf_dbprocwithprm").value)!="null")
	{
		proc_name = trim(document.getElementById("qrdf_dbprocwithprm").value);
		nm = proc_name.substring(0,proc_name.indexOf("("));
		prm = proc_name.substring(proc_name.indexOf("(")+1,proc_name.indexOf(")"));
		prm = prm+",";
		prm_Arg = prm.split(",");
		var cnt = 0;
		if(prm_Arg.length>1)
		{
			for(var k=0;k<prm_Arg.length-1;k++)
			{
			alert(prm_Arg[k]+"prm_Arg.length----"+prm_Arg.length+" "+document.getElementById("module_name").value);
			var fieldflag=0;
				while(BeanArray2["0"+"*"+cnt])
				{
//				alert(BeanArray2["0"+"*"+cnt]+"----"+prm_Arg[k]);
					if((BeanArray2["0"+"*"+cnt])==prm_Arg[k]+"_value")
					{
						//alert("prm_Arg[k]----"+BeanArray2["0"+"*"+cnt+"*"+"3"]);
						if(BeanArray2["0"+"*"+cnt+"*"+"3"]=="date" || BeanArray2["0"+"*"+cnt+"*"+"3"]=="varchar2" || BeanArray2["0"+"*"+cnt+"*"+"3"]=="varchar")
						{
							send_Arg = send_Arg+"'"+document.getElementById(BeanArray2["0"+"*"+cnt]).value+"',";
						}
						else
						{
						   var vstr =document.getElementById(BeanArray2["0"+"*"+cnt]).value;
						   if (vstr=="")
						       vstr=null;
						    send_Arg = send_Arg+""+vstr+",";
						}
						fieldflag=1;
						//alert(send_Arg);
					}
					cnt++;
				}
				if(fieldflag==0)
				{
				  send_Arg = send_Arg+prm_Arg[k]+",";
				}
				cnt = 0;
			}
			//alert(send_Arg+"********"+BeanArray2[0]);
			send_Arg = send_Arg.substring(0,send_Arg.length-1);
			//alert("send_Arg-----"+send_Arg);
		}
		proc = nm+"("+send_Arg+")";
		//alert(proc);
	}
	return proc;
}

/*function exportData(currentObject)
{
	if(currentObject.id=="Run_Report_Pdf")
	{
		gridbox1.toPDF('http://dhtmlxgrid.appspot.com/export/pdf', 'color');
		//gridObject.toPDF("../../gridV3_5/dhtmlxGrid/codebase/grid-excel-php/generate.php");
	}
	else if(currentObject.id=="Run_Report_Excel")
	{
		gridbox1.toExcel('http://dhtmlxgrid.appspot.com/export/excel', 'color');
		//gridObject.toExcel("../../gridV3_5/dhtmlxGrid/codebase/grid-excel-php/generate.php");
	}
}*/
